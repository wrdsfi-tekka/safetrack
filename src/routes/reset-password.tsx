import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth/AuthForm';
import { pageMeta } from '@/components/site/InfoPage';
export const Route=createFileRoute('/reset-password')({head:()=>pageMeta('Set a new password','Securely update your SafeTrack password from a recovery email.'),component:()=> <AuthForm mode="reset"/>});
