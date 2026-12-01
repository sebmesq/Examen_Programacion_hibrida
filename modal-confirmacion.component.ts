import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonModal,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { Publicacion } from '../../modelos/publicacion.model';

/**
 * Modal de confirmación para validar la eliminación de una publicación.
 */
@Component({
  selector: 'app-modal-confirmacion',
  templateUrl: './modal-confirmacion.component.html',
  styleUrls: ['./modal-confirmacion.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonModal,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonText,
  ],
})
export class ModalConfirmacionComponent {
  /** Controla si la ventana modal se encuentra abierta. */
  @Input() abierta = false;

  /** Publicación candidata a ser eliminada. */
  @Input() publicacion: Publicacion | null = null;

  /** Emite cuando el usuario cancela la acción. */
  @Output() cancelar = new EventEmitter<void>();

  /** Emite la publicación confirmada para proceder con su eliminación. */
  @Output() confirmar = new EventEmitter<Publicacion>();

  /**
   * Notifica el cierre/cancelación del modal.
   */
  public onCancelar(): void {
    this.cancelar.emit();
  }

  /**
   * Confirma la eliminación de la publicación activa.
   */
  public onConfirmar(): void {
    if (this.publicacion) {
      this.confirmar.emit(this.publicacion);
    }
  }
}