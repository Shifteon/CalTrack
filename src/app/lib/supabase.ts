import { createClient } from "@supabase/supabase-js";

const supbaseUrl = process.env.NEXT_PUBLIC_DATABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_DATABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supbaseUrl, supabaseKey);