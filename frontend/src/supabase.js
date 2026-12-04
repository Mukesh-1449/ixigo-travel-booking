
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xswtmpqlxjhrmqmjxszk.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_d-kWS53qvX8P78sfG47ynQ_7w4UtHeY";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
