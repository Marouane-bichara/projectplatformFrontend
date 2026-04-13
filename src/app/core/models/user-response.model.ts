export interface AccountResponseDTO {
  idAccount: number;
  email: string;
  username: string;
  profilePhoto: string | null;
  profileBackground?: string | null;
  role: 'USER' | 'ADMIN';
  creationDate: string;
}

export interface UserResponseDTO {
  idUser: number;
  account: AccountResponseDTO;
  firstName: string;
  lastName: string;
  bio: string | null;
  linkedin: string | null;
  instagram: string | null;
  facebook: string | null;
  twitter: string | null;
  location: string | null;
}
