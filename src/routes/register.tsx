import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth/AuthForm';
import { pageMeta } from '@/components/site/InfoPage';
export const Route = createFileRoute('/register')({head:()=>pageMeta('Create account','Create a verified SafeTrack email account.'),component:()=> <AuthForm mode="register"/>});
