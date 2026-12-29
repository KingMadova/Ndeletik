import {NextResponse} from "next/server";
import {getPublicSupabaseEnv} from "@/modules/core/env";
export const dynamic="force-dynamic";
export function GET(){const configured=getPublicSupabaseEnv()!==null;return NextResponse.json({status:configured?"ok":"degraded",service:"ndeletik",dependencies:{supabase:configured?"configured":"not_configured"}},{status:configured?200:503});}
