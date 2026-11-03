import { redirect } from '@tanstack/react-router';
import { getAccountAccess } from './access.functions';
import { canArea } from './access';
export async function guardArea(area: string) {
  const access = await getAccountAccess();
  if (area === 'admin' && access.mfaRequired) throw redirect({to:'/mfa'});
  if (!canArea(access, area)) throw redirect({to:'/unauthorized'});
  return {access};
}
