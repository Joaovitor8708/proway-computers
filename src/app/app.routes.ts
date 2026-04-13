import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', redirectTo: 'produtos', pathMatch: 'full'},

    {path: 'produtos', loadComponent: () => import('./produtos/produtos').then(m => m.Produtos)},
    {path: 'produtos/:id', loadComponent: () => import('./produtos/detalhes-produto/detalhes-produto').then(m => m.DetalhesProduto)},
    {path: 'carrinho', loadComponent: () => import('./carrinho/carrinho').then(m => m.Carrinho)},
    {path: 'contato', loadComponent: () => import ('./contato/contato').then(m => m.Contato)},
    {path: '**', loadComponent: () => import('./nao-encontrado/nao-encontrado').then(m=> m.NaoEncontrado)}
];
