import { Injectable } from '@angular/core';
import { Produit } from '../model/produit.model';
import { Categorie } from '../model/categorie.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Commande } from '../model/commande.model';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};
@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  apiURL: string = 'http://localhost:8093/marbres/api/produits';
  apiURLCAT: string = 'http://localhost:8093/marbres/api/categories';
  apiURLCOM = 'http://localhost:8093/marbres/api/commandes';
  constructor(private http: HttpClient) { }
  produits!: Produit[]; //un tableau de Produit
  //produit!: Produit;
 categories!: Categorie[];



  listeProduit(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiURL);
  }

   consulterProduit(id: number): Observable<Produit> {
    const url = `${this.apiURL}/${id}`;
    return this.http.get<Produit>(url);
  }

  ajouterProduit(prod: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiURL, prod, httpOptions);
  }
ajouterProduitAvecFichier(formData: FormData): Observable<Produit> {
  return this.http.post<Produit>(this.apiURL, formData);
}


  supprimerProduit(id: number) {
    const url = `${this.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
  }

 

  updateProduit(prod: Produit): Observable<Produit> {
    return this.http.put<Produit>(this.apiURL, prod, httpOptions);
  }


  listeCategories(): Observable<Categorie[]> {
    return this.http.get<Categorie[]>(this.apiURLCAT);
  }


   consulterCategorie(id: number): Observable<Categorie> {
    return this.http.get<Categorie>(`${this.apiURLCAT}/${id}`);
  }
/*  consulterCategorie(id: number): Observable<Categorie> {
     const url = `${this.apiURLCAT}/${id}`;
    return this.http.get<Categorie>(url);
  } */
 //ou bien tnjm tkhdem b hdhi 

// Rechercher des produits dont le nom contient une chaîne donnée
chercherProduitsParNom(nom: string): Observable<Produit[]> {
  const url = `${this.apiURL}/search/${nom}`;
  return this.http.get<Produit[]>(url);
}
 
  ajouterCategorie(cat: Categorie): Observable<Categorie[]> {
    return this.http.post<Categorie[]>(this.apiURLCAT, cat, httpOptions);
  }

   updateCategorie(c: Categorie): Observable<Categorie> {
    return this.http.put<Categorie>(this.apiURLCAT, c, httpOptions);
  }


  supprimerCategorie(id: number) {
    const url = `${this.apiURLCAT}/${id}`;
    return this.http.delete(url, httpOptions);
  }
 


  
  // Liste de toutes les commandes
  listeCommandes(): Observable<Commande[]> {
    return this.http.get<Commande[]>(this.apiURLCOM);
  }

  // Consulter une commande par ID
  consulterCommande(id: number): Observable<Commande> {
    return this.http.get<Commande>(`${this.apiURLCOM}/${id}`);
  }

  // Ajouter une nouvelle commande
  ajouterCommande(commande: Commande): Observable<Commande> {
    return this.http.post<Commande>(this.apiURLCOM, commande, httpOptions);
  }

  // Mettre à jour une commande existante
  updateCommande(commande: Commande): Observable<Commande> {
    return this.http.put<Commande>(this.apiURLCOM, commande, httpOptions);
  }

  // Supprimer une commande par ID
  supprimerCommande(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURLCOM}/${id}`, httpOptions);
  }

  // Optionnel : récupérer les commandes d’un client spécifique
  getCommandesByClientId(idClient: number): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiURLCOM}/client/${idClient}`);
  }

  // Optionnel : récupérer les commandes par statut
  getCommandesByStatut(statut: string): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiURL}/statut/${statut}`);
  }

// Mettre à jour le statut et le stock d'une commande
mettreAJourStatutEtStockCommande(commande: Commande): Observable<Commande> {
  return this.http.put<Commande>(`${this.apiURLCOM}/statut-stock`, commande, httpOptions);
}

uploadModel(formData: FormData): Observable<string> {
  return this.http.post(this.apiURL + '/uploadModel', formData, { responseType: 'text' });
}

}
