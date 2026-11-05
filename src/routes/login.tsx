import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth/AuthForm';
import { pageMeta } from '@/components/site/InfoPage';
export const Route = createFileRoute('/login')({head:()=>pageMeta('Sign in','Sign in to your SafeTrack account.'),component:()=> <AuthForm mode="login"/>});
