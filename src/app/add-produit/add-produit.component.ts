import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Produit } from '../model/produit.model';
import { Categorie } from '../model/categorie.model';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-add-produit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-produit.component.html',
  styleUrls: ['./add-produit.component.css']
})
export class AddProduitComponent implements OnInit {

  categories: Categorie[] = [];
  newProduit: Produit = new Produit();
  newIdCategorie: number | null = null;
   selectedFile: File | null = null;
  message: string = '';

  constructor(
    private produitService: ProduitService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.produitService.listeCategories()
      .subscribe(cats => {
        this.categories = cats;
        console.log('Catégories chargées :', cats);
      });
  }

  addProduit(): void {
  if (!this.selectedFile) {
    this.message = 'Veuillez sélectionner un fichier 3D';
    return;
  }
  if (this.newIdCategorie === null) {
    this.message = 'Veuillez sélectionner une catégorie';
    return;
  }

  const selectedCategorie = this.categories.find(cat => cat.idCategorie === this.newIdCategorie);
  if (!selectedCategorie) {
    this.message = 'Catégorie introuvable';
    return;
  }

  const formData = new FormData();
  formData.append('file', this.selectedFile);
  formData.append('nomProduit', this.newProduit.nomProduit);
  formData.append('couleur', this.newProduit.couleur);
  formData.append('prixParMetreCarre', this.newProduit.prixParMetreCarre.toString());
  formData.append('quantiteEnStock', this.newProduit.quantiteEnStock.toString());
  formData.append('description', this.newProduit.description);

  // Convertir string -> ISO si nécessaire
  const dateObj = new Date(this.newProduit.dateLancement);
  formData.append('dateLancement', dateObj.toISOString().split('T')[0]);

  // Ajouter catégorie
  formData.append('categorieId', selectedCategorie.idCategorie.toString());

  this.produitService.ajouterProduitAvecFichier(formData)
    .subscribe({
      next: (prod) => {
        console.log('Produit ajouté :', prod);
        this.router.navigate(['produits']);
      },
      error: (err) => {
        console.error(err);
        this.message = 'Erreur lors de l\'ajout du produit';
      }
    });
}


   onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      this.newProduit.urlImage = this.selectedFile.name;
    }
  }
}
