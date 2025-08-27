import { Component, Input, OnChanges, SimpleChanges, Inject } from '@angular/core';
import * as THREE from 'three';
import { WINDOW } from '../window.token';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

@Component({
  selector: 'app-produit3d-viewer',
  standalone: true,
  templateUrl: './produit3d-viewer-component.component.html',
  styleUrls: ['./produit3d-viewer-component.component.css']
})
export class Produit3dViewerComponentComponent implements OnChanges {
@Input() modelPath!: string; // ✅ Angular reconnaît maintenant cette propriété
@Input() topView: boolean = false; // ✅ ajouter ici
  private hasLoaded: boolean = false;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private controls!: OrbitControls;
  private mixer!: THREE.AnimationMixer;
  private clock = new THREE.Clock();

  constructor(@Inject(WINDOW) private window: Window) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['modelPath'] && this.modelPath && !this.hasLoaded) {
      this.hasLoaded = true;
      this.initScene();
      this.loadModel(this.modelPath);
    }
  }

  private initScene(): void {
  const width = this.window.innerWidth;
  const height = this.window.innerHeight;

  // Initialisation de la scène
  this.scene = new THREE.Scene();
  this.scene.background = new THREE.Color(0xeeeeee);

  // Configuration de la caméra
  this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);

  // Si topView est true, on place la caméra au-dessus
  if (this.topView) {
    this.camera.position.set(0, 10, 0); // position haute
    this.camera.up.set(0, 0, -1); // on ajuste l'axe “up” pour regarder vers -Y
    this.camera.lookAt(0, 0, 0); // regarde le centre
  } else {
    this.camera.position.z = 5; // vue classique
  }

  // Configuration du rendu
  this.renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  this.renderer.setPixelRatio(this.window.devicePixelRatio);
  this.renderer.setSize(width, height);
  this.renderer.outputColorSpace = THREE.SRGBColorSpace;

  const container = document.getElementById('canvas-container');
  if (!container) {
    console.error("Conteneur introuvable");
    return;
  }
  container.innerHTML = '';
  container.appendChild(this.renderer.domElement);

  // Contrôles
  this.controls = new OrbitControls(this.camera, this.renderer.domElement);
  this.controls.enableDamping = true;
  this.controls.dampingFactor = 0.25;

  // Si topView, on peut limiter la rotation pour garder la vue du dessus
  if (this.topView) {
    this.controls.maxPolarAngle = Math.PI / 2; // limite la rotation verticale
    this.controls.minPolarAngle = Math.PI / 2;
  }

  // Éclairage
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  this.scene.add(ambientLight);

  const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.5);
  directionalLight1.position.set(1, 1, 1);
  this.scene.add(directionalLight1);

  const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.3);
  directionalLight2.position.set(-1, -1, -1);
  this.scene.add(directionalLight2);

  // Animation
  const animate = () => {
    requestAnimationFrame(animate);
    const delta = this.clock.getDelta();
    
    if (this.mixer) {
      this.mixer.update(delta);
    }
    
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };
  animate();
}


  private loadModel(path: string): void {
    const loader = new GLTFLoader();
    
    // Optionnel: Pour les modèles compressés
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      path,
      (gltf) => {
        const model = gltf.scene;
        this.scene.add(model);

        // Gestion des animations
        if (gltf.animations && gltf.animations.length) {
          this.mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach(clip => {
            this.mixer.clipAction(clip).play();
          });
        }

        // Ajustement automatique de la caméra
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = this.camera.fov * (Math.PI / 180);
        let cameraZ = Math.abs((maxDim / 2) / Math.tan(fov / 2)) * 1.5;

        this.camera.position.z = cameraZ;
        this.controls.target.copy(center);
        this.controls.update();

        // Gestion des matériaux manquants
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (!child.material.map) {
              child.material = new THREE.MeshStandardMaterial({
                color: 0x888888,
                roughness: 0.7,
                metalness: 0.3
              });
            }
          }
        });
      },
      undefined,
      (error) => {
        console.error('Erreur de chargement:', error);
        const container = document.getElementById('canvas-container');
        if (container) {
          container.innerHTML = `<div class="error">Erreur de chargement du modèle</div>`;
        }
      }
    );
  }



}