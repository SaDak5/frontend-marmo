import { CommandeProduit } from "./commandeProduit";
import { Utilisateur } from "./utilisateur.model";

export class Commande {
  idCommande!: number;
  quantite!: number;
  prixTotal!: number;
  dateCommande!: string;
  statut!: string;
  produitsCommandes!: CommandeProduit[];
  client!: Utilisateur;
}