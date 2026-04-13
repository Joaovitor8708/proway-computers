import { Component } from '@angular/core';
import { IProdutoCarregados, produtosCarregados } from './produtosCarregados';
import { DecimalPipe, CommonModule  } from '@angular/common';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ProdutosService } from '../produtos';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produtos',
  imports: [DecimalPipe, CommonModule, RouterLink, FormsModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  produtos: IProdutoCarregados[]  | undefined;

  constructor(private produtosService: ProdutosService,
    private route: ActivatedRoute
  ) {
    
}

  ngOnInit() {
    const produtos = this.produtosService.getAll();
    this.route.queryParamMap.subscribe(params => {
      const descricao = params.get("descricao")?.toLowerCase();

      if(descricao) {
        this.produtos = produtos.filter(produto => produto.descricao.toLowerCase().includes(descricao));
        return;
      }

      this.produtos = produtos
    })
  }
}
