import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
export const supabaseURL = 'https://tgbkeanruzqahojwyuvp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnYmtlYW5ydXpxYWhvand5dXZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY1NTIzNzUsImV4cCI6MjA2MjEyODM3NX0.q0Rm2AF_pDK9V5-iHLeqagdljkoS1FluFKhZeUfMgTg'
const supabase = createClient(supabaseURL, supabaseKey)
export default supabase;