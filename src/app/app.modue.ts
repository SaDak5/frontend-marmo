import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms'; // <-- Important pour ngModel
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ProduitsComponent } from './produits/produits.component';
import { Produit3dViewerComponentComponent } from './produit3d-viewer-component/produit3d-viewer-component.component';
import { AffichageProduitComponent } from './affichage-produit/affichage-produit.component';
@NgModule({
  declarations: [
    AppComponent,
    ProduitsComponent, 
    Produit3dViewerComponentComponent,
    AffichageProduitComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,       // <-- Import indispensable pour [(ngModel)]
    HttpClientModule,  // Pour appels HTTP (ex: ProduitService)
    // ⬇️ tu peux importer ton standalone ici aussi si tu veux l'utiliser globalement
    Produit3dViewerComponentComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
