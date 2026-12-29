import { z } from "zod";
const publicEnvSchema=z.object({NEXT_PUBLIC_SUPABASE_URL:z.string().url().optional().or(z.literal("")),NEXT_PUBLIC_SUPABASE_ANON_KEY:z.string().min(1).optional().or(z.literal(""))});
const adminEnvSchema=z.object({NEXT_PUBLIC_SUPABASE_URL:z.string().url(),SUPABASE_SERVICE_ROLE_KEY:z.string().min(1)});
export function getPublicSupabaseEnv(){const parsed=publicEnvSchema.safeParse(process.env);if(!parsed.success)return null;const url=parsed.data.NEXT_PUBLIC_SUPABASE_URL;const anonKey=parsed.data.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!anonKey)return null;return{url,anonKey};}
export function getAdminSupabaseEnv(){return adminEnvSchema.parse(process.env);}
