/**
 * Representa un aviso comunitario publicado en la aplicación "Peor es Nada".
 */
export interface Publicacion {
  identificador: string;
  titulo: string;
  descripcion: string;
  fotoBase64: string;
  fechaCreacion: string;
}

/**
 * Datos capturados desde el formulario antes de asignar fecha e identificador.
 */
export interface NuevaPublicacionInput {
  titulo: string;
  descripcion: string;
  fotoBase64: string;
}