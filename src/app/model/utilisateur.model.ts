
export class Utilisateur {
  idUtilisateur!: number;
  nom!: string;
  prenom!: string;
  email!: string;
  username!: string;
  motDepasse!: string;
  numTelephone!: string;
  role!: Role
}

export enum Role {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT'
}