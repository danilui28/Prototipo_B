import {createContext,useContext} from 'react';
import type {User} from '@supabase/supabase-js';
export const SessionContext=createContext<{user:User|null;role:string;ready:boolean}>({user:null,role:'',ready:false});
export const useSession=()=>useContext(SessionContext);
