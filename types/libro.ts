export interface Libro {
  id: string;
  titulo: string;
  autor: string;
  anio?: number;
  descripcion?: string;
  leido: boolean;
  fechaCreacion: Date;
}

export type LibroFormData = {
  titulo: string;
  autor: string;
  anio: string;
  descripcion: string;
};

export interface LibroFormErrors {
  titulo?: string;
  autor?: string;
  anio?: string;
}
