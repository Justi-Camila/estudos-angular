import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tela2',
  imports: [RouterLink],
  templateUrl: './tela2.html',
  styleUrl: './tela2.css',
})
export class Tela2 {

  id: string = '';

  constructor(
  private readonly route: ActivatedRoute,
  ) {}

  ngOnInit() {
   this.id = this.route.snapshot.params['id'];
  }

}
