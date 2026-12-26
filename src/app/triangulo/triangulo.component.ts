import { Component, OnInit } from '@angular/core';
import { Triangulo } from '../models/figura-geometrica.model';
import { FormsModule } from '@angular/forms';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg, IonInput, IonItem, IonText} from '@ionic/angular';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [FormsModule, IonItem, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonText],
  standalone: true,
})
export class TrianguloComponent implements OnInit {
  constructor() {}
  ngOnInit() {}

  camposLados: {key: 'ladoA' | 'ladoB' | 'ladoC'; label: string }[] = [
    {key: 'ladoA', label: 'Lado A(cm)'},
    {key: 'ladoB', label: 'Lado B(cm)'},
    {key: 'ladoC', label: 'Lado C(cm)'}
  ];

  lados = {
    ladoA: null as number | null,
    ladoB: null as number | null,
    ladoC: null as number | null
  };

  mensajeError: string = ""
  resultadoPerimetro: number | null = null;

  calcular() {
    const {ladoA, ladoB, ladoC } = this.lados;

    if (ladoA === null || ladoB === null || ladoC === null){
      this.mensajeError = "Los lados no pueden estar vacios";
      this.resultadoPerimetro = null;
      return;
    }

    if (ladoA <= 0 || ladoB <= 0 || ladoC <= 0) {
      this.mensajeError = "Los lados del triangulo no pueden ser menor o igual a cero";
      this.resultadoPerimetro = null;
      return;
    }
    
    this.mensajeError = "";
    const perimetro = new Triangulo("Triangulo", ladoA, ladoB, ladoC).calcularPerimetro();
    this.resultadoPerimetro = perimetro; 
  }
}
