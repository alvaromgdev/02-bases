import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContadorComponent } from './contador/components/contador/contador.component';
import { Heroe } from './heroes/heroe/heroe';
import { Lista } from './lista/lista/lista';
import { DbzModule } from './dbz/dbz-module';

@Component({
  imports: [RouterOutlet, ContadorComponent, Heroe, Lista, DbzModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  /*
  // protected readonly title = signal('02-bases');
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
  */
}
