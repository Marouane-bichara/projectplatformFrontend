export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  account: {
    email: string;
    password: string;
    username: string;
  };
  firstName: string;
  lastName: string;
}
