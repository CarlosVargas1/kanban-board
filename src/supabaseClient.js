import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zkcxdtcwiqfvsxamvxtx.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InprY3hkdGN3aXFmdnN4YW12eHR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyOTI3NjAsImV4cCI6MjA5MTg2ODc2MH0.3P8WAtV1XJp8dBzzH8nUsdWVmbCaHOpvnNfQW3ogI8I'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)