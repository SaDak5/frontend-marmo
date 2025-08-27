import { Component, OnInit, AfterViewChecked, OnDestroy } from '@angular/core';
import * as THREE from 'three';
import { FormsModule } from '@angular/forms';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ProduitService } from '../service/produit.service';
import { Produit } from '../model/produit.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Commande } from '../model/commande.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produits',
  templateUrl: './produits.component.html',
  styleUrls: ['./produits.component.css'],
  imports: [CommonModule, FormsModule, RouterLink],
})
export class ProduitsComponent implements OnInit, AfterViewChecked, OnDestroy {
  produits: Produit[] = [];
  produitsFiltres: Produit[] = [];
  rechercheNom: string = '';

  showPrix: boolean = false;
  prixMin: number = 0;
  prixMax: number = 10000;

  private viewersInitialized: Set<number> = new Set();
  private renderers: Map<number, THREE.WebGLRenderer> = new Map();
  private models: Map<number, THREE.Object3D> = new Map();

  quantites: { [id: number]: number } = {};
  prixTotal: { [id: number]: number } = {};
  panier: { idProduit: number; nomProduit: string; quantite: number; prixTotal: number }[] = [];

  // Pour la modal du produit ajouté
  produitPanier: { nomProduit: string; couleur: string; quantite: number; prixTotal: number } | null = null;
  produitPanierVisible: boolean = false;

  constructor(private produitService: ProduitService, private router: Router) {}

  ngOnInit() {
    this.chargerProduits();
  }

  ngAfterViewChecked() {
    this.produitsFiltres.forEach(produit => {
      if (produit.urlImage && !this.viewersInitialized.has(produit.idProduit)) {
        this.init3DViewer('canvas-' + produit.idProduit, produit.urlImage, produit.idProduit);
        this.viewersInitialized.add(produit.idProduit);
      }
    });
  }

  ngOnDestroy() {
    this.renderers.forEach(renderer => {
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    });
    this.renderers.clear();
  }

  // ------------------ Chargement des produits ------------------
  chargerProduits() {
    this.produitService.listeProduit().subscribe(prods => {
      this.produits = prods;
      this.produitsFiltres = prods;
      this.viewersInitialized.clear();

      prods.forEach(p => {
        this.quantites[p.idProduit] = 1;
        this.calculerPrixTotal(p);
      });
    });
  }

  appliquerFiltres() {
    this.viewersInitialized.clear();
    this.produitsFiltres = this.produits.filter(produit => {
      const nomOk = this.rechercheNom ? produit.nomProduit.toLowerCase().includes(this.rechercheNom.toLowerCase()) : true;
      const prixMinOk = this.prixMin != null ? produit.prixParMetreCarre >= this.prixMin : true;
      const prixMaxOk = this.prixMax != null ? produit.prixParMetreCarre <= this.prixMax : true;
      return nomOk && prixMinOk && prixMaxOk;
    });
  }

  supprimerProduit(produit: Produit) {
    if (confirm("Etes-vous sûr ?")) {
      this.produitService.supprimerProduit(produit.idProduit).subscribe(() => this.chargerProduits());
    }
  }

