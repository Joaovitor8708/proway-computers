import { Component } from '@angular/core';
import { CarrinhoService } from '../carrinho';
import { RouterLink } from "@angular/router";
import { BarraPesquisa } from "../barra-pesquisa/barra-pesquisa";

@Component({
  selector: 'app-header-component',
  imports: [RouterLink, BarraPesquisa],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent {

  constructor(public carrinhoService: CarrinhoService){

  }

  
}
