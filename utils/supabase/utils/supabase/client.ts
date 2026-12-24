import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "./env";

// Use inside Client Components ("use client").
export const createClient = () => createBrowserClient(supabaseUrl!, supabaseKey!);
