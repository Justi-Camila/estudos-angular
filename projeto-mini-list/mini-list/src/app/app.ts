import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ListService } from './list.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    FormsModule,
  ]
})
export class App {
  protected readonly title = signal('mini-list');
  public readonly listService = inject(ListService);

  public textoDigitado: string = "";

  adicionar(): void {
    this.listService.adicionar(this.textoDigitado);
    this.textoDigitado = "";
  }

  remover(indice: number): void {
    this.listService.remover(indice);
  }

}
