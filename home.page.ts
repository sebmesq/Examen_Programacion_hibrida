import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonList,
  IonText,
  IonTitle,
  IonToolbar,
  ViewWillEnter,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';
import { ModalConfirmacionComponent } from '../componentes/modal-confirmacion/modal-confirmacion.component';
import { TarjetaPublicacionComponent } from '../componentes/tarjeta-publicacion/tarjeta-publicacion.component';
import { Publicacion } from '../modelos/publicacion.model';
import { PublicacionesService } from '../servicios/publicaciones';

/**
 * Pantalla principal que lista las publicaciones comunitarias creadas,
 * permite abrir la vista de creación y gestiona la eliminación con modal.
 */
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonText,
    IonFab,
    IonFabButton,
    IonIcon,
    TarjetaPublicacionComponent,
    ModalConfirmacionComponent,
  ],
})
export class HomePage implements ViewWillEnter {
  public publicaciones: Publicacion[] = [];
  public modalEliminacionAbierto = false;
  public publicacionSeleccionada: Publicacion | null = null;

  public constructor(
    private readonly publicacionesService: PublicacionesService,
    private readonly router: Router
  ) {
    addIcons({ addOutline });
  }

  /**
   * Recarga las publicaciones cada vez que la vista entra en pantalla.
   */
  public async ionViewWillEnter(): Promise<void> {
    await this.cargarPublicaciones();
  }

  /**
   * Obtiene el listado persistido desde el servicio.
   */
  public async cargarPublicaciones(): Promise<void> {
    this.publicaciones = await this.publicacionesService.obtenerPublicaciones();
  }

  /**
   * Navega hacia la pantalla para crear una nueva publicación.
   */
  public async irACrearPublicacion(): Promise<void> {
    await this.router.navigateByUrl('/crear-publicacion');
  }

  /**
   * Abre el modal de confirmación para la publicación seleccionada.
   */
  public abrirConfirmacionEliminacion(publicacion: Publicacion): void {
    this.publicacionSeleccionada = publicacion;
    this.modalEliminacionAbierto = true;
  }

  /**
   * Cierra el modal sin eliminar la publicación.
   */
  public cerrarModalEliminacion(): void {
    this.modalEliminacionAbierto = false;
    this.publicacionSeleccionada = null;
  }

  /**
   * Elimina la publicación confirmada y actualiza la lista persistida.
   */
  public async confirmarEliminacion(publicacion: Publicacion): Promise<void> {
    this.publicaciones = await this.publicacionesService.eliminarPublicacion(
      publicacion.identificador
    );
    this.cerrarModalEliminacion();
  }
}