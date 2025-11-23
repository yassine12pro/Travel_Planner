import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DestinationSearchComponent } from './components/destination-search/destination-search.component';
import { FavoriComponent } from './components/favori/favori.component';

export const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent }, // ✅ ajoute cette ligne
  { path: 'destinations', component: DestinationSearchComponent }, // ✅ ajoute cette ligne
  { path: 'favoris', component: FavoriComponent }, // ✅ ajoute cette ligne


  // Exemple : une page protégée
  // { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
