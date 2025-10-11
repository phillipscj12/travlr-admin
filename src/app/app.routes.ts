import { Routes } from "@angular/router";
import { TripsComponent } from "./features/trips/trips.component";
import { TripEditComponent } from "./features/trip-edit/trip-edit.component";

export const routes: Routes = [
  { path: "", component: TripsComponent },
  { path: "trips/:code/edit", component: TripEditComponent },
];
