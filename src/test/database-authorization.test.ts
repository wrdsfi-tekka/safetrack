// @vitest-environment node
import { PGlite } from '@electric-sql/pglite';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

describe('SafeTrack real PostgreSQL authorization and integrity', () => {
  it('enforces tenant, manager, field officer, consent and controlled admin rules', async () => {
    const db = new PGlite();
    try {
      await db.exec(`CREATE PUBLICATION supabase_realtime;
        CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
        CREATE SCHEMA auth; CREATE TABLE auth.users(id uuid PRIMARY KEY, raw_user_meta_data jsonb DEFAULT '{}');
        CREATE FUNCTION auth.jwt() RETURNS jsonb LANGUAGE sql STABLE AS $$ SELECT coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb $$;
        CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT (auth.jwt()->>'sub')::uuid $$;
        GRANT USAGE ON SCHEMA public,auth TO anon,authenticated,service_role;
        GRANT EXECUTE ON FUNCTION auth.jwt(),auth.uid() TO anon,authenticated,service_role;`);
      for (const file of readdirSync('drizzle/migrations').filter(f=>f.endsWith('.sql')).sort()) {
        await db.exec(readFileSync(`drizzle/migrations/${file}`, 'utf8'));
      }
      const tests = readFileSync('src/test/database-authorization.sql', 'utf8')
        .replace('\\set ON_ERROR_STOP on', '')
        .replaceAll('SET LOCAL ROLE postgres;', 'RESET ROLE;');
      const results = await db.exec(tests.replace(/INSERT INTO public.profiles\(id,display_name\) VALUES\(([^;]+)\);/g, 'INSERT INTO public.profiles(id,display_name) VALUES($1) ON CONFLICT(id) DO UPDATE SET display_name=excluded.display_name;'));
      const passed = results.flatMap(result => result.rows).filter(row => JSON.stringify(row).includes('PASS:'));
      expect(passed).toHaveLength(20);
      const remaining = await db.query<{count: number}>('SELECT count(*)::int AS count FROM public.profiles');
      expect(remaining.rows[0]?.count).toBe(0);
    } finally { await db.close(); }
  }, 60000);
});
