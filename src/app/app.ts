
import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  paso = signal(0);

  totalPasos = 5;

  copos = Array.from({ length: 30 }, (_, i) => i);

  fase = signal<'visible' | 'salida' | 'entrada'>('visible');

  progreso = computed(() =>
    (this.paso() / (this.totalPasos - 1)) * 100
  );

  private temporizador?: ReturnType<typeof setTimeout>;

  cambiarPaso(destino: number): void {

  if (
    destino < 0 ||
    destino >= this.totalPasos ||
    destino === this.paso() ||
    this.fase() === 'salida'
  ) {
    return;
  }

  clearTimeout(this.temporizador);

  this.fase.set('salida');

  this.temporizador = setTimeout(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });

    this.paso.set(destino);
    this.fase.set('entrada');

    this.temporizador = setTimeout(() => {
      this.fase.set('visible');
    }, 650);

  }, 220);

}

  avanzar(): void {
    this.cambiarPaso(this.paso() + 1);
  }

  retroceder(): void {
    this.cambiarPaso(this.paso() - 1);
  }

  reiniciar(): void {
    this.cambiarPaso(0);
  }

}
