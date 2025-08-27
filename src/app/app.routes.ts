import { Routes } from '@angular/router';
import { ProduitsComponent } from './produits/produits.component';
import { AddProduitComponent } from './add-produit/add-produit.component';
import { UpdateProduitComponent } from './update-produit/update-produit.component';
import { CategoriesComponent } from './categories/categories.component';
import { AddCategorieComponent } from './add-categorie/add-categorie.component';
import { UpdateCategorieComponent } from './update-categorie/update-categorie.component';
import { HomeComponent } from './home/home.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { CommandesComponent } from './commandes/commandes.component';
import { Produit3dViewerComponentComponent } from './produit3d-viewer-component/produit3d-viewer-component.component';
import { AffichageProduitComponent } from './affichage-produit/affichage-produit.component';
import { AddCommandeComponent } from './add-commande/add-commande.component';

export const routes: Routes = [
    {path: "produits", component : ProduitsComponent},
    {path: "add-produit", component : AddProduitComponent},
     {path: "home", component: HomeComponent},
    {path: "", redirectTo: "produits", pathMatch: "full"},
    {path: "updateProduit/:id", component: UpdateProduitComponent},
    {path: "categories", component : CategoriesComponent},
    {path: "add-categorie", component : AddCategorieComponent},
    {path: "updateCategorie/:id", component: UpdateCategorieComponent},
    {path: "sidebar", component: SidebarComponent},
    {path: "commandes", component:CommandesComponent},
    { path: "three", component: Produit3dViewerComponentComponent },
    { path: 'produit/:id', component: AffichageProduitComponent }, // détail produit
    {path: "add-commande", component : AddCommandeComponent},
];
