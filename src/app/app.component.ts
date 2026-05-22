import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonItem, IonContent,IonList, IonLabel} from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet]
})
export class AppComponent {
  constructor() {}
}
