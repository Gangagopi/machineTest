import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Listing } from './components/listing/listing';
export const routes: Routes = [
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
    {
        path: 'listing',
        component: Listing,
     },
  // Add a redirect or home route if needed:
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
