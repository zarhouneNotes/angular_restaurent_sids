import { Routes } from '@angular/router';
import { PlatPage } from './components/plat-page/plat-page';
import { App } from './app';
import { Plat } from './components/plat/plat';
import { Cart } from './components/cart/cart';

export const routes: Routes = [
    { path: '', component: Plat },
  { path: 'recipe/:id', component: PlatPage },
  { path: 'cart', component: Cart },
];
