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
          estado: 'borrador' | 'generado' | 'pagado' | 'descargado';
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
          estado?: 'borrador' | 'generado' | 'pagado' | 'descargado';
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
          estado?: 'borrador' | 'generado' | 'pagado' | 'descargado';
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
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      estado_documento: 'borrador' | 'generado' | 'pagado' | 'descargado';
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
