// Catálogo de tipos de escritos legales disponibles en la plataforma

export interface TipoEscrito {
  id: string;
  nombre: string;
  descripcion: string;
  materia: 'familiar' | 'penal' | 'civil' | 'amparo';
  fase: 1 | 2 | 3;
  icono: string;
  videoId: string;
  disponible: boolean;
}

export const ESCRITOS: TipoEscrito[] = [
  // ── Fase 1 ──────────────────────────────────────────────
  {
    id: 'demanda_alimentos',
    nombre: 'Pedir pensión alimenticia',
    descripcion:
      'Solicita al juez que la persona que debe darte dinero para comida, escuela y salud lo haga. Es para ti o tus hijos.',
    materia: 'familiar',
    fase: 1,
    icono: '🍽️',
    videoId: 'VIDEO_DEMANDA_ALIMENTOS',
    disponible: true,
  },
  {
    id: 'denuncia_mp',
    nombre: 'Denunciar un delito',
    descripcion:
      'Presenta tu queja ante el Ministerio Público cuando alguien cometió un delito contra ti. Es el primer paso para que investiguen.',
    materia: 'penal',
    fase: 1,
    icono: '🛡️',
    videoId: 'VIDEO_DENUNCIA_MP',
    disponible: true,
  },
  {
    id: 'divorcio_voluntario',
    nombre: 'Divorcio cuando ambos están de acuerdo',
    descripcion:
      'Cuando tú y tu pareja quieren separarse legalmente sin pelear. Incluye acuerdos sobre hijos, dinero y bienes.',
    materia: 'familiar',
    fase: 1,
    icono: '📝',
    videoId: 'VIDEO_DIVORCIO_VOLUNTARIO',
    disponible: true,
  },

  // ── Fase 2 ──────────────────────────────────────────────
  {
    id: 'querella',
    nombre: 'Querella penal',
    descripcion:
      'Presenta una queja formal por delitos que solo se persiguen cuando tú lo pides, como amenazas o fraude.',
    materia: 'penal',
    fase: 2,
    icono: '⚖️',
    videoId: 'VIDEO_QUERELLA',
    disponible: false,
  },
  {
    id: 'contestacion_demanda',
    nombre: 'Contestar una demanda civil',
    descripcion:
      'Si alguien te demandó, este documento es tu respuesta ante el juez para defenderte con tus argumentos.',
    materia: 'civil',
    fase: 2,
    icono: '📋',
    videoId: 'VIDEO_CONTESTACION_DEMANDA',
    disponible: false,
  },
  {
    id: 'amparo_indirecto_penal',
    nombre: 'Amparo indirecto (caso penal)',
    descripcion:
      'Protege tus derechos cuando una autoridad los viola en un proceso penal. Es como pedir ayuda a un juez federal.',
    materia: 'amparo',
    fase: 2,
    icono: '🏛️',
    videoId: 'VIDEO_AMPARO_INDIRECTO_PENAL',
    disponible: false,
  },
  {
    id: 'amparo_indirecto_familiar',
    nombre: 'Amparo indirecto (caso familiar)',
    descripcion:
      'Protege tus derechos cuando una autoridad los viola en un caso de familia. Es como pedir ayuda a un juez federal.',
    materia: 'amparo',
    fase: 2,
    icono: '👨‍👩‍👧',
    videoId: 'VIDEO_AMPARO_INDIRECTO_FAMILIAR',
    disponible: false,
  },
];

export function getEscritoById(id: string): TipoEscrito | undefined {
  return ESCRITOS.find((e) => e.id === id);
}

export function getEscritosDisponibles(): TipoEscrito[] {
  return ESCRITOS.filter((e) => e.disponible);
}

export function getEscritosPorMateria(materia: TipoEscrito['materia']): TipoEscrito[] {
  return ESCRITOS.filter((e) => e.materia === materia);
}

export function getEscritosPorFase(fase: TipoEscrito['fase']): TipoEscrito[] {
  return ESCRITOS.filter((e) => e.fase === fase);
}
