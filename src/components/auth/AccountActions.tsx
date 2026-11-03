import { Link } from '@tanstack/react-router';
import { LogOut } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useAccount } from './SessionProvider';
import { Button } from '@/components/ui/button';
export function AccountActions(){const {user,loading,signOut}=useAccount(); const [busy,setBusy]=useState(false); if(loading)return <span role="status" className="text-sm text-muted-foreground">Checking account…</span>; if(!user)return <><Button asChild variant="ghost" size="sm"><Link to="/login">Sign in</Link></Button><Button asChild size="sm"><Link to="/register">Get started</Link></Button></>;return <><Button asChild variant="ghost" size="sm"><Link to="/auth">My account</Link></Button><Button variant="ghost" size="sm" disabled={busy} onClick={async()=>{setBusy(true);try{await signOut();}catch{toast.error('Could not sign out. Please try again.');}finally{setBusy(false);}}}><LogOut className="h-4 w-4"/>{busy?'Signing out…':'Sign out'}</Button></>}
