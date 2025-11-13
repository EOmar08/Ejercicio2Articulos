import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Result } from '../../Models/Result'
import { Articulo } from '../../Models/Articulo'
import { Moneda } from '../../Models/Moneda'


@Injectable({
  providedIn: 'root'
})
export class ArticuloService {
  private configUrl: string = "http://localhost:5183/api/Articulo"; // GetAll, add y put 
  // private configUrl: string = "http://localhost:5183/api/Articulo/1"; // GetById y Delete SOLAMENTE OCUPAR UNA SOLA, es decir la primera y tomarla como base para ejecutar los demas metodos de HTTP, POST, DELETE, PUT Y GET
  constructor(private httpClient: HttpClient) { }

  Getall(): Observable<Articulo[]> {
    return this.httpClient.get<Result>(this.configUrl).pipe(
      map((respuesta: Result) => {
        const articulos: Articulo[] = respuesta?.objects?.map((articulo: any) => {
          const articuloObj: Articulo = {
            idArticulo: articulo.idArticulo,
            nombre: articulo.nombre,
            precio: articulo.precio,
            descripcion: articulo.descripcion,
            fechaRegistro: articulo.fechaRegistro,
            imagen: articulo.imagen,
            moneda: {
              idMoneda: articulo.moneda.idMoneda,
              nombre: articulo.moneda.nombre,
              simbolo: articulo.moneda.simbolo,
              codigoIso: articulo.moneda.codigoIso
            }
          };
          return articuloObj;
        }) ?? [];
        return articulos;
      })
    );
  }




}
