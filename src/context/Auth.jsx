import {createContext,useContext,useEffect,useRef,useState} from 'react';
import {api,setSessionGetter} from '../lib/api';
const Context=createContext();
export const useAuth=()=>useContext(Context);
export function AuthProvider({children}){
 const [client,setClient]=useState(null),[session,setSession]=useState(null),[profile,setProfile]=useState(null),[ready,setReady]=useState(false),[error,setError]=useState('');
 const sessionRef=useRef(null);
 useEffect(()=>{let subscription,active=true;
 setSessionGetter(()=>sessionRef.current);
 api('/config').then(async config=>{
  if(!config.supabaseUrl||!config.supabaseKey) throw Error('Add the Supabase settings to the backend environment file.');
  const {createClient}=await import('@supabase/supabase-js');
  const supabase=createClient(config.supabaseUrl,config.supabaseKey,{auth:{flowType:'pkce',detectSessionInUrl:false}});
  if(!active)return;setClient(supabase);
  const {data}=await supabase.auth.getSession(); sessionRef.current=data.session;setSession(data.session);
  subscription=supabase.auth.onAuthStateChange((_event,next)=>{sessionRef.current=next;setSession(next);}).data.subscription;
 }).catch(e=>setError(e.message)).finally(()=>setReady(true));
 return()=>{active=false;subscription?.unsubscribe();};},[]);
 useEffect(()=>{let active=true;setProfile(null);if(session) api('/me').then(p=>{if(active)setProfile(p);}).catch(e=>setError(e.message));return()=>{active=false;};},[session]);
 return <Context.Provider value={{client,session,profile,ready,error,signOut:()=>client?.auth.signOut()}}>{children}</Context.Provider>;
}
