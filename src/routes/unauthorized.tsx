import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useAccount } from '@/components/auth/SessionProvider';
import { AccountActions } from '@/components/auth/AccountActions';
import { getAccountAccess } from '@/lib/auth/access.functions';
import { destination } from '@/lib/auth/access';
import { Button } from '@/components/ui/button';
import { pageMeta } from '@/components/site/InfoPage';
export const Route=createFileRoute('/unauthorized')({head:()=>pageMeta('Access unavailable','SafeTrack account access and membership status.'),component:Status});
function Status(){const {user,loading}=useAccount();const fn=useServerFn(getAccountAccess);const {data,error,isPending,refetch}=useQuery({queryKey:['account-access'],queryFn:()=>fn(),enabled:!!user,retry:false});const pending=loading|| (!!user && isPending && !error);const title=data?.status==='suspended'?'Account suspended':data?.status==='disabled'?'Account disabled':data && data.roles.length===0?'Membership required':'Access unavailable';return <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-5 px-6"><h1 className="text-2xl font-semibold">{pending?'Checking account…':title}</h1><p className="text-muted-foreground">{pending?'Please wait.':error?'Account access could not be checked. Please try again.':data?.status==='suspended'||data?.status==='disabled'?'Contact your account administrator to restore access.':data?.roles.length===0?'Your email account is ready. An administrator must assign an active family or organization membership before dashboard access is granted.':'Your account does not have permission to open this area.'}</p>{data && destination(data)!=='/unauthorized' && <Button asChild><Link to={destination(data)}>Open my dashboard</Link></Button>}<div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>void refetch()} disabled={!user||pending}>Check again</Button><AccountActions/></div></main>}
