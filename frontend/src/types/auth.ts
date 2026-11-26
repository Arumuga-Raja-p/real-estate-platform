export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResult {
  user: User;
  accessToken: string;
}
