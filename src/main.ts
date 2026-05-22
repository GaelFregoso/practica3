import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { setupConfig } from '@ionic/core';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

setupConfig({
  //mode: 'ios' // Fuerza el modo Material Design en todos los dispositivos para consistencia
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
