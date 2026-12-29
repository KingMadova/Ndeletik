import "server-only";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {getPublicSupabaseEnv} from "../env";
export async function createSupabaseServerClient(){const env=getPublicSupabaseEnv();if(!env)throw new Error("Supabase public environment is not configured.");const cookieStore=await cookies();return createServerClient(env.url,env.anonKey,{cookies:{getAll:()=>cookieStore.getAll(),setAll(items){try{items.forEach(({name,value,options})=>cookieStore.set(name,value,options));}catch{/* Server Components cannot always mutate cookies. */}}}});}
