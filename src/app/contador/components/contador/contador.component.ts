import { Component } from '@angular/core';

@Component({
  selector: 'app-contador',
  template: `
    <h1>Hola, {{ title }}</h1>
    <hr>
    <h3>Contador: {{ contador }}</h3>
    <h3>Valor de paso: {{ cantidad }}</h3>
    <button (click)="incrementarPor()">+ {{ cantidad }}</button>
    <button (click)="decrementarPor()">- {{ cantidad }}</button>
    <button (click)="reset()">Reset</button>
    `,
  standalone: true,
})

export class ContadorComponent {
    public title: string = 'Álvaro Mozo Gaspar';
    public contador: number = 0;
    public cantidad: number = 1;

    incrementarPor(): void {
      this.contador += this.cantidad;
    }

    decrementarPor(): void {
      this.contador -= this.cantidad;
    }

    reset(): void {
      this.contador = 0;
    }
};
