import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Commande } from '../model/commande.model';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-add-commande',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-commande.component.html'
})
export class AddCommandeComponent implements OnInit {

  newCommande = new Commande();
  message!: string;

  constructor(
    private produitService: ProduitService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialisation si nécessaire
  }

  addCommande() {
    this.produitService.ajouterCommande(this.newCommande)
      .subscribe({
        next: (cmd) => {
          console.log('Commande ajoutée:', cmd);
          this.message = "Commande ajoutée avec succès !";
          this.router.navigate(['commandes']); // redirection vers la liste des commandes
        },
        error: (err) => {
          console.error("Erreur lors de l'ajout :", err);
          this.message = "Erreur lors de l'ajout de la commande.";
        }
      });
  }
}
