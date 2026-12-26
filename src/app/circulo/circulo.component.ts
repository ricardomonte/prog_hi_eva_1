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

  radioCirculo: number = 0;
  resultadoPerimetro: number | null = null;

  calcular() {
    const perimetro = new Circulo("Circulo", this.radioCirculo).calcularPerimetro();
    this.resultadoPerimetro = perimetro; 
  }
}
