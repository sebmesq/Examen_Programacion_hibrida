import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { FormularioPublicacionComponent } from '../../componentes/formulario-publicacion/formulario-publicacion.component';
import { NuevaPublicacionInput } from '../../modelos/publicacion.model';
import { PublicacionesService } from '../../servicios/publicaciones';

/**
 * Pantalla encargada de alojar el formulario de creación de publicaciones
 * y persistir el aviso mediante PublicacionesService.
 */
@Component({
  selector: 'app-crear-publicacion',
  templateUrl: './crear-publicacion.page.html',
  styleUrls: ['./crear-publicacion.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    FormularioPublicacionComponent,
  ],
})
export class CrearPublicacionPage {
  public constructor(
    private readonly publicacionesService: PublicacionesService,
    private readonly router: Router
  ) {}

  /**
   * Guarda la nueva publicación en almacenamiento local y regresa al listado.
   */
  public async onGuardarPublicacion(datos: NuevaPublicacionInput): Promise<void> {
    await this.publicacionesService.agregarPublicacion(datos);
    await this.router.navigateByUrl('/home');
  }
}