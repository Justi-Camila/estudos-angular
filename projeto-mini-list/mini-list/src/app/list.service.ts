import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ListService {

  public lista: string[] = [];

  adicionar(texto: string): void {
    if (texto.trim()) {
      this.lista.push(texto);
    }
  }

  remover(indice: number): void {
    this.lista.splice(indice, 1);
  }
  
}
