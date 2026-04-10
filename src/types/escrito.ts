export type Materia = 'familiar' | 'penal' | 'civil' | 'amparo';
export type Fase = 1 | 2 | 3;
export type EstadoDocumento = 'borrador' | 'generado' | 'pagado' | 'descargado';
export type PlanUsuario = 'gratuito' | 'documentos' | 'abogado';
export type EstadoPago = 'pendiente' | 'completado' | 'reembolsado';

export interface TipoEscrito {
  id: string;
  nombre: string;
  descripcion: string;
  materia: Materia;
  fase: Fase;
  icono: string;
  videoId: string;
  disponible: boolean;
}
