import { Component,signal,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle,IonItemSliding,IonRefresher,IonRefresherContent, IonItemOptions,IonItemOption, IonContent,IonFab,IonFabButton,
  IonList, IonItem, IonLabel, IonIcon,RefresherCustomEvent, AlertController} from '@ionic/angular/standalone';
import { JuegosService } from '../services/juegos.service';
import { Juego } from '../models/juegomodel';
import { Router } from '@angular/router';

import { addIcons } from 'ionicons';
import { add, trash, pencilSharp} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  imports: [IonHeader, IonToolbar,IonItemSliding,IonRefresher,IonRefresherContent, IonItemOptions,IonItemOption, IonTitle, IonContent,
     IonFab, IonFabButton, IonList, IonItem, IonLabel, IonIcon, CommonModule],
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  
  handleRefresh(event: RefresherCustomEvent) {
    setTimeout(() => {
      this.cargarJuegos();
      event.target.complete();
    }, 2000);
    //Hola
  }

  private readonly juegosService = inject(JuegosService);
  private readonly router = inject(Router);

  juegos = signal<Juego[]>([]);

  constructor(private alertController: AlertController) {
    addIcons({ add, trash, pencilSharp });
  }

  async ionViewWillEnter() {  
    await this.cargarJuegos();
  }

  async cargarJuegos() {
    try {
      const juegos = await this.juegosService.getJuegos();
      this.juegos.set(juegos);
    } catch (error) {
      console.error('Error loading juegos:', error);
    }

  }
    irNuevoJuego() {
      this.router.navigate(['juego-nuevo']); 
    }

    irEditar(juego: Juego) {
      this.router.navigate(['editar-juego', juego.id]); 
    }


    async confirmarEliminar(juego: Juego) {

    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: `¿Realmente deseas eliminar el juego "${juego.name}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'alert-button-cancel',
          handler: () => {
            console.log('Eliminación cancelada');
          }
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            await this.ejecutarEliminacion(juego);
          }
        }
      ]
    });
    await alert.present();
    }

    private async ejecutarEliminacion(juego: Juego) {
    try {
      // 1. Llama al servicio para borrarlo de la base de datos de supabase
      await this.juegosService.deleteJuego(juego.id); 
      
      console.log('Juego eliminado:', juego.name);

      await this.cargarJuegos(); 
    } catch (error) {
      console.error('Error al eliminar el juego:', error);
    }
  }

}


//Ionic g p pages/juego-nuevo