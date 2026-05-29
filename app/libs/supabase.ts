import { createClient } from "@supabase/supabase-js";

const URL = "https://awfniaprhdexvbeknmwq.supabase.co";
const API_KEY = "sb_publishable_QkVAGic7NWwa4r5ZD5gyqA__PofffF_";

const supabase = createClient(URL, API_KEY);

export default supabase;
