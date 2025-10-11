import { ApplicationConfig } from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideServerRendering } from "@angular/platform-server";
import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideRouter(routes)
  ]
};
