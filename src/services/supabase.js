import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://yvqilxcqdcygpumctnxu.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl2cWlseGNxZGN5Z3B1bWN0bnh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE2ODkzMzYxODMsImV4cCI6MjAwNDkxMjE4M30.WJN4mMGjzd_4V9dhXb-U5L8rj-O_BdOsyBSnS-_KmCw";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
