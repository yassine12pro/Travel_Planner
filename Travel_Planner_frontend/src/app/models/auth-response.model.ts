import { User } from "./User";

export interface AuthResponse {
  token: string;
  type: string; // "Bearer"
  user:User;
}
