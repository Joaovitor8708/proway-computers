import { Component } from '@angular/core';
import { IProdutoCarregados, IProdutoCarrinho } from '../produtos/produtosCarregados';
import { CarrinhoService } from '../carrinho';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Notificacao } from '../notificacao';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrinho',
  imports: [CommonModule, DecimalPipe, FormsModule, RouterLink],
  standalone: true,
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {
  produto: IProdutoCarregados | undefined;
  itensCarrinho: IProdutoCarrinho[] = [];
  total: number = 0;

  constructor(public carrinhoService: CarrinhoService,
    private notificao: Notificacao,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.itensCarrinho = this.carrinhoService.obtemCarrinho();
    this.calcularTotal();
  }

  calcularTotal(){
    this.total = this.itensCarrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
  }

  removerProdutoCarrinho(produtoId: number) {
    const produto = this.itensCarrinho.find(item => item.id === produtoId);
    this.notificao.notificar(`${produto?.descricao} foi removido do carrinho!`);
    this.itensCarrinho = this.itensCarrinho.filter(item => item.id !== produtoId);
    this.carrinhoService.removerProdutoCarrinho(produtoId); 
    this.calcularTotal();
  }

  comprar(){
    alert("Compra Finalizada!")
    this.carrinhoService.limparCarrinho();
    this.router.navigate(["produtos"])
  }
}