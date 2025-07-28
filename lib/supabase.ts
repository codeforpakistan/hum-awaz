import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Copy .env.example to .env.local and set both.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface User {
  id: string
  email: string
  full_name?: string
  phone?: string
  language: 'en' | 'ur'
  location?: string
  created_at: string
  updated_at: string
}

export interface Process {
  id: number
  title: string
  title_ur?: string
  description: string
  description_ur?: string
  category: string
  phase: 'discussion' | 'voting' | 'proposal' | 'implementation'
  location: string
  start_date: string
  end_date: string
  created_by?: string
  created_at: string
  updated_at: string
  is_active: boolean
}

export interface Proposal {
  id: number
  process_id: number
  title: string
  title_ur?: string
  description: string
  description_ur?: string
  author_id?: string
  status: 'draft' | 'submitted' | 'approved' | 'rejected'
  created_at: string
  updated_at: string
}

export interface Vote {
  id: number
  proposal_id: number
  user_id: string
  vote_type: 'support' | 'oppose' | 'abstain'
  created_at: string
}

export interface Comment {
  id: number
  proposal_id: number
  user_id: string
  content: string
  content_ur?: string
  created_at: string
  updated_at: string
} 