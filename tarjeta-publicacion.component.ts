import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonIcon,
  IonImg,
  IonItem,
  IonLabel,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { Publicacion } from '../../modelos/publicacion.model';

/**
 * Componente reutilizable que renderiza un aviso en el listado principal
 * y notifica cuando el usuario solicita eliminarlo.
 */
@Component({
  selector: 'app-tarjeta-publicacion',
  templateUrl: './tarjeta-publicacion.component.html',
  styleUrls: ['./tarjeta-publicacion.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    IonItem,
    IonLabel,
    IonImg,
    IonButton,
    IonIcon,
  ],
})
export class TarjetaPublicacionComponent {
  /** Publicación recibida desde la pantalla contenedora. */
  @Input() publicacion!: Publicacion;

  /** Evento emitido cuando se presiona el botón para borrar esta publicación. */
  @Output() eliminarSolicitado = new EventEmitter<Publicacion>();

  public constructor() {
    addIcons({ trashOutline });
  }

  /**
   * Emite la publicación seleccionada para abrir la confirmación de borrado.
   */
  public onSolicitarEliminacion(): void {
    this.eliminarSolicitado.emit(this.publicacion);
  }
}