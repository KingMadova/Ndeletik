import {z} from "zod";
export const slugSchema=z.string().trim().toLowerCase().regex(/^[a-z0-9][a-z0-9_.-]{1,28}[a-z0-9]$/,"Identifiant invalide (3 à 30 caractères).");
export function normalizeSlug(value:string){return value.trim().toLowerCase();}
