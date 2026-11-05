import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { AuthCard } from '@/components/site/AuthCard';
import { AccountActions } from '@/components/auth/AccountActions';
import { pageMeta } from '@/components/site/InfoPage';
import { useAccount } from '@/components/auth/SessionProvider';
export const Route=createFileRoute('/mfa')({head:()=>pageMeta('Admin verification','Verify a second factor before SafeTrack administration.'),component:Mfa});
function Mfa(){const {user,loading}=useAccount();const navigate=useNavigate();const [factor,setFactor]=useState(''),[qr,setQr]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{if(loading)return;if(!user){void navigate({to:'/auth'});return;}let live=true;void supabase.auth.mfa.listFactors().then(async({data,error})=>{if(error)throw error;const verified=data.totp.find(f=>f.status==='verified');if(verified){if(live)setFactor(verified.id);return;}for(const f of data.all.filter(f=>f.factor_type==='totp' && f.status==='unverified'))await supabase.auth.mfa.unenroll({factorId:f.id});const result=await supabase.auth.mfa.enroll({factorType:'totp',friendlyName:'SafeTrack authenticator'});if(result.error)throw result.error;if(live){setFactor(result.data.id);setQr(result.data.totp.qr_code);}}).catch(()=>{if(live)setError('Could not set up verification. Please reload and try again.');});return()=>{live=false;};},[user,loading,navigate]);
  return <AuthCard title="Admin verification" subtitle={qr?'Scan this code with your authenticator app.':'Enter your authenticator code.'} fields={[{name:'code',label:'Six-digit code',autoComplete:'one-time-code',minLength:6}]} submit="Verify" busy={busy} disabled={!factor} error={error} beforeFields={qr?<img src={qr} alt="Authenticator setup QR code" className="mx-auto h-48 w-48"/>:undefined} onSubmit={async(form)=>{setBusy(true);setError('');const {error}=await supabase.auth.mfa.challengeAndVerify({factorId:factor,code:String(form.get('code')??'')});if(error)setError(error.message);else await navigate({to:'/auth',replace:true});setBusy(false);}} footer={<AccountActions/>}/>;
}
