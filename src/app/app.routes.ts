import { Routes } from '@angular/router';
import { ProductoComponent } from './pages/producto/producto.component';
import { ProductodetalleComponent } from './pages/productodetalle/productodetalle.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductoComponent },
  { path: 'productos/:id', component: ProductodetalleComponent },
  { path: '**', redirectTo: '' },

];
