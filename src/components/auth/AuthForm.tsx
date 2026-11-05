import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { supabase } from '@/integrations/supabase/client';
import { AuthCard } from '@/components/site/AuthCard';
import { useAccount } from './SessionProvider';
import { getAccountAccess } from '@/lib/auth/access.functions';
import { destination } from '@/lib/auth/access';
import { Button } from '@/components/ui/button';
export function AuthForm({mode,expired=false}:{mode:'login'|'register'|'forgot'|'reset';expired?:boolean}) {
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
  const {user,loading,recovery}=useAccount(); const navigate=useNavigate();const access=useServerFn(getAccountAccess);
  useEffect(()=>{if(mode==='login' && user && !loading && !recovery){void access().then(a=>navigate({to:destination(a),replace:true})).catch(()=>setError('Account access could not be checked. Please try again.'));}},[user,loading,mode,recovery,access,navigate]);
  async function submit(form:FormData){
    setBusy(true);setError('');setMessage('');
    const email=String(form.get('email')??'').trim(),password=String(form.get('password')??'');
    try {
      if(mode==='login') { const {error}=await supabase.auth.signInWithPassword({email,password}); if(error)throw error; const a=await access();await navigate({to:destination(a),replace:true}); }
      if(mode==='register') {const {error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin,data:{display_name:String(form.get('name')??'').trim()}}});if(error)throw error;setMessage('Check your email to confirm your account. After verification, sign in to continue.');}
      if(mode==='forgot') {const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}/reset-password`});if(error)throw error;setMessage('If an account exists for this email, a password reset link has been sent.');}
      if(mode==='reset') {
        if(!recovery)throw new Error('Open a valid password reset link from your email.');
        if(password!==String(form.get('confirmPassword')??''))throw new Error('Passwords do not match.');
        const {error}=await supabase.auth.updateUser({password});if(error)throw error;
        sessionStorage.removeItem('safetrack-recovery');await supabase.auth.signOut();setMessage('Password updated. You can now sign in with your new password.');
      }
    }catch(e){setError(e instanceof Error?e.message:'Unable to complete this request. Please try again.');}finally{setBusy(false);}
  }
  const isReset=mode==='reset',isRegister=mode==='register',isForgot=mode==='forgot';
  return <AuthCard title={isRegister?'Create your account':isForgot?'Reset your password':isReset?'Set a new password':'Welcome back'} subtitle={isRegister?'For families and organizations.':isForgot?'We’ll email you a reset link.':isReset?'Choose a new password for your account.':'Sign in to your SafeTrack account.'} submit={isRegister?'Create account':isForgot?'Send reset link':isReset?'Update password':'Sign in'} busy={busy} error={error || (isReset && !loading && !recovery && !message?'This reset link is missing or expired. Request a new one.':'')} message={message || (expired?'Your session ended. Please sign in again.':'')} onSubmit={submit} disabled={isReset && (!recovery || !!message)} fields={[
    ...(isRegister?[{name:'name',label:'Full name',autoComplete:'name'}]:[]),
    ...(!isReset?[{name:'email',label:'Email',type:'email',autoComplete:'email'}]:[]),
    ...(!isForgot?[{name:'password',label:'Password',type:'password',autoComplete:isRegister||isReset?'new-password':'current-password',minLength:isRegister||isReset?8:undefined}]:[]),
    ...(isReset?[{name:'confirmPassword',label:'Confirm password',type:'password',autoComplete:'new-password',minLength:8}]:[])
  ]} footer={<><Link to="/forgot-password" className="text-primary">{isReset?'Request a new reset link':'Forgot password?'}</Link> · <Link to={mode==='login'?'/register':'/login'} className="text-primary">{mode==='login'?'Create account':'Back to sign in'}</Link>{mode==='login' && error.toLowerCase().includes('confirm') && <Button variant="link" disabled={busy} onClick={async()=>{const input=document.getElementById('email');if(!(input instanceof HTMLInputElement))return;setBusy(true);const {error}=await supabase.auth.resend({type:'signup',email:input.value,options:{emailRedirectTo:window.location.origin}});setError(error?.message??'');setMessage(error?'':'Confirmation email sent.');setBusy(false);}}>Resend verification email</Button>}</>}/>;
}
