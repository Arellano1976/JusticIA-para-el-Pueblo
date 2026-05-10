// Catálogo de tipos de escritos legales disponibles en la plataforma

export interface TipoEscrito {
  id: string;
  nombre: string;
  descripcion: string;
  materia: 'familiar' | 'penal' | 'civil' | 'amparo' | 'fiscal' | 'administrativo' | 'electoral' | 'laboral';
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
    videoId: 'lVKYW0ucMWo',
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
    videoId: 'vdrYjE5Sqyg',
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

  // ── Fase 2 (ahora disponibles) ──────────────────────────
  {
    id: 'querella',
    nombre: 'Querella penal',
    descripcion:
      'Presenta una queja formal por delitos que solo se persiguen cuando tú lo pides, como amenazas o fraude.',
    materia: 'penal',
    fase: 1,
    icono: '⚖️',
    videoId: 'vdrYjE5Sqyg',
    disponible: true,
  },
  {
    id: 'contestacion_demanda',
    nombre: 'Contestar una demanda civil',
    descripcion:
      'Si alguien te demandó, este documento es tu respuesta ante el juez para defenderte con tus argumentos.',
    materia: 'civil',
    fase: 1,
    icono: '📋',
    videoId: 'VIDEO_CONTESTACION_DEMANDA',
    disponible: true,
  },
  {
    id: 'amparo_indirecto_penal',
    nombre: 'Amparo Indirecto (Atención Médica IMSS)',
    descripcion:
      'Si el IMSS no te atiende, no te da medicamento y está en riesgo tu vida o la de tu familiar, presenta tu demanda de Amparo y de forma INMEDIATA obligalos a que lo hagan.',
    materia: 'amparo',
    fase: 1,
    icono: '🏛️',
    videoId: 'e3Qdbs8sN6c',
    disponible: true,
  },
  {
    id: 'amparo_indirecto_familiar',
    nombre: 'Amparo indirecto (caso familiar)',
    descripcion:
      'Protege tus derechos cuando una autoridad los viola en un caso de familia. Es como pedir ayuda a un juez federal.',
    materia: 'amparo',
    fase: 1,
    icono: '👨‍👩‍👧',
    videoId: 'VIDEO_AMPARO_INDIRECTO_FAMILIAR',
    disponible: false,
  },
  {
    id: 'amparo_indirecto_laboral',
    nombre: 'Amparo indirecto (laboral)',
    descripcion:
      'Protege tus derechos laborales cuando una autoridad actúa de forma injusta en tu caso de trabajo.',
    materia: 'amparo',
    fase: 1,
    icono: '👷',
    videoId: 'VIDEO_AMPARO_INDIRECTO_LABORAL',
    disponible: false,
  },
  {
    id: 'pension_adulto_mayor',
    nombre: 'Pensión alimenticia (adulto mayor)',
    descripcion:
      'Si tienes 60 años o más y tus hijos no te apoyan económicamente, puedes pedirle al juez que los obligue a darte una pensión.',
    materia: 'familiar',
    fase: 1,
    icono: '👴',
    videoId: 'VIDEO_PENSION_ADULTO_MAYOR',
    disponible: true,
  },
  {
    id: 'guardia_custodia',
    nombre: 'Guarda y custodia de hijos',
    descripcion:
      'Pide al juez que tus hijos vivan contigo legalmente. Incluye régimen de visitas para el otro padre o madre.',
    materia: 'familiar',
    fase: 1,
    icono: '👧',
    videoId: 'VIDEO_GUARDIA_CUSTODIA',
    disponible: true,
  },
  {
    id: 'recurso_apelacion',
    nombre: 'Recurso de apelación',
    descripcion:
      'Impugna una sentencia o resolución de un juez ante un tribunal superior cuando consideras que se equivocó.',
    materia: 'civil',
    fase: 1,
    icono: '📑',
    videoId: 'VIDEO_RECURSO_APELACION',
    disponible: true,
  },
  {
    id: 'recurso_revision_amparo',
    nombre: 'Recurso de revisión en amparo',
    descripcion:
      'Impugna la sentencia de un Juzgado de Distrito en amparo ante un Tribunal Colegiado.',
    materia: 'amparo',
    fase: 1,
    icono: '🔍',
    videoId: 'VIDEO_RECURSO_REVISION',
    disponible: true,
  },
  {
    id: 'queja',
    nombre: 'Recurso de queja',
    descripcion:
      'Recurso especial para impugnar actos procesales específicos en amparo: desechamientos, suspensión, cumplimiento.',
    materia: 'amparo',
    fase: 1,
    icono: '📣',
    videoId: 'VIDEO_RECURSO_QUEJA',
    disponible: true,
  },

