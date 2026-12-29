import {z} from "zod";
const allowedProtocols=new Set(["http:","https:","mailto:","tel:"]);
export const safeUrlSchema=z.string().trim().min(1).max(2048).superRefine((value,ctx)=>{try{const url=new URL(value);if(!allowedProtocols.has(url.protocol))ctx.addIssue({code:"custom",message:"Protocole URL non autorisé."});if((url.protocol==="http:"||url.protocol==="https:")&&!url.hostname)ctx.addIssue({code:"custom",message:"Nom d'hôte manquant."});}catch{ctx.addIssue({code:"custom",message:"URL invalide."});}});
