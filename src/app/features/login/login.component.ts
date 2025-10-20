import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Admin Login</h2>
    <form (ngSubmit)="submit()" style="display:grid; gap:.5rem; max-width:320px;">
      <input [(ngModel)]="email" name="email" placeholder="Email" required />
      <input [(ngModel)]="password" name="password" type="password" placeholder="Password" required />
      <button type="submit">Sign In</button>
      <div *ngIf="error" style="color:#b00;">{{ error }}</div>
    </form>
  `
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = "admin@travlr.com";
  password = "Admin123!";
  error = "";

  submit() {
    this.error = "";
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.auth.setToken(res.token);
        this.router.navigateByUrl("/");
      },
      error: (e: any) => this.error = (e?.error?.message || "Login failed")
    });
  }
}
