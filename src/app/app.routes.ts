import { Routes } from '@angular/router';
import { authGuard } from '../guards/auth';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('../pages/home/home-page').then(m => m.HomePage)
    },
    {
        path: 'category/:category',
        loadComponent: () => import('../pages/catalog/catalog').then(m => m.CatalogPage)
    },
    {
        path: 'login',
        loadComponent: () => import('../pages/login/login').then(m => m.Login)
    },
    {
        path: 'home',
        loadComponent: () => import('../pages/home/home-page').then(m => m.HomePage)
    },
    {
        path: 'search',
        loadComponent: () => import('../pages/search/search').then(m => m.Search)
    },
    {
        path: 'cart',
        loadComponent: () => import('../pages/cart/cart').then(m => m.Cart),
        canActivate: [authGuard]
    },
    {
        path: '**',
        loadComponent: () => import('../pages/not-found/not-found').then(m => m.NotFoundPage)
    }
];
