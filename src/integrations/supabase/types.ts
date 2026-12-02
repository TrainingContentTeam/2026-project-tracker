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
      course_stages: {
        Row: {
          completed: boolean
          completed_at: string | null
          course_id: string
          created_at: string
          id: string
          notes: string | null
          stage_name: Database["public"]["Enums"]["production_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          course_id: string
          created_at?: string
          id?: string
          notes?: string | null
          stage_name: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          course_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          stage_name?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_stages_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_stages_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "public_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          comments: string | null
          course_outline: string | null
          created_at: string
          date_assigned: string | null
          due_date: string | null
          id: string
          legal_review_contact: string | null
          lesson_plan: string | null
          name: string
          progress_note: string | null
          quarter: string | null
          sharepoint_link: string | null
          sme: string | null
          sme_email: string | null
          start_date: string | null
          technical_tools: string | null
          updated_at: string
          uploaded_to_lms: string | null
          vertical: string | null
          voice_over_artist: string | null
        }
        ComputedFields: never
        Insert: {
          comments?: string | null
          course_outline?: string | null
          created_at?: string
          date_assigned?: string | null
          due_date?: string | null
          id?: string
          legal_review_contact?: string | null
          lesson_plan?: string | null
          name: string
          progress_note?: string | null
          quarter?: string | null
          sharepoint_link?: string | null
          sme?: string | null
          sme_email?: string | null
          start_date?: string | null
          technical_tools?: string | null
          updated_at?: string
          uploaded_to_lms?: string | null
          vertical?: string | null
          voice_over_artist?: string | null
        }
        Update: {
          comments?: string | null
          course_outline?: string | null
          created_at?: string
          date_assigned?: string | null
          due_date?: string | null
          id?: string
          legal_review_contact?: string | null
          lesson_plan?: string | null
          name?: string
          progress_note?: string | null
          quarter?: string | null
          sharepoint_link?: string | null
          sme?: string | null
          sme_email?: string | null
          start_date?: string | null
          technical_tools?: string | null
          updated_at?: string
          uploaded_to_lms?: string | null
          vertical?: string | null
          voice_over_artist?: string | null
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
    }
    Views: {
      public_course_stages: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          course_id: string | null
          created_at: string | null
          id: string | null
          notes: string | null
          stage_name: Database["public"]["Enums"]["production_stage"] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          course_id?: string | null
          created_at?: string | null
          id?: string | null
          notes?: string | null
          stage_name?: Database["public"]["Enums"]["production_stage"] | null
          updated_at?: string | null
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          course_id?: string | null
          created_at?: string | null
          id?: string | null
          notes?: string | null
          stage_name?: Database["public"]["Enums"]["production_stage"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_stages_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_stages_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "public_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      public_courses: {
        Row: {
          comments: string | null
          course_outline: string | null
          created_at: string | null
          date_assigned: string | null
          due_date: string | null
          id: string | null
          legal_review_contact: string | null
          lesson_plan: string | null
          name: string | null
          progress_note: string | null
          quarter: string | null
          sharepoint_link: string | null
          sme: string | null
          start_date: string | null
          technical_tools: string | null
          updated_at: string | null
          uploaded_to_lms: string | null
          vertical: string | null
          voice_over_artist: string | null
        }
        ComputedFields: never
        Insert: {
          comments?: string | null
          course_outline?: string | null
          created_at?: string | null
          date_assigned?: string | null
          due_date?: string | null
          id?: string | null
          legal_review_contact?: string | null
          lesson_plan?: string | null
          name?: string | null
          progress_note?: string | null
          quarter?: string | null
          sharepoint_link?: string | null
          sme?: string | null
          start_date?: string | null
          technical_tools?: string | null
          updated_at?: string | null
          uploaded_to_lms?: string | null
          vertical?: string | null
          voice_over_artist?: string | null
        }
        Update: {
          comments?: string | null
          course_outline?: string | null
          created_at?: string | null
          date_assigned?: string | null
          due_date?: string | null
          id?: string | null
          legal_review_contact?: string | null
          lesson_plan?: string | null
          name?: string | null
          progress_note?: string | null
          quarter?: string | null
          sharepoint_link?: string | null
          sme?: string | null
          start_date?: string | null
          technical_tools?: string | null
          updated_at?: string | null
          uploaded_to_lms?: string | null
          vertical?: string | null
          voice_over_artist?: string | null
        }
        Relationships: []
      }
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
      app_role: "admin" | "editor"
      production_stage:
        | "SME"
        | "Peer Review"
        | "Legal/Policy Review"
        | "Medical Review"
        | "CQO"
        | "Outline"
        | "Survey"
        | "In Development"
        | "Testing w/ Peer"
        | "Testing w/ LMS Coordinator"
        | "Published"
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
      app_role: ["admin", "editor"],
      production_stage: [
        "SME",
        "Peer Review",
        "Legal/Policy Review",
        "Medical Review",
        "CQO",
        "Outline",
        "Survey",
        "In Development",
        "Testing w/ Peer",
        "Testing w/ LMS Coordinator",
        "Published",
      ],
    },
  },
} as const
