import { Component, OnInit } from '@angular/core';
import { Triangulo } from '../models/figura-geometrica.model';
import { FormsModule } from '@angular/forms';
import { IonButton, IonInput, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [FormsModule, IonItem, IonInput, IonButton],
  standalone: true,
})
export class TrianguloComponent implements OnInit {
  constructor() {}
  ngOnInit() {}

  lados = {
    ladoA: null as number | null,
    ladoB: null as number | null,
    ladoC: null as number | null
  };

  
  resultadoPerimetro: number | null = null;

  calcular() {
    const {ladoA, ladoB, ladoC } = this.lados;

    if (ladoA === null || ladoB === null || ladoC === null){
      return;
    } 
    const perimetro = new Triangulo("Triangulo", ladoA, ladoB, ladoC).calcularPerimetro();
    this.resultadoPerimetro = perimetro; 
  }
}
