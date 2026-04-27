import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://euiwcwkmsnriwclrazzp.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV1aXdjd2ttc25yaXdjbHJhenpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NjIxMjgsImV4cCI6MjA4ODAzODEyOH0.YlR4XNJA9nIE20AwnzAADLooihKFBVGo3iyq-z5vDrc'

export const supabase = createClient(supabaseUrl, supabaseKey)
