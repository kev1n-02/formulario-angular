import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  nombre: string = '';
  apellido: string = '';
  edad: string = '';
  cedula: string = '';
  correo: string = '';
  telefono: string = '';
  ciudadania: string = '';
  sexo: string = '';

  // SOLO LETRAS
  soloLetras(event: KeyboardEvent) {
    const tecla = event.key;
    const patron = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if (!patron.test(tecla) && tecla !== 'Backspace') {
      event.preventDefault();
    }
  }

  // SOLO NÚMEROS
  soloNumeros(event: KeyboardEvent) {
    const tecla = event.key;
    const patron = /^[0-9]$/;

    if (!patron.test(tecla) && tecla !== 'Backspace') {
      event.preventDefault();
    }
  }

  guardarDatos(formulario: any) {
    if (formulario.valid) {
      alert('Formulario enviado correctamente ✅');

      console.log('Nombre:', this.nombre);
      console.log('Apellido:', this.apellido);
      console.log('Edad:', this.edad);
      console.log('Cédula:', this.cedula);
      console.log('Correo:', this.correo);
      console.log('Teléfono:', this.telefono);
      console.log('Ciudadanía:', this.ciudadania);
      console.log('Sexo:', this.sexo);

      formulario.reset();
    }
  }
}