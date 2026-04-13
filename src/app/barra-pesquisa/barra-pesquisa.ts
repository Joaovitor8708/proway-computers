import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-barra-pesquisa',
  imports: [FormsModule],
  templateUrl: './barra-pesquisa.html',
  styleUrl: './barra-pesquisa.css',
})
export class BarraPesquisa {
descricao = "";

constructor(private router: Router){

}
  pesquisar(){
    if(this.descricao) {
      this.router.navigate(["produtos"], {queryParams: { descricao: this.descricao}});
      return
    }

    this.router.navigate(["produtos"])
  }
}
