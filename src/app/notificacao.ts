import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
@Injectable({
  providedIn: 'root',
})
export class Notificacao {
constructor(private snackBar: MatSnackBar){}

  notificar(mensagem: string, acao: string = 'Ok', duracao: number = 5000) {
    this.snackBar.open(mensagem, acao, { 
        duration: duracao,
        verticalPosition: 'top',
        horizontalPosition: 'center',
      });
  }

}
