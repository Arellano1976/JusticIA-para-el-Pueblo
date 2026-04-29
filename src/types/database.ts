export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      usuarios: {
        Row: {
          id: string;
          email: string;
          nombre: string;
          password_hash: string;
          plan: 'gratuito' | 'documentos' | 'abogado';
          logo_despacho: string | null;
          stripe_customer: string | null;
          usuario_portal_judicial: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          nombre: string;
          password_hash: string;
          plan?: 'gratuito' | 'documentos' | 'abogado';
          logo_despacho?: string | null;
          stripe_customer?: string | null;
          usuario_portal_judicial?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          nombre?: string;
          password_hash?: string;
          plan?: 'gratuito' | 'documentos' | 'abogado';
          logo_despacho?: string | null;
          stripe_customer?: string | null;
          usuario_portal_judicial?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      documentos: {
        Row: {
          id: string;
          usuario_id: string | null;
          tipo_escrito: string;
          estado_republica: string;
          estado: 'borrador' | 'generado' | 'pagado' | 'descargado' | 'pendiente_pago';
          datos_formulario: Json;
          texto_generado: string | null;
          precio_cobrado: number | null;
          stripe_payment: string | null;
          descargas_count: number;
          ultima_descarga: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          usuario_id?: string | null;
          tipo_escrito: string;
          estado_republica: string;
          estado?: 'borrador' | 'generado' | 'pagado' | 'descargado' | 'pendiente_pago';
          datos_formulario: Json;
          texto_generado?: string | null;
          precio_cobrado?: number | null;
          stripe_payment?: string | null;
          descargas_count?: number;
          ultima_descarga?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          usuario_id?: string;
          tipo_escrito?: string;
          estado_republica?: string;
          estado?: 'borrador' | 'generado' | 'pagado' | 'descargado' | 'pendiente_pago';
          datos_formulario?: Json;
          texto_generado?: string | null;
          precio_cobrado?: number | null;
          stripe_payment?: string | null;
          descargas_count?: number;
          ultima_descarga?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "documentos_usuario_id_fkey";
            columns: ["usuario_id"];
            isOneToOne: false;
            referencedRelation: "usuarios";
            referencedColumns: ["id"];
          }
        ];
      };
      pagos: {
        Row: {
          id: string;
          documento_id: string;
          usuario_id: string;
          monto: number;
          estado: 'pendiente' | 'completado' | 'reembolsado';
          stripe_session: string;
          stripe_payment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          documento_id: string;
          usuario_id: string;
          monto: number;
          estado?: 'pendiente' | 'completado' | 'reembolsado';
          stripe_session: string;
          stripe_payment?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          documento_id?: string;
          usuario_id?: string;
          monto?: number;
          estado?: 'pendiente' | 'completado' | 'reembolsado';
          stripe_session?: string;
          stripe_payment?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "pagos_documento_id_fkey";
            columns: ["documento_id"];
            isOneToOne: false;
            referencedRelation: "documentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pagos_usuario_id_fkey";
            columns: ["usuario_id"];
            isOneToOne: false;
            referencedRelation: "usuarios";
            referencedColumns: ["id"];
          }
        ];
      };
      suscripciones_abogados: {
        Row: {
          id: string;
          usuario_id: string;
          stripe_sub_id: string;
          estado: 'activa' | 'cancelada' | 'vencida';
          periodo_inicio: string;
          periodo_fin: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          usuario_id: string;
          stripe_sub_id: string;
          estado?: 'activa' | 'cancelada' | 'vencida';
          periodo_inicio: string;
          periodo_fin: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          usuario_id?: string;
          stripe_sub_id?: string;
          estado?: 'activa' | 'cancelada' | 'vencida';
          periodo_inicio?: string;
          periodo_fin?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "suscripciones_abogados_usuario_id_fkey";
            columns: ["usuario_id"];
            isOneToOne: false;
            referencedRelation: "usuarios";
            referencedColumns: ["id"];
          }
        ];
      };
      codigos_promocion: {
        Row: {
          id: string;
          codigo: string;
          descuento_porcentaje: number;
          max_usos: number | null;
          usos_actuales: number;
          solo_primer_documento: boolean;
          activo: boolean;
          created_at: string;
          expires_at: string | null;
        };
        Insert: {
          id?: string;
          codigo: string;
          descuento_porcentaje: number;
          max_usos?: number | null;
          usos_actuales?: number;
          solo_primer_documento?: boolean;
          activo?: boolean;
          created_at?: string;
          expires_at?: string | null;
        };
        Update: {
          id?: string;
          codigo?: string;
          descuento_porcentaje?: number;
          max_usos?: number | null;
          usos_actuales?: number;
          solo_primer_documento?: boolean;
          activo?: boolean;
          created_at?: string;
          expires_at?: string | null;
        };
        Relationships: [];
      };
      usos_codigo: {
        Row: {
          id: string;
          codigo_id: string;
          usuario_id: string;
          documento_id: string;
          descuento_aplicado: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          codigo_id: string;
          usuario_id: string;
          documento_id: string;
          descuento_aplicado: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          codigo_id?: string;
          usuario_id?: string;
          documento_id?: string;
          descuento_aplicado?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "usos_codigo_codigo_id_fkey";
            columns: ["codigo_id"];
            isOneToOne: false;
            referencedRelation: "codigos_promocion";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "usos_codigo_usuario_id_fkey";
            columns: ["usuario_id"];
            isOneToOne: false;
            referencedRelation: "usuarios";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "usos_codigo_documento_id_fkey";
            columns: ["documento_id"];
            isOneToOne: false;
            referencedRelation: "documentos";
            referencedColumns: ["id"];
          }
        ];
      };
      quejas: {
        Row: {
          id: string;
          folio: string;
          nombre: string;
          correo: string;
          numero_documento: string | null;
          descripcion: string;
          solucion_esperada: string;
          estado: string;
          notas_internas: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          folio: string;
          nombre: string;
          correo: string;
          numero_documento?: string | null;
          descripcion: string;
          solucion_esperada: string;
          estado?: string;
          notas_internas?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          folio?: string;
          nombre?: string;
          correo?: string;
          numero_documento?: string | null;
          descripcion?: string;
          solucion_esperada?: string;
          estado?: string;
          notas_internas?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      estado_documento: 'borrador' | 'generado' | 'pagado' | 'descargado' | 'pendiente_pago';
      estado_pago: 'pendiente' | 'completado' | 'reembolsado';
      plan_usuario: 'gratuito' | 'documentos' | 'abogado';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Convenience type aliases
export type Usuarios = Database['public']['Tables']['usuarios']['Row'];
export type Documentos = Database['public']['Tables']['documentos']['Row'];
export type Pagos = Database['public']['Tables']['pagos']['Row'];
export type SuscripcionesAbogados = Database['public']['Tables']['suscripciones_abogados']['Row'];
export type CodigosPromocion = Database['public']['Tables']['codigos_promocion']['Row'];
export type UsosCodigo = Database['public']['Tables']['usos_codigo']['Row'];
export type Quejas = Database['public']['Tables']['quejas']['Row'];
