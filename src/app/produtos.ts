import { Injectable } from '@angular/core';
import { IProdutoCarregados, produtosCarregados } from './produtos/produtosCarregados';

@Injectable({
  providedIn: 'root',
})
export class ProdutosService {
  produtos: IProdutoCarregados[] = produtosCarregados;

  constructor() {}

  getAll(){
    return this.produtos;
  }

  getOne(produtoId: number){
    return this.produtos.find(produto => produto.id === produtoId);
  }
}
