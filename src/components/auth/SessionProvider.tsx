import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate, useRouter } from '@tanstack/react-router';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
const SessionContext = createContext<{user: User|null; loading: boolean; recovery: boolean; signOut:()=>Promise<void>}>({user:null,loading:true,recovery:false,signOut:async()=>{}});
export const useAccount = () => useContext(SessionContext);
export function SessionProvider({children}: {children:ReactNode}) {
  const [user,setUser] = useState<User|null>(null);
  const [loading,setLoading] = useState(true);
  const [recovery,setRecovery] = useState(false);
  const navigate = useNavigate(); const router = useRouter(); const queryClient = useQueryClient();
  useEffect(()=>{
    let live=true;
    const recoveryLink = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    setRecovery(recoveryLink || sessionStorage.getItem("safetrack-recovery") === "true");
    const {data:{subscription}} = supabase.auth.onAuthStateChange((event,session)=>{
      if (!live) return;
      if(event === "PASSWORD_RECOVERY"){setRecovery(true);sessionStorage.setItem("safetrack-recovery","true");setUser(session?.user??null);setLoading(false);void navigate({to:"/reset-password",replace:true});}
      if(event === "SIGNED_OUT"){setRecovery(false);sessionStorage.removeItem("safetrack-recovery");}
      if (event==='INITIAL_SESSION' || event==='SIGNED_IN' || event==='SIGNED_OUT' || event==='USER_UPDATED') {
        setUser(session?.user ?? null); setLoading(false);
      }
      if (['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event)) {
        if(event==='SIGNED_OUT') { void queryClient.cancelQueries().then(()=>queryClient.clear()); if (router.state.location.pathname.startsWith('/dashboard') || router.state.location.pathname.startsWith('/company') || router.state.location.pathname.startsWith('/admin') || router.state.location.pathname.startsWith('/field-officer')) void navigate({to:'/auth',search:{reason:'expired'},replace:true}); }
        else void queryClient.invalidateQueries();
        void router.invalidate();
      }
    });
    void supabase.auth.getUser().then(({data})=>{if(live){setUser(data.user);setLoading(false);}});
    const onFocus=()=>{void router.invalidate();}; window.addEventListener('focus',onFocus);
    return ()=>{live=false;subscription.unsubscribe();window.removeEventListener('focus',onFocus);};
  },[navigate,router,queryClient]);
  async function signOut(){ await queryClient.cancelQueries(); queryClient.clear(); const {error}=await supabase.auth.signOut(); if(error) throw error; setUser(null); await navigate({to:'/auth',search:{reason:''},replace:true}); }
  return <SessionContext.Provider value={{user,loading,recovery,signOut}}>{children}</SessionContext.Provider>;
}