  // ------------------ 3D Viewer ------------------
  init3DViewer(containerId: string, urlModel: string, produitId: number) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.01, 1000);
    camera.position.z = 3;

    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    this.renderers.set(produitId, renderer);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const loader = new GLTFLoader();
    const backendUrl = `http://localhost:8093/marbres/${urlModel}`;

    loader.load(
      backendUrl,
      gltf => {
        const model = gltf.scene;
        scene.add(model);
        model.scale.set(1.5, 1.5, 1.5);
        this.models.set(produitId, model);

        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center);

        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = (camera.fov * Math.PI) / 180;
        let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));
        cameraZ *= 1.2;
        camera.position.z = cameraZ;

        const animate = () => {
          requestAnimationFrame(animate);
          controls.update();
          renderer.render(scene, camera);
        };
        animate();
      },
      undefined,
      error => {
        console.error('Erreur de chargement GLTF:', error);
        container.innerHTML = `<div class="error-message">Modèle 3D non disponible</div>`;
      }
    );
  }

  changeColor(event: any, produitId: number) {
    const newColor = event.target.value;
    const model = this.models.get(produitId);
    if (model) {
      model.traverse((child: any) => {
        if (child.isMesh) {
          (child.material as THREE.MeshStandardMaterial).color.set(newColor);
        }
      });
    }
  }

  reinitialiserFiltres() {
    this.rechercheNom = '';
    this.prixMin = 0;
    this.prixMax = 10000;
    this.appliquerFiltres();
  }

  // ------------------ Quantité ------------------
  incrementQuantite(produit: Produit) {
    if (this.quantites[produit.idProduit] < produit.quantiteEnStock) {
      this.quantites[produit.idProduit]++;
      this.calculerPrixTotal(produit);
    }
  }

  decrementQuantite(produit: Produit) {
    if (this.quantites[produit.idProduit] > 1) {
      this.quantites[produit.idProduit]--;
      this.calculerPrixTotal(produit);
    }
  }

  calculerPrixTotal(produit: Produit) {
    const q = this.quantites[produit.idProduit];
    this.prixTotal[produit.idProduit] = q * produit.prixParMetreCarre;
  }

  // ------------------ Panier ------------------
  ajouterAuPanier(produit: Produit) {
    const qte = this.quantites[produit.idProduit] || 1;
    if (qte > produit.quantiteEnStock) {
      alert("Quantité supérieure au stock disponible !");
      return;
    }

    // Modal pour le produit ajouté
    this.produitPanier = {
      nomProduit: produit.nomProduit,
      couleur: produit.couleur,
      quantite: qte,
      prixTotal: qte * produit.prixParMetreCarre
    };
    this.produitPanierVisible = true;

    // Ajouter au panier global
    const index = this.panier.findIndex(p => p.idProduit === produit.idProduit);
    if (index > -1) {
      this.panier[index].quantite = qte;
      this.panier[index].prixTotal = qte * produit.prixParMetreCarre;
    } else {
      this.panier.push({
        idProduit: produit.idProduit,
        nomProduit: produit.nomProduit,
        quantite: qte,
        prixTotal: qte * produit.prixParMetreCarre
      });
    }
  }

  fermerProduitPanier() {
    this.produitPanierVisible = false;
    this.produitPanier = null;
  }

  totalPanier() {
    return this.panier.reduce((sum, item) => sum + item.prixTotal, 0);
  }

 commanderProduit() {
  if (!this.produitPanier) return;

  // On récupère les infos de la modal
  const quantite = this.produitPanier.quantite;
  const prixTotal = this.produitPanier.prixTotal;

  // Trouver l'idProduit dans le panier
  const produitDansPanier = this.panier.find(
    p => p.nomProduit === this.produitPanier!.nomProduit
  );
  if (!produitDansPanier) {
    alert("Erreur : produit introuvable !");
    return;
  }
  const idProduit = produitDansPanier.idProduit;

  // Construire la commande
  const nouvelleCommande: Commande = {
    idCommande: 0, // auto-incrémenté par backend
    quantite: quantite,
    prixTotal: prixTotal,
    dateCommande: new Date().toISOString(), // date actuelle
    statut: 'En cours',
    client: { idUtilisateur: 2 } as any, // 👈 client temporaire (tu pourras mettre l’utilisateur connecté)
    produitsCommandes: [
      {
        id: 0, // auto-incrémenté
        quantite: quantite,
        produit: { idProduit: idProduit } as any
      }
    ]
  };

  // Envoi au backend
  this.produitService.ajouterCommande(nouvelleCommande).subscribe({
    next: (cmd) => {
      alert(`Commande pour ${this.produitPanier!.nomProduit} ajoutée avec succès !`);
      this.fermerProduitPanier();
      this.router.navigate(['/commandes']); // redirection après ajout
    },
    error: (err) => {
      console.error("Erreur lors de la commande :", err);
      alert("Erreur lors de l'ajout de la commande.");
    }
  });
}

}
