import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://numqyamatqkypdvtdgqp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51bXF5YW1hdHFreXBkdnRkZ3FwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA1NDI5MDIsImV4cCI6MjA1NjExODkwMn0.Z9FuW0_b8c2EeJ9B5ivhYCdBKzFnMYrIsA3J2CKV2e4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);