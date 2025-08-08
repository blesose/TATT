import { createClient } from "@supabase/supabase-js";

// Replace with your real Supabase project values
const supabaseUrl = "https://txasupgczkpjjqjkhugz.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4YXN1cGdjemtwampxamtodWd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MjAzMzIsImV4cCI6MjA2NzQ5NjMzMn0.APL129UyLbeuPKwaWSwKr5oKgl24JCOU2N98W5BpB8A";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
