import { Routes } from "@angular/router";
import { TripsComponent } from "./features/trips/trips.component";
import { LoginComponent } from "./features/login/login.component";
import { authGuard } from "./services/auth.guard";

export const routes: Routes = [
  { path: "login", component: LoginComponent },
  { path: "", component: TripsComponent, canActivate: [authGuard] },
  { path: "trips/:code/edit", loadComponent: () => import("./features/trip-edit/trip-edit.component").then(m => m.TripEditComponent), canActivate: [authGuard] },
  { path: "**", redirectTo: "" }
];
