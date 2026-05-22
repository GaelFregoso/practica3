import { Component, OnInit, inject, signal } from '@angular/core';
import { IonContent,IonInput, IonHeader, IonTitle, IonToolbar ,IonButtons,IonBackButton,IonText,IonItem,IonButton} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuegosService } from 'src/app/services/juegos.service';
import { Router } from '@angular/router';
//
@Component({
  selector: 'app-juego-nuevo',
  templateUrl: './juego-nuevo.page.html',
  styleUrls: ['./juego-nuevo.page.scss'],
  standalone: true,
  imports: [IonContent,IonInput, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonText,IonItem, IonButton, CommonModule, FormsModule, ReactiveFormsModule]
})
export class JuegoNuevoPage implements OnInit {

  private readonly juegosService = inject(JuegosService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  guardando = signal(false);
  error = signal<string | null>(null);
  

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]]
  });

  constructor() { }

  ngOnInit() {
  }

  async guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set(null);

    const { name } = this.form.getRawValue();

    try {
      await this.juegosService.agregarJuego(name);
      this.form.reset();
      await this.router.navigate(['/home']);
    } catch (error) {
      this.error.set('Error al guardar el juego. Por favor, inténtalo de nuevo.');
    } finally {
      this.guardando.set(false);
    }

  }
}
