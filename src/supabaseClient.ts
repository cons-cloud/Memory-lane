import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://espngnsyyfutfumwvvhv.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzcG5nbnN5eWZ1dGZ1bXd2dmh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI4NTU0NzQsImV4cCI6MjA2ODQzMTQ3NH0.3klrE4zyCtpgZyfUBuhU1FszMWMaHOhzmDtIvOp2vcI';
export const supabase = createClient(supabaseUrl, supabaseKey); 