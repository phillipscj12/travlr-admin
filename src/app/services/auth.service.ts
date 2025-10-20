import { Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: "root" })
export class AuthService {
  private key = "travlr_token";
  isAuthed = signal<boolean>(!!localStorage.getItem(this.key));

  constructor(private http: HttpClient) {}

  token(): string | null {
    return localStorage.getItem(this.key);
  }

  login(email: string, password: string) {
    // Backend login endpoint (make sure your Express route matches this)
    return this.http.post<{ token: string }>(
      "http://localhost:3000/api/auth/login",
      { email, password }
    );
  }

  setToken(t: string) {
    localStorage.setItem(this.key, t);
    this.isAuthed.set(true);
  }

  logout() {
    localStorage.removeItem(this.key);
    this.isAuthed.set(false);
  }
}
