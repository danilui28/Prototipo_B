export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      actas: {
        Row: {
          cliente_datos: NonNullable<Json>
          cliente_id: string
          creado_por: string
          eliminado: boolean
          eliminado_en: string | null
          eliminado_por: string | null
          estado: string
          fecha: string
          id: string
          numero: number
          observaciones: string
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_datos: NonNullable<Json>
          cliente_id: string
          creado_por: string
          eliminado?: boolean
          eliminado_en?: string | null
          eliminado_por?: string | null
          estado?: string
          fecha?: string
          id?: string
          numero?: number
          observaciones?: string
          vendedor_id: string
        }
        Update: {
          cliente_datos?: NonNullable<Json>
          cliente_id?: string
          creado_por?: string
          eliminado?: boolean
          eliminado_en?: string | null
          eliminado_por?: string | null
          estado?: string
          fecha?: string
          id?: string
          numero?: number
          observaciones?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "actas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actas_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actas_eliminado_por_fkey"
            columns: ["eliminado_por"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actas_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_authorizations: {
        Row: {
          correo: string
        }
        ComputedFields: never
        Insert: {
          correo: string
        }
        Update: {
          correo?: string
        }
        Relationships: []
      }
      archivos_actas: {
        Row: {
          acta_id: string
          creado_en: string
          id: string
          nombre_archivo: string
          ruta_archivo: string
          tipo_archivo: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          acta_id: string
          creado_en?: string
          id?: string
          nombre_archivo: string
          ruta_archivo: string
          tipo_archivo: string
          usuario_id: string
        }
        Update: {
          acta_id?: string
          creado_en?: string
          id?: string
          nombre_archivo?: string
          ruta_archivo?: string
          tipo_archivo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "archivos_actas_acta_id_fkey"
            columns: ["acta_id"]
            isOneToOne: false
            referencedRelation: "actas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "archivos_actas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          cedula_ruc: string
          codigo: string
          creado_en: string
          direccion: string
          id: string
          nombre: string
          razon_social: string
        }
        ComputedFields: never
        Insert: {
          cedula_ruc: string
          codigo?: string
          creado_en?: string
          direccion: string
          id?: string
          nombre: string
          razon_social: string
        }
        Update: {
          cedula_ruc?: string
          codigo?: string
          creado_en?: string
          direccion?: string
          id?: string
          nombre?: string
          razon_social?: string
        }
        Relationships: []
      }
      detalle_actas: {
        Row: {
          acta_id: string
          cantidad: number
          id: string
          nombre_producto: string
          producto_id: string
        }
        ComputedFields: never
        Insert: {
          acta_id: string
          cantidad: number
          id?: string
          nombre_producto: string
          producto_id: string
        }
        Update: {
          acta_id?: string
          cantidad?: number
          id?: string
          nombre_producto?: string
          producto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "detalle_actas_acta_id_fkey"
            columns: ["acta_id"]
            isOneToOne: false
            referencedRelation: "actas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "detalle_actas_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      historial_estados: {
        Row: {
          acta_id: string
          estado_anterior: string | null
          estado_nuevo: string
          fecha_cambio: string
          id: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          acta_id: string
          estado_anterior?: string | null
          estado_nuevo: string
          fecha_cambio?: string
          id?: string
          usuario_id: string
        }
        Update: {
          acta_id?: string
          estado_anterior?: string | null
          estado_nuevo?: string
          fecha_cambio?: string
          id?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "historial_estados_acta_id_fkey"
            columns: ["acta_id"]
            isOneToOne: false
            referencedRelation: "actas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historial_estados_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      movimientos_inventario: {
        Row: {
          cantidad: number
          comentario: string
          creado_en: string
          id: string
          producto_id: string
          tipo: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          cantidad: number
          comentario?: string
          creado_en?: string
          id?: string
          producto_id: string
          tipo: string
          usuario_id: string
        }
        Update: {
          cantidad?: number
          comentario?: string
          creado_en?: string
          id?: string
          producto_id?: string
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "movimientos_inventario_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movimientos_inventario_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      productos: {
        Row: {
          activo: boolean
          creado_en: string
          descripcion: string
          existencias: number
          id: string
          nombre: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          creado_en?: string
          descripcion?: string
          existencias?: number
          id?: string
          nombre: string
        }
        Update: {
          activo?: boolean
          creado_en?: string
          descripcion?: string
          existencias?: number
          id?: string
          nombre?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          activo: boolean
          apellido: string
          correo: string
          creado_en: string
          id: string
          nombre: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          apellido?: string
          correo?: string
          creado_en?: string
          id: string
          nombre?: string
        }
        Update: {
          activo?: boolean
          apellido?: string
          correo?: string
          creado_en?: string
          id?: string
          nombre?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendedores: {
        Row: {
          activo: boolean
          creado_en: string
          id: string
          perfil_id: string
          telefono: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          creado_en?: string
          id?: string
          perfil_id: string
          telefono?: string
        }
        Update: {
          activo?: boolean
          creado_en?: string
          id?: string
          perfil_id?: string
          telefono?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendedores_perfil_id_fkey"
            columns: ["perfil_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      change_delivery: {
        Args: { p_acta: string; p_estado: string }
        Returns: undefined
      }
      create_acta: {
        Args: {
          p_cliente: string
          p_observaciones: string
          p_productos: Json
          p_vendedor: string
        }
        Returns: string
      }
      dashboard_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      delete_acta: { Args: { p_acta: string }; Returns: undefined }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      my_vendor_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
      register_movement: {
        Args: {
          p_cantidad: number
          p_comentario: string
          p_producto: string
          p_tipo: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "administrador" | "encargado"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["administrador", "encargado"],
    },
  },
} as const
