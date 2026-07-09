// SmartCare Supabase Client Initialization
// Exposes the supabaseClient global variable for database operations.

const SUPABASE_URL = 'https://gsgbhmhrhmmcpymvyupj.supabase.co';

// TODO: Replace this with your actual Public Anon Key from your Supabase Dashboard
const SUPABASE_KEY = 'sb_publishable_ZGlhDongP7pBR-IVIuaueg_gnmGEcNI';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);
