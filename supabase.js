import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = 'https://rgqgjonnrlygjbaqfllw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_HD0F7I1Z8S3HAFxgcAObFg_HMW1vH2Z';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY );
 
