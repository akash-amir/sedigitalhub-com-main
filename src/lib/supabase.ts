import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
  );
}

// Node 20 (used in this container's dev/SSR runtime) has no global WebSocket,
// which @supabase/realtime-js requires to construct its client. Supply the
// `ws` package's implementation on the server; the browser has a native one.
const realtimeTransport =
  typeof WebSocket === "undefined" ? (await import("ws")).WebSocket : undefined;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
  realtime: realtimeTransport ? { transport: realtimeTransport as never } : undefined,
});

/** Extra profile fields collected at sign up, stored in the `profiles` table. */
export type ProfileInsert = {
  id: string;
  full_name: string;
  phone: string;
  country: string;
  address: string;
  cnic: string;
  referral_code: string | null;
};
