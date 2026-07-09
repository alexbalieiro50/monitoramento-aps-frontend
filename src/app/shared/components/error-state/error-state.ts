import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-state',
  imports: [],
  templateUrl: './error-state.html',
  styleUrl: './error-state.css',
})
export class ErrorState {
  title = input('Erro');
  message = input('Ocorreu um erro inesperado.');
  buttonText = input('Tentar novamente');
}
