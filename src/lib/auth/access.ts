export type AccountAccess = { status: string; roles: string[]; mfaRequired: boolean };
export function destination(access: AccountAccess): '/admin' | '/company/dashboard' | '/dashboard' | '/field-officer' | '/unauthorized' | '/mfa' {
  if (access.status !== 'active') return '/unauthorized';
  if (access.roles.some(r => ['ADMIN', 'SUPER_ADMIN'].includes(r))) return access.mfaRequired ? '/mfa' : '/admin';
  if (access.roles.some(r => ['ORGANIZATION_OWNER', 'MANAGER'].includes(r))) return '/company/dashboard';
  if (access.roles.some(r => ['FAMILY_OWNER', 'PARENT_GUARDIAN'].includes(r))) return '/dashboard';
  return access.roles.includes('FIELD_OFFICER') ? '/field-officer' : '/unauthorized';
}
export function canArea(access: AccountAccess, area: string) {
  if (access.status !== 'active') return false;
  const allowed: Record<string, string[]> = { dashboard: ['FAMILY_OWNER','PARENT_GUARDIAN'], company: ['ORGANIZATION_OWNER','MANAGER'], admin: ['ADMIN','SUPER_ADMIN'], 'field-officer': ['FIELD_OFFICER'] };
  return (area !== 'admin' || !access.mfaRequired) && access.roles.some(r => allowed[area]?.includes(r));
}
