import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProduitService } from '../service/produit.service';
import { Categorie } from '../model/categorie.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-categorie',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-categorie.component.html',
  styles: ``
})
export class UpdateCategorieComponent implements OnInit {
  currentCategorie = new Categorie();

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private produitService: ProduitService
  ) { }

  ngOnInit(): void {
  // S'assurer qu'on utilise bien la méthode consulterCategorie (pas consulterProduit)
  this.produitService.consulterCategorie(this.activatedRoute.snapshot.params['id']).subscribe({
      next: (cat) => {
        this.currentCategorie = cat;
      },
      error: (err) => {
        console.error("Erreur lors du chargement de la catégorie", err);
        // Redirection ou message d'erreur
      }
    });
}

  updateCategorie() {
    this.produitService.updateCategorie(this.currentCategorie).subscribe(() => {
      this.router.navigate(['categories']);
    });
  }
}