import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export type Trip = {
  code: string;
  title: string;
  summary: string;
  price: number;
  nights: number;
  image: string;
};

@Injectable({ providedIn: "root" })
export class TripsService {
  private http = inject(HttpClient);
  private base = "http://localhost:3000/api/trips";

  list(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.base);
  }

  get(code: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.base}/${code}`);
  }

  create(payload: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.base, payload);
  }

  update(code: string, payload: Partial<Trip>): Observable<Trip> {
    return this.http.put<Trip>(`${this.base}/${code}`, payload);
  }

  remove(code: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${code}`);
  }
}
