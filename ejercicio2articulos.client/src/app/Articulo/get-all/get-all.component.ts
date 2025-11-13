import { Component, OnInit } from '@angular/core';
import { ArticuloService } from '../../Services/articulo.service'
import { Articulo } from '../../../Models/Articulo' 

@Component({
  selector: 'app-get-all',
  standalone: false,
  templateUrl: './get-all.component.html',
  styleUrl: './get-all.component.css'
})
export class GetAllComponent {
  articulos: Articulo[] = [];


  ngOnInit() {
    this.GetAll();
  }

  constructor(private usuarioService: ArticuloService) { }

  GetAll() {
    this.usuarioService.Getall().subscribe((data: Articulo[]) => {
      console.log(data)
      this.articulos = data;
    });
  }

}
