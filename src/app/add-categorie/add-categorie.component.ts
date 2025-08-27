import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../model/categorie.model';
import { ProduitService } from '../service/produit.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-categorie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-categorie.component.html'
})
export class AddCategorieComponent implements OnInit {
  newCategorie = new Categorie();
  message!: string;

  constructor(
    private produitService: ProduitService,
    private router: Router
  ) {}

  addCategorie() {
    this.produitService.ajouterCategorie(this.newCategorie)
      .subscribe({
        next: (cat) => {
          console.log('Catégorie ajoutée:', cat);
          this.router.navigate(['categories']);
        },
        error: (err) => {
          console.error("Erreur lors de l'ajout:", err);
          this.message = "Erreur lors de l'ajout de la catégorie";
        }
      });
  }

  ngOnInit() {
    // Initialisation si nécessaire
  }
}