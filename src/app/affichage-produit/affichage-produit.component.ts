import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProduitService } from '../service/produit.service';
import { Produit } from '../model/produit.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Produit3dViewerComponentComponent } from '../produit3d-viewer-component/produit3d-viewer-component.component';

@Component({
  selector: 'app-affichage-produit',
   standalone: true,
  templateUrl: './affichage-produit.component.html',
  styleUrls: ['./affichage-produit.component.css'],
  imports: [CommonModule, FormsModule, RouterLink,Produit3dViewerComponentComponent ],
})
export class AffichageProduitComponent implements OnInit {
   @Input() produit!: Produit;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produitService.consulterProduit(id).subscribe(p => {
      this.produit = p;
    });
  }
}
