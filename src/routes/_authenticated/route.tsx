import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
export const Route = createFileRoute('/_authenticated')({
  ssr:false,
  beforeLoad:async()=>{const {data,error}=await supabase.auth.getUser(); if(error || !data.user) throw redirect({to:'/auth',search:{reason:'expired'}});},
  pendingComponent:()=> <div role="status" className="flex min-h-screen items-center justify-center text-muted-foreground">Checking your account…</div>,
  component:Outlet,
});
