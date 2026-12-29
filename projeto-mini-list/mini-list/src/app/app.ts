import { Component, signal } from '@angular/core';
import { Lista } from './lista/lista';
import { Adicionar } from './adicionar/adicionar';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    Lista,
    Adicionar
  ]
})
export class App {
  protected readonly title = signal('mini-list');
}
