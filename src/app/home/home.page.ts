import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonList, IonSelect, IonSelectOption, IonCard, IonCardContent} from '@ionic/angular';
import { NgIf } from '@angular/common';
import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonList,
    IonSelect,
    IonSelectOption,
    IonCard,
    IonCardContent,
    NgIf,
    CirculoComponent,
    TrianguloComponent
  ],
  standalone: true,
})
export class HomePage {
  constructor() {}

  opcion: string = "";

  handleChange(event: any) {
    this.opcion = event.detail.value;
  }
}
