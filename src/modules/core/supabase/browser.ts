"use client";
import {createBrowserClient} from "@supabase/ssr";
import {getPublicSupabaseEnv} from "../env";
export function createSupabaseBrowserClient(){const env=getPublicSupabaseEnv();if(!env)throw new Error("Supabase public environment is not configured.");return createBrowserClient(env.url,env.anonKey);}
