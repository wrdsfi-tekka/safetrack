import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth/AuthForm';
import { pageMeta } from '@/components/site/InfoPage';
export const Route = createFileRoute('/forgot-password')({head:()=>pageMeta('Request password reset','Request a secure SafeTrack password recovery email.'),component:()=> <AuthForm mode="forgot"/>});