  // ── Fase 2 (próximamente) ─────────────────────────────
  {
    id: 'amparo_directo_civil',
    nombre: 'Amparo directo (civil)',
    descripcion:
      'Recurso contra sentencias definitivas en materia civil. Protege tus derechos ante el Tribunal Colegiado.',
    materia: 'amparo',
    fase: 2,
    icono: '🏛️',
    videoId: 'VIDEO_AMPARO_DIRECTO_CIVIL',
    disponible: false,
  },
  {
    id: 'amparo_directo_penal',
    nombre: 'Amparo directo (penal)',
    descripcion:
      'Recurso contra sentencias definitivas en materia penal. Protege tus derechos ante el Tribunal Colegiado.',
    materia: 'amparo',
    fase: 2,
    icono: '⚖️',
    videoId: 'VIDEO_AMPARO_DIRECTO_PENAL',
    disponible: false,
  },
  {
    id: 'amparo_directo_laboral',
    nombre: 'Amparo directo (laboral)',
    descripcion:
      'Recurso contra laudos o resoluciones definitivas en materia de trabajo.',
    materia: 'amparo',
    fase: 2,
    icono: '👷',
    videoId: 'VIDEO_AMPARO_DIRECTO_LABORAL',
    disponible: false,
  },
  {
    id: 'amparo_directo_fiscal',
    nombre: 'Amparo directo (fiscal)',
    descripcion:
      'Recurso contra sentencias definitivas en materia fiscal emitidas por tribunales administrativos.',
    materia: 'amparo',
    fase: 2,
    icono: '💰',
    videoId: 'VIDEO_AMPARO_DIRECTO_FISCAL',
    disponible: false,
  },
  {
    id: 'amparo_indirecto_fiscal',
    nombre: 'Amparo indirecto (fiscal)',
    descripcion:
      'Protege tus derechos cuando el SAT u otra autoridad fiscal viola tus garantías.',
    materia: 'amparo',
    fase: 2,
    icono: '🧾',
    videoId: 'VIDEO_AMPARO_INDIRECTO_FISCAL',
    disponible: false,
  },
  {
    id: 'procesos_fiscales',
    nombre: 'Procesos fiscales',
    descripcion:
      'Documentos para controversias con el SAT, impugnación de créditos fiscales y recursos administrativos tributarios.',
    materia: 'fiscal',
    fase: 2,
    icono: '📊',
    videoId: 'VIDEO_PROCESOS_FISCALES',
    disponible: false,
  },
  {
    id: 'procesos_administrativos',
    nombre: 'Procesos administrativos',
    descripcion:
      'Documentos para impugnar actos de autoridades administrativas federales, estatales o municipales.',
    materia: 'administrativo',
    fase: 2,
    icono: '🏢',
    videoId: 'VIDEO_PROCESOS_ADMINISTRATIVOS',
    disponible: false,
  },
  {
    id: 'procesos_electorales',
    nombre: 'Procesos electorales',
    descripcion:
      'Documentos para impugnar actos relacionados con procesos electorales y derechos político-electorales.',
    materia: 'electoral',
    fase: 2,
    icono: '🗳️',
    videoId: 'VIDEO_PROCESOS_ELECTORALES',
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
