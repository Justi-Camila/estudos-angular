import { Component, inject } from '@angular/core';
import { ListService } from '../list.service';

@Component({
  selector: 'app-lista',
  imports: [],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
    public readonly listService = inject(ListService);

    remover(indice: number): void {
    this.listService.remover(indice);
  }

}
