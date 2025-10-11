import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { TripsService, Trip } from "../../services/trips.service";

@Component({
  selector: "app-trip-edit",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./trip-edit.component.html"
})
export class TripEditComponent {
  private api = inject(TripsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  code = "";
  trip?: Trip;
  loading = false;
  error = "";

  ngOnInit() {
    this.code = String(this.route.snapshot.paramMap.get("code") || "");
    if (!this.code) { this.error = "Missing code"; return; }
    this.load();
  }

  load() {
    this.loading = true; this.error = "";
    this.api.get(this.code).subscribe({
      next: (t) => { this.trip = { ...t }; this.loading = false; },
      error: (e: any) => { this.error = (e?.error?.message || "Load failed"); this.loading = false; }
    });
  }

  save() {
    if (!this.trip) return;
    const patch: Partial<Trip> = {
      title: this.trip.title,
      summary: this.trip.summary,
      price: Number(this.trip.price),
      nights: Number(this.trip.nights),
      image: this.trip.image
    };
    this.api.update(this.code, patch).subscribe({
      next: () => this.router.navigateByUrl("/"),
      error: (e: any) => { this.error = (e?.error?.message || "Update failed"); }
    });
  }
}
