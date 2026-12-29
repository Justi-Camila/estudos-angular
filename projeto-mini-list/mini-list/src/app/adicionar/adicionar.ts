import { Component, inject } from '@angular/core';
import { ListService } from '../list.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-adicionar',
  imports: [
    FormsModule
  ],
  templateUrl: './adicionar.html',
  styleUrl: './adicionar.css',
})
export class Adicionar {
  public readonly listService = inject(ListService);

  public textoDigitado: string = "";

  adicionar(): void {
    this.listService.adicionar(this.textoDigitado);
    this.textoDigitado = "";
  }
}
