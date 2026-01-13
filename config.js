
import { createClient } from  'https://esm.sh/@supabase/supabase-js';

const supabaseUrl = 'https://mjrafkoggmwnutlvpebw.supabase.co'
const supabaseKey = "sb_publishable_T31eIpgGttd2zIfnLpDT7w_Y3xanh5u"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase