import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { TripsService, Trip } from "../../services/trips.service";

@Component({
  selector: "app-trips",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./trips.component.html"
})
export class TripsComponent {
  private api = inject(TripsService);
  private router = inject(Router);

  /** Base URL of your Express app serving /img/... */
  readonly baseUrl = "http://localhost:3000";

  trips: Trip[] = [];
  loading = false;
  error = "";

  draft: Trip = {
    code: "",
    title: "",
    summary: "",
    price: 0,
    nights: 1,
    image: "/img/beach.jpg"  // stored as a relative path in the DB
  };

  ngOnInit() { this.load(); }

  load() {
    this.loading = true; this.error = "";
    this.api.list().subscribe({
      next: (res) => { this.trips = res; this.loading = false; },
      error: (e: any) => { this.error = (e?.error?.message || "Failed to load"); this.loading = false; }
    });
  }

  add() {
    if (!this.draft.code || !this.draft.title) return;
    const payload: Trip = {
      code: this.draft.code.toUpperCase(),
      title: this.draft.title,
      summary: this.draft.summary,
      price: Number(this.draft.price),
      nights: Number(this.draft.nights),
      image: this.draft.image  // keep relative e.g. /img/beach.jpg
    };
    this.api.create(payload).subscribe({
      next: () => {
        this.draft = { code:"", title:"", summary:"", price:0, nights:1, image:"/img/beach.jpg" };
        this.load();
      },
      error: (e: any) => { this.error = (e?.error?.message || "Create failed"); }
    });
  }

  del(code: string) {
    if (!confirm(`Delete trip ${code}?`)) return;
    this.api.remove(code).subscribe({
      next: () => this.load(),
      error: (e: any) => { this.error = (e?.error?.message || "Delete failed"); }
    });
  }

  /** Build full image URL for the template */
  img(t: Trip) { return `${this.baseUrl}${t.image}`; }
}
