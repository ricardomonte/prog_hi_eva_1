import { Component, OnInit } from '@angular/core';
import { Circulo } from '../models/figura-geometrica.model';
import { FormsModule } from '@angular/forms';
import { IonButton, IonInput, IonItem, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonText } from '@ionic/angular';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [FormsModule, IonItem, IonInput, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonText],
  standalone: true,
})
export class CirculoComponent implements OnInit {
  constructor() {}
  ngOnInit() {}

  mensajeError: string = ""
  radioCirculo: number | null = null;
  resultadoPerimetro: number | null = null;

  calcular() {
    if (this.radioCirculo === null) {
      this.mensajeError = "El radio del circulo no puede estar vacio";
      this.resultadoPerimetro = null;
      return;  
    }

    if (this.radioCirculo <= 0 ) {
      this.mensajeError = "El radio del circulo no puede ser menor o igual a cero";
      this.resultadoPerimetro = null;
      return;
    }

    this.mensajeError = ""
    const perimetro = new Circulo("Circulo", this.radioCirculo).calcularPerimetro();
    this.resultadoPerimetro = perimetro; 
  }
}
