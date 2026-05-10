export type TipoCampo = 'texto' | 'textarea' | 'select' | 'fecha' | 'numero' | 'email' | 'tel' | 'multi-select';

export interface OpcionCampo {
  valor: string;
  etiqueta: string;
}

export interface CampoFormulario {
  id: string;
  pregunta: string;
  textoAyuda: string;
  tipo: TipoCampo;
  requerido: boolean;
  opciones?: OpcionCampo[];
  placeholder?: string;
  valorPredefinido?: string;
  /** Si se define, este campo solo se muestra cuando el campo indicado tiene el valor indicado */
  dependeDe?: { campo: string; valor: string };
}
