import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth/AuthForm';
import { pageMeta } from '@/components/site/InfoPage';
export const Route=createFileRoute('/auth')({head:()=>pageMeta('Account sign in','Access your verified SafeTrack account.'),validateSearch:(s:Record<string,unknown>):{reason?:string}=>s['reason']==='expired'?{reason:'expired'}:{},component:Auth});
function Auth(){const {reason}=Route.useSearch();return <AuthForm mode="login" expired={reason==='expired'}/>}
