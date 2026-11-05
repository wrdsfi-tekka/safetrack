import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { AccountAccess } from './access';
export const getAccountAccess = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({context}): Promise<AccountAccess> => {
  const {data,error} = await context.supabase.rpc('account_access');
  if (error) throw new Error('Account access could not be checked. Please try again.');
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid account access');
  return {status: typeof data['status'] === 'string' ? data['status'] : 'pending', roles: Array.isArray(data['roles']) ? data['roles'].filter((r): r is string => typeof r === 'string') : [], mfaRequired: data['mfaRequired'] === true};
});
