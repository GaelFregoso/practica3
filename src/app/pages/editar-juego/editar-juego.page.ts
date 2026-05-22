import { Component, OnInit, inject, signal } from '@angular/core';
import { IonContent,IonInput, IonHeader, IonTitle, IonToolbar ,IonButtons,IonBackButton,IonText,IonItem,IonButton} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JuegosService } from 'src/app/services/juegos.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editar-juego',
  templateUrl: './editar-juego.page.html',
  styleUrls: ['./editar-juego.page.scss'],
  standalone: true,
  imports: [IonContent,IonInput, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonText,IonItem, IonButton, CommonModule, FormsModule, ReactiveFormsModule]
})
export class EditarJuegoPage implements OnInit {
 
  private readonly juegosService = inject(JuegosService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(NonNullableFormBuilder);

  guardando = signal(false);
  error = signal<string | null>(null);
  juegoId: number | null = null;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]]
  });

  constructor() { }

  ngOnInit() {
    this.cargarJuego();
  }

  private async cargarJuego() {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : NaN;

    if (!id || Number.isNaN(id)) {
      this.error.set('Identificador de juego inválido.');
      return;
    }

    this.juegoId = id;

    try {
      const juego = await this.juegosService.getJuego(id);
      if (juego) {
        this.form.patchValue({ name: juego.name });
      } else {
        this.error.set('No se encontró el juego seleccionado.');
      }
    } catch (error) {
      console.error('Error cargando juego para editar:', error);
      this.error.set('No se pudo cargar el juego. Intenta de nuevo.');
    }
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
      if (this.juegoId) {
        await this.juegosService.updateJuego(this.juegoId, name);
      } else {
        await this.juegosService.agregarJuego(name);
      }
      this.form.reset();
      await this.router.navigate(['/home']);
    } catch (error) {
      console.error('Error guardando juego:', error);
      this.error.set('Error al guardar el juego. Por favor, inténtalo de nuevo.');
    } finally {
      this.guardando.set(false);
    }
  }
}
