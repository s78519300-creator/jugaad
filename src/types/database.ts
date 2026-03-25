export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          state: string | null
          category: string | null
          income_range: string | null
          occupation: string | null
          gender: string | null
          lang: string
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          state?: string | null
          category?: string | null
          income_range?: string | null
          occupation?: string | null
          gender?: string | null
          lang?: string
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          state?: string | null
          category?: string | null
          income_range?: string | null
          occupation?: string | null
          gender?: string | null
          lang?: string
          created_at?: string
        }
      }
      schemes: {
        Row: {
          id: string
          title: string
          description: string | null
          amount: string | null
          category: string | null
          ministry: string | null
          apply_url: string | null
          is_central: boolean
          state: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          amount?: string | null
          category?: string | null
          ministry?: string | null
          apply_url?: string | null
          is_central?: boolean
          state?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          amount?: string | null
          category?: string | null
          ministry?: string | null
          apply_url?: string | null
          is_central?: boolean
          state?: string | null
          created_at?: string
        }
      }
      user_alerts: {
        Row: {
          id: string
          user_id: string
          doc_type: string
          doc_label: string
          expiry_date: string
          notified_30: boolean
          notified_7: boolean
          notified_1: boolean
        }
        Insert: {
          id?: string
          user_id: string
          doc_type: string
          doc_label: string
          expiry_date: string
          notified_30?: boolean
          notified_7?: boolean
          notified_1?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          doc_type?: string
          doc_label?: string
          expiry_date?: string
          notified_30?: boolean
          notified_7?: boolean
          notified_1?: boolean
        }
      }
    }
  }
}
