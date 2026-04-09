import { Component } from '@angular/core';
import { Formulario } from './formulario/formulario';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Formulario],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}