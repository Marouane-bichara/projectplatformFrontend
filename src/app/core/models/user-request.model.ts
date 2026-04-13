export interface AccountRequestDTO {
  email: string;
  password: string;
  username: string;
}

export interface UserRequestDTO {
  account: AccountRequestDTO;
  firstName: string;
  lastName: string;
}

export interface UpdateAccountRequestDTO {
  email?: string;
  password?: string;
  username?: string;
  profilePhoto?: string | null;
  profileBackground?: string | null;
}

export interface UpdateUserRequestDTO {
  account?: UpdateAccountRequestDTO;
  firstName?: string;
  lastName?: string;
  bio?: string | null;
  linkedin?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  twitter?: string | null;
  location?: string | null;
}
