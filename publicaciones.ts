import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { NuevaPublicacionInput, Publicacion } from '../modelos/publicacion.model';

/**
 * Clave utilizada para almacenar el listado de publicaciones en Preferences.
 */
const CLAVE_PUBLICACIONES = 'peor_es_nada_publicaciones_v1';

@Injectable({
  providedIn: 'root',
})
export class PublicacionesService {
  /**
   * Recupera todas las publicaciones almacenadas localmente.
   */
  public async obtenerPublicaciones(): Promise<Publicacion[]> {
    const resultado = await Preferences.get({ key: CLAVE_PUBLICACIONES });

    if (!resultado.value) {
      return [];
    }

    try {
      const listaParseada = JSON.parse(resultado.value) as Publicacion[];
      return Array.isArray(listaParseada) ? listaParseada : [];
    } catch {
      return [];
    }
  }

  /**
   * Crea una publicación asignando automáticamente la fecha actual del sistema
   * y la guarda de forma persistente en Preferences.
   */
  public async agregarPublicacion(datosEntrada: NuevaPublicacionInput): Promise<Publicacion[]> {
    const publicacionesActuales = await this.obtenerPublicaciones();

    // La fecha no la ingresa el usuario: se toma por defecto la fecha actual.
    const nuevaPublicacion: Publicacion = {
      identificador: this.generarIdentificadorUnico(),
      titulo: datosEntrada.titulo.trim(),
      descripcion: datosEntrada.descripcion.trim(),
      fotoBase64: datosEntrada.fotoBase64,
      fechaCreacion: new Date().toISOString(),
    };

    const listaActualizada = [nuevaPublicacion, ...publicacionesActuales];
    await this.guardarLista(listaActualizada);

    return listaActualizada;
  }

  /**
   * Elimina una publicación por su identificador y actualiza Preferences.
   */
  public async eliminarPublicacion(identificador: string): Promise<Publicacion[]> {
    const publicacionesActuales = await this.obtenerPublicaciones();
    const listaFiltrada = publicacionesActuales.filter(
      (publicacion) => publicacion.identificador !== identificador
    );

    await this.guardarLista(listaFiltrada);
    return listaFiltrada;
  }

  /**
   * Persiste el arreglo completo de publicaciones en formato JSON.
   */
  private async guardarLista(publicaciones: Publicacion[]): Promise<void> {
    await Preferences.set({
      key: CLAVE_PUBLICACIONES,
      value: JSON.stringify(publicaciones),
    });
  }

  /**
   * Genera un identificador único legible para cada aviso.
   */
  private generarIdentificadorUnico(): string {
    return `pub_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  }
}