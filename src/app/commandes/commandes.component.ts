import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Commande } from '../model/commande.model';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-commandes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './commandes.component.html',
  styleUrls: ['./commandes.component.css']
})
export class CommandesComponent implements OnInit {

  commandes!: Commande[];

  constructor(private produitService: ProduitService) { }

  ngOnInit() {
    this.chargerCommandes();
  }

  chargerCommandes() {
    this.produitService.listeCommandes().subscribe(com => {
      console.log(com);
      this.commandes = com;
    });
  }

  supprimerCommande(c: Commande) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.produitService.supprimerProduit(c.idCommande).subscribe(() => {
        console.log("commande supprimée");
        this.chargerCommandes();
      });
  }


changerStatut(cmd: Commande, action: 'valider' | 'refuser') {  
  if (action === 'valider') {  
    
    const commandeAValider: Commande = {
      ...cmd,
      statut: 'VALIDEE'
    };
    
    this.produitService.mettreAJourStatutEtStockCommande(commandeAValider).subscribe(
      () => {
        console.log('Commande validée et stock mis à jour');
        this.chargerCommandes();
      },
      err => {
        const errorMessage = err.error?.error || err.message || 'Erreur inconnue';
        alert('Erreur : ' + errorMessage);
      }
    );
    
  } else if (action === 'refuser') {
    
    const commandeARefuser: Commande = { ...cmd,
      statut: 'REFUSEE'
    };
    
    this.produitService.updateCommande(commandeARefuser).subscribe(
      () => {
        console.log('Commande refusée');
        this.chargerCommandes();
      },
      err => {
        alert('Erreur lors du refus');
      }
    );
  }
}
}
