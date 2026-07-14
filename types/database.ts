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
      business_templates: {
        Row: {
          config: Json
          created_at: string | null
          description: string | null
          id: string
          industry: string
          name: string
        }
        Insert: {
          config: Json
          created_at?: string | null
          description?: string | null
          id?: string
          industry: string
          name: string
        }
        Update: {
          config?: Json
          created_at?: string | null
          description?: string | null
          id?: string
          industry?: string
          name?: string
        }
        Relationships: []
      }
      businesses: {
        Row: {
          about_content: Json | null
          accent_color: string | null
          address_line1: string | null
          address_line2: string | null
          business_hours: Json | null
          city: string | null
          created_at: string | null
          email: string | null
          hero_headline: string | null
          hero_image_url: string | null
          hero_subheadline: string | null
          id: string
          industry: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          phone: string | null
          primary_color: string | null
          service_areas: string[] | null
          slug: string
          social_links: Json | null
          state: string | null
          tagline: string | null
          theme_id: string | null
          updated_at: string | null
          zip: string | null
        }
        Insert: {
          about_content?: Json | null
          accent_color?: string | null
          address_line1?: string | null
          address_line2?: string | null
          business_hours?: Json | null
          city?: string | null
          created_at?: string | null
          email?: string | null
          hero_headline?: string | null
          hero_image_url?: string | null
          hero_subheadline?: string | null
          id?: string
          industry: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          phone?: string | null
          primary_color?: string | null
          service_areas?: string[] | null
          slug: string
          social_links?: Json | null
          state?: string | null
          tagline?: string | null
          theme_id?: string | null
          updated_at?: string | null
          zip?: string | null
        }
        Update: {
          about_content?: Json | null
          accent_color?: string | null
          address_line1?: string | null
          address_line2?: string | null
          business_hours?: Json | null
          city?: string | null
          created_at?: string | null
          email?: string | null
          hero_headline?: string | null
          hero_image_url?: string | null
          hero_subheadline?: string | null
          id?: string
          industry?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          phone?: string | null
          primary_color?: string | null
          service_areas?: string[] | null
          slug?: string
          social_links?: Json | null
          state?: string | null
          tagline?: string | null
          theme_id?: string | null
          updated_at?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      domains: {
        Row: {
          business_id: string | null
          created_at: string | null
          domain: string
          id: string
          is_primary: boolean | null
          verified: boolean | null
        }
        Insert: {
          business_id?: string | null
          created_at?: string | null
          domain: string
          id?: string
          is_primary?: boolean | null
          verified?: boolean | null
        }
        Update: {
          business_id?: string | null
          created_at?: string | null
          domain?: string
          id?: string
          is_primary?: boolean | null
          verified?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "domains_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      faq_items: {
        Row: {
          answer: string
          business_id: string | null
          created_at: string | null
          id: string
          is_published: boolean | null
          question: string
          sort_order: number | null
        }
        Insert: {
          answer: string
          business_id?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          question: string
          sort_order?: number | null
        }
        Update: {
          answer?: string
          business_id?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          question?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "faq_items_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      gallery_items: {
        Row: {
          after_url: string | null
          before_url: string | null
          business_id: string | null
          caption: string | null
          created_at: string | null
          id: string
          image_url: string
          is_before_after: boolean | null
          sort_order: number | null
        }
        Insert: {
          after_url?: string | null
          before_url?: string | null
          business_id?: string | null
          caption?: string | null
          created_at?: string | null
          id?: string
          image_url: string
          is_before_after?: boolean | null
          sort_order?: number | null
        }
        Update: {
          after_url?: string | null
          before_url?: string | null
          business_id?: string | null
          caption?: string | null
          created_at?: string | null
          id?: string
          image_url?: string
          is_before_after?: boolean | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "gallery_items_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          business_id: string | null
          created_at: string | null
          email: string | null
          id: string
          ip_address: string | null
          message: string | null
          name: string
          phone: string | null
          service_needed: string | null
          source_url: string | null
          status: string | null
        }
        Insert: {
          business_id?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          ip_address?: string | null
          message?: string | null
          name: string
          phone?: string | null
          service_needed?: string | null
          source_url?: string | null
          status?: string | null
        }
        Update: {
          business_id?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          ip_address?: string | null
          message?: string | null
          name?: string
          phone?: string | null
          service_needed?: string | null
          source_url?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          business_id: string | null
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          name: string
          price_range: string | null
          slug: string
          sort_order: number | null
        }
        Insert: {
          business_id?: string | null
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          name: string
          price_range?: string | null
          slug: string
          sort_order?: number | null
        }
        Update: {
          business_id?: string | null
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          name?: string
          price_range?: string | null
          slug?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "services_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      testimonials: {
        Row: {
          author_location: string | null
          author_name: string
          business_id: string | null
          content: string
          created_at: string | null
          id: string
          is_published: boolean | null
          rating: number | null
          sort_order: number | null
          source: string | null
        }
        Insert: {
          author_location?: string | null
          author_name: string
          business_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          rating?: number | null
          sort_order?: number | null
          source?: string | null
        }
        Update: {
          author_location?: string | null
          author_name?: string
          business_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          rating?: number | null
          sort_order?: number | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "testimonials_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_business_roles: {
        Row: {
          business_id: string | null
          id: string
          role: string | null
          user_id: string | null
        }
        Insert: {
          business_id?: string | null
          id?: string
          role?: string | null
          user_id?: string | null
        }
        Update: {
          business_id?: string | null
          id?: string
          role?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_business_roles_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
