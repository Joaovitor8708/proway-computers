import { Component } from '@angular/core';
import { ProdutosService } from '../../produtos';
import { IProdutoCarregados, IProdutoCarrinho } from '../produtosCarregados';
import { ActivatedRoute } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Notificacao } from '../../notificacao';
import { CarrinhoService } from '../../carrinho';

@Component({
  selector: 'app-detalhes-produto',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './detalhes-produto.html',
  styleUrl: './detalhes-produto.css',
})
export class DetalhesProduto {
  produto: IProdutoCarregados | undefined;
  quantidade = 1;

  constructor(private produtosService: ProdutosService,
    private route: ActivatedRoute,
    private notificacaoService: Notificacao,
    private carrinhoService: CarrinhoService) {
  
}

  ngOnInit() {
    const routeParams = this.route.snapshot.paramMap;
    const produtoId = Number(routeParams.get('id'));
    if (produtoId){
      this.produto = this.produtosService.getOne(produtoId);
    }
    
  }

  adicionarAoCarrinho(){
    this.notificacaoService.notificar(`Adicionado ${this.quantidade} ${this.produto?.descricao} ao carrinho!`);
    const produto: IProdutoCarrinho = {
      ...this.produto!,
      quantidade: this.quantidade
    }
    this.carrinhoService.adicionarAoCarrinho(produto);
  }
}
