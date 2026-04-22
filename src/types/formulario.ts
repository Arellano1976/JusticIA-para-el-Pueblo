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
}
