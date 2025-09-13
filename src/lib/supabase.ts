import { createClient } from '@supabase/supabase-js'

// Placeholder configuration - will be replaced when Supabase is connected
const supabaseUrl = 'https://placeholder.supabase.co'
const supabaseAnonKey = 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface User {
  id: string
  email: string
  full_name: string
  role: 'patient' | 'doctor' | 'admin'
  created_at: string
  updated_at: string
}

export interface Doctor {
  id: string
  user_id: string
  specialization: string
  qualification: string
  experience_years: number
  availability: any
  consultation_fee: number
  verified: boolean
  created_at: string
}

export interface Consultation {
  id: string
  patient_id: string
  doctor_id: string
  scheduled_time: string
  consultation_type: 'chat' | 'video'
  status: 'scheduled' | 'completed' | 'cancelled'
  notes: string
  created_at: string
}

export interface HealthRecord {
  id: string
  patient_id: string
  consultation_id?: string
  symptoms: string[]
  diagnosis: string
  recommendations: string
  medications: string[]
  severity: 'low' | 'medium' | 'high'
  file_path?: string
  created_at: string
}

export interface Message {
  id: string
  consultation_id: string
  sender_id: string
  message_text: string
  created_at: string
}

// Auth helpers
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export const signUp = async (email: string, password: string, fullName: string, role: 'patient' | 'doctor' = 'patient') => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: role
      }
    }
  })
  return { data, error }
}

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

// Health Records helpers
export const createHealthRecord = async (record: Omit<HealthRecord, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('health_records')
    .insert([record])
    .select()
  return { data, error }
}

export const getUserHealthRecords = async (userId: string) => {
  const { data, error } = await supabase
    .from('health_records')
    .select('*')
    .eq('patient_id', userId)
    .order('created_at', { ascending: false })
  return { data, error }
}

// Consultation helpers
export const getDoctors = async () => {
  const { data, error } = await supabase
    .from('doctors')
    .select(`
      *,
      users!doctors_user_id_fkey (
        id,
        full_name,
        email
      )
    `)
    .eq('verified', true)
  return { data, error }
}

export const createConsultation = async (consultation: Omit<Consultation, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('consultations')
    .insert([consultation])
    .select()
  return { data, error }
}