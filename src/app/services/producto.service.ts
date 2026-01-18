import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export type Producto = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};
@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  constructor(private http: HttpClient) {}
  listar(): Observable<Producto[]> {
    return this.http.get<Producto[]>('https://fakestoreapi.com/products');
  }
  obtenerPorId(id:Number):Observable<Producto> {
    return this.http.get<Producto>('https://fakestoreapi.com/products/'+id);
  }
}
