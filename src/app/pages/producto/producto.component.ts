import { Component } from '@angular/core';
import { Producto, ProductoService } from '../../services/producto.service';
import { CommonModule } from '@angular/common';
import { DatetimeService } from '../../services/datetime.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-producto',
  imports: [CommonModule, RouterLink],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css',
})
export class ProductoComponent {
  productos: Producto[] = [];
  cargando = true;
  error = '';
  ahora='';
  constructor(private dt: DatetimeService, 
    private productoService: ProductoService){
       this.ahora = this.dt.format(this.dt.now());




       
    this.productoService.listar().subscribe({
      next: (data) => {
        this.productos = data;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudo cargar productos';
        this.cargando = false;
      },
      complete:()=>{
        console.log("carga completa")
        this.cargando=false;
      }
    });
  }
}
