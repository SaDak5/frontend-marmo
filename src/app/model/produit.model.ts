import { Categorie } from "./categorie.model";


export class Produit {
    idProduit! : number;
    nomProduit! : string;
    couleur! : string;
    prixParMetreCarre! : number;
    quantiteEnStock! : number ;
    description! : string;
    dateLancement!: Date;  
    urlImage!:string;
    categorie!:Categorie;
    


}