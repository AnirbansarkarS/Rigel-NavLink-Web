import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://gurlxgyyuzssgtjrucnq.supabase.co';
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_TC74zDsFJTc3zYwUOgnG4g_pHMfKWDQ';

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  organization: string;
  role: string;
  tier: string;
  updated_at?: string;
}

export interface ProductKey {
  id: string;
  product_name: string;
  license_key: string;
  status: 'Active' | 'Pending' | 'Revoked';
  device_binding: string;
  expires_at: string;
}

export interface PaymentRecord {
  id: string;
  invoice_no: string;
  description: string;
  amount: string;
  status: 'Paid' | 'Processing' | 'Upcoming';
  paid_at: string;
}

export interface AccountUpdate {
  id: string;
  title: string;
  channel: 'Firmware' | 'SDK' | 'Billing' | 'Constellation';
  summary: string;
  published_at: string;
}

export const SUPABASE_CONFIG = {
  url: supabaseUrl,
  connected: Boolean(supabaseUrl && supabasePublishableKey),
};

