const SUPABASE_URL = 'https://xskidjfhsjuhcdiwdspe.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_tpdOoK-13ECnXD7kNBMHVw_LZ93oAI6';

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
