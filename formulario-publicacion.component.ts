import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import {
  IonButton,
  IonIcon,
  IonImg,
  IonInput,
  IonItem,
  IonLabel,
  IonTextarea,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cameraOutline } from 'ionicons/icons';
import { NuevaPublicacionInput } from '../../modelos/publicacion.model';

/**
 * Componente de formulario reactivo para ingresar y validar un nuevo aviso
 * junto con su fotografía capturada mediante el plugin Camera.
 */
@Component({
  selector: 'app-formulario-publicacion',
  templateUrl: './formulario-publicacion.component.html',
  styleUrls: ['./formulario-publicacion.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonIcon,
    IonImg,
  ],
})
export class FormularioPublicacionComponent implements OnInit {
  /** Emite los datos validados de la nueva publicación hacia la página contenedora. */
  @Output() public guardarPublicacion = new EventEmitter<NuevaPublicacionInput>();

  public formularioPublicacion!: FormGroup;
  public fotoCapturadaBase64 = '';
  public errorCamara = '';
  public intentoEnvio = false;
  public mensajeValidacionGeneral = '';

  public constructor(private readonly formBuilder: FormBuilder) {
    addIcons({ cameraOutline });
  }

  public ngOnInit(): void {
    this.formularioPublicacion = this.formBuilder.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  /**
   * Captura una fotografía usando el plugin Camera de Capacitor y la guarda en base64.
   */
  public async tomarFotografia(): Promise<void> {
    this.errorCamara = '';
    this.mensajeValidacionGeneral = '';

    try {
      const imagen = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });

      if (imagen.base64String) {
        const formato = imagen.format || 'jpeg';
        this.fotoCapturadaBase64 = `data:image/${formato};base64,${imagen.base64String}`;
      }
    } catch {
      this.errorCamara =
        'No se pudo capturar la fotografía. Verifica los permisos de cámara o inténtalo nuevamente.';
    }
  }

  /**
   * Valida campos y fotografía antes de emitir la publicación.
   */
  public onSubmit(): void {
    this.intentoEnvio = true;
    this.mensajeValidacionGeneral = '';
    this.formularioPublicacion.markAllAsTouched();

    const fotoValida = this.fotoCapturadaBase64.trim().length > 0;
    if (this.formularioPublicacion.invalid || !fotoValida) {
      this.mensajeValidacionGeneral =
        'Revisa los campos obligatorios: título (mín. 5 caracteres), fotografía y descripción (mín. 20 caracteres).';
      return;
    }

    const { titulo, descripcion } = this.formularioPublicacion.value;

    this.guardarPublicacion.emit({
      titulo: (titulo as string).trim(),
      descripcion: (descripcion as string).trim(),
      fotoBase64: this.fotoCapturadaBase64,
    });
  }

  /**
   * Indica si el campo título debe mostrar mensaje de error.
   */
  public mostrarErrorTitulo(): boolean {
    const control = this.formularioPublicacion.get('titulo');
    return Boolean(control && control.invalid && (control.touched || this.intentoEnvio));
  }

  /**
   * Indica si el campo descripción debe mostrar mensaje de error.
   */
  public mostrarErrorDescripcion(): boolean {
    const control = this.formularioPublicacion.get('descripcion');
    return Boolean(control && control.invalid && (control.touched || this.intentoEnvio));
  }

  /**
   * Indica si falta capturar la fotografía obligatoria.
   */
  public mostrarErrorFotografia(): boolean {
    return this.intentoEnvio && !this.fotoCapturadaBase64;
  }
}