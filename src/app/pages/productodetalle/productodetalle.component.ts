import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Producto, ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-productodetalle',
  imports: [RouterLink],
  templateUrl: './productodetalle.component.html',
  styleUrl: './productodetalle.component.css',
})
export class ProductodetalleComponent {
  producto?: Producto;
  id:Number;
  cargando = true;
  error = '';
  constructor( private route: ActivatedRoute,
    private productoService: ProductoService
  ){
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.obtenerProducto();
  }
  obtenerProducto(){
    this.productoService.obtenerPorId(this.id).subscribe({
      next: (data) => {
        this.producto = data;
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
