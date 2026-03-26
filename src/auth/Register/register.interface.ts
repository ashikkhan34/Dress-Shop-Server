export interface IRegisterUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role?: "admin" | "customer";
  image?: string;
}
