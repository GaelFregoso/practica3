import { Injectable, inject } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Juego } from '../models/juegomodel';

@Injectable({
  providedIn: 'root',
})
export class JuegosService {
  private readonly supabaseService = inject(SupabaseService);
  
  async getJuegos() : Promise<Juego[]> {
    const { data, error } = await this.supabaseService.client.from('juegos').select('id, name').order('id', { ascending: true });
    if (error) {
      console.error('Error fetching juegos:', error.message)
      throw error;
    }
    return data ?? [];
  }

  async agregarJuego(name: string) : Promise<Juego> {
    const { data, error } = await this.supabaseService.client.
                            from('juegos').insert({ name })
                            .select().single();
    if (error) {
      console.error('Error adding juego:', error.message)
      throw error;
    }
    return data;
  }

  async getJuego(id: number): Promise<Juego> {
    const { data, error } = await this.supabaseService.client
                            .from('juegos')
                            .select('id, name')
                            .eq('id', id)
                            .single();
    if (error) {
      console.error('Error fetching juego:', error.message)
      throw error;
    }
    return data;
  }

  async updateJuego(id: number, name: string): Promise<Juego> {
    const { data, error } = await this.supabaseService.client
                            .from('juegos')
                            .update({ name })
                            .eq('id', id)
                            .select()
                            .single();
    if (error) {
      console.error('Error updating juego:', error.message)
      throw error;
    }
    return data;
  }

  async deleteJuego(id: number): Promise<void> {
    const { error } = await this.supabaseService.client
                            .from('juegos')
                            .delete()
                            .eq('id', id);
    if (error) {
      console.error('Error deleting juego:', error.message)
      throw error;
    }
  }
}