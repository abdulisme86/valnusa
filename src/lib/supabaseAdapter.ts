import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * VALNUSA Backend Database & Storage Integration Layer
 *
 * When SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are configured in environment variables,
 * this adapter connects to Supabase PostgreSQL & Storage using the schema in /supabase/schema.sql.
 *
 * When credentials are absent, the platform runs transparently in in-memory prototype mode
 * and reports persistenceMode = "prototype" so administrators are never misled.
 */
export interface PersistenceStatus {
  persistenceMode: 'supabase-postgresql' | 'in-memory-prototype';
  supabaseConfigured: boolean;
  adminAuthConfigured: boolean;
  message: string;
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return cachedClient;
}

export function getPersistenceStatus(): PersistenceStatus {
  const supabaseConfigured = Boolean(
    process.env.SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY),
  );
  const adminAuthConfigured = Boolean(process.env.ADMIN_PASSWORD);

  return {
    persistenceMode: supabaseConfigured ? 'supabase-postgresql' : 'in-memory-prototype',
    supabaseConfigured,
    adminAuthConfigured,
    message: supabaseConfigured
      ? 'Connected to Supabase PostgreSQL integration layer.'
      : 'Supabase credentials are not configured. Running in non-persistent in-memory prototype mode with sample data.',
  };
}
