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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      content_overrides: {
        Row: {
          created_at: string
          id: string
          key: string
          lang: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          lang: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          lang?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          cover_url: string | null
          created_at: string
          description_en: string | null
          description_fr: string | null
          display_order: number
          end_date: string | null
          external_url: string | null
          id: string
          is_visible: boolean
          location: string | null
          slug: string
          start_date: string | null
          title_en: string | null
          title_fr: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          description_en?: string | null
          description_fr?: string | null
          display_order?: number
          end_date?: string | null
          external_url?: string | null
          id?: string
          is_visible?: boolean
          location?: string | null
          slug: string
          start_date?: string | null
          title_en?: string | null
          title_fr: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          description_en?: string | null
          description_fr?: string | null
          display_order?: number
          end_date?: string | null
          external_url?: string | null
          id?: string
          is_visible?: boolean
          location?: string | null
          slug?: string
          start_date?: string | null
          title_en?: string | null
          title_fr?: string
          updated_at?: string
        }
        Relationships: []
      }
      media_items: {
        Row: {
          caption_en: string | null
          caption_fr: string | null
          created_at: string
          display_order: number
          file_url: string
          id: string
          is_visible: boolean
          media_type: Database["public"]["Enums"]["media_type"]
          thumbnail_url: string | null
          title_en: string | null
          title_fr: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          caption_en?: string | null
          caption_fr?: string | null
          created_at?: string
          display_order?: number
          file_url: string
          id?: string
          is_visible?: boolean
          media_type?: Database["public"]["Enums"]["media_type"]
          thumbnail_url?: string | null
          title_en?: string | null
          title_fr?: string | null
          updated_at?: string
        }
        Update: {
          caption_en?: string | null
          caption_fr?: string | null
          created_at?: string
          display_order?: number
          file_url?: string
          id?: string
          is_visible?: boolean
          media_type?: Database["public"]["Enums"]["media_type"]
          thumbnail_url?: string | null
          title_en?: string | null
          title_fr?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      publications: {
        Row: {
          author: string | null
          cover_url: string | null
          created_at: string
          description_en: string | null
          description_fr: string | null
          display_order: number
          file_name: string | null
          file_url: string | null
          id: string
          institution: string | null
          is_visible: boolean
          pub_type: Database["public"]["Enums"]["publication_type"]
          title: string
          updated_at: string
          year: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          cover_url?: string | null
          created_at?: string
          description_en?: string | null
          description_fr?: string | null
          display_order?: number
          file_name?: string | null
          file_url?: string | null
          id?: string
          institution?: string | null
          is_visible?: boolean
          pub_type?: Database["public"]["Enums"]["publication_type"]
          title: string
          updated_at?: string
          year?: string | null
        }
        Update: {
          author?: string | null
          cover_url?: string | null
          created_at?: string
          description_en?: string | null
          description_fr?: string | null
          display_order?: number
          file_name?: string | null
          file_url?: string | null
          id?: string
          institution?: string | null
          is_visible?: boolean
          pub_type?: Database["public"]["Enums"]["publication_type"]
          title?: string
          updated_at?: string
          year?: string | null
        }
        Relationships: []
      }
      team_members: {
        Row: {
          achievements: NonNullable<Json>
          bio_en: NonNullable<Json>
          bio_fr: NonNullable<Json>
          category: Database["public"]["Enums"]["team_category"]
          created_at: string
          display_order: number
          ethnic_group: Database["public"]["Enums"]["ethnic_group"]
          id: string
          is_visible: boolean
          name: string
          portrait_position: string | null
          portrait_url: string | null
          quote_en: string | null
          quote_fr: string | null
          role_en: string | null
          role_fr: string | null
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          achievements?: NonNullable<Json>
          bio_en?: NonNullable<Json>
          bio_fr?: NonNullable<Json>
          category: Database["public"]["Enums"]["team_category"]
          created_at?: string
          display_order?: number
          ethnic_group?: Database["public"]["Enums"]["ethnic_group"]
          id?: string
          is_visible?: boolean
          name: string
          portrait_position?: string | null
          portrait_url?: string | null
          quote_en?: string | null
          quote_fr?: string | null
          role_en?: string | null
          role_fr?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          achievements?: NonNullable<Json>
          bio_en?: NonNullable<Json>
          bio_fr?: NonNullable<Json>
          category?: Database["public"]["Enums"]["team_category"]
          created_at?: string
          display_order?: number
          ethnic_group?: Database["public"]["Enums"]["ethnic_group"]
          id?: string
          is_visible?: boolean
          name?: string
          portrait_position?: string | null
          portrait_url?: string | null
          quote_en?: string | null
          quote_fr?: string | null
          role_en?: string | null
          role_fr?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "editor" | "user"
      ethnic_group: "bamoun" | "nso" | "bafia" | "autre"
      media_type: "image" | "video"
      publication_type: "article" | "thesis" | "book" | "report" | "other"
      team_category:
        | "bureau"
        | "conseil"
        | "sages"
        | "representants"
        | "parrains"
        | "honneur"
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
      app_role: ["admin", "editor", "user"],
      ethnic_group: ["bamoun", "nso", "bafia", "autre"],
      media_type: ["image", "video"],
      publication_type: ["article", "thesis", "book", "report", "other"],
      team_category: [
        "bureau",
        "conseil",
        "sages",
        "representants",
        "parrains",
        "honneur",
      ],
    },
  },
} as const
