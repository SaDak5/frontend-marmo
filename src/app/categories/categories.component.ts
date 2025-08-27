import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Categorie } from '../model/categorie.model';
import { RouterLink } from '@angular/router';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categories.component.html'
})
export class CategoriesComponent implements OnInit {
  categories!: Categorie[];

  constructor(private produitService: ProduitService) {}

  ngOnInit() {
    this.chargerCategories();
  }

  chargerCategories() {
    this.produitService.listeCategories().subscribe(cats => {
      this.categories = cats;
    });
  }

  supprimerCategorie(c: Categorie) {
    let conf = confirm("Etes-vous sûr de supprimer cette catégorie?");
    if (conf) {
      this.produitService.supprimerCategorie(c.idCategorie).subscribe(() => {
        console.log("Catégorie supprimée");
        this.chargerCategories();
      });
    }
  }
}