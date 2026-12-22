import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'posts',
        loadComponent: () => import('./tela1/tela1').then(m => m.Tela1),
    },
    {
        path: 'posts/:id',
        loadComponent: () => import('./tela2/tela2').then(m => m.Tela2),
    },
    
];
