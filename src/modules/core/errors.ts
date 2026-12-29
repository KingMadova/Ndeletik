export type AppErrorCode="VALIDATION_ERROR"|"UNAUTHORIZED"|"FORBIDDEN"|"NOT_FOUND"|"CONFLICT"|"DEPENDENCY_UNAVAILABLE"|"INTERNAL_ERROR";
export class AppError extends Error{constructor(public readonly code:AppErrorCode,message:string,public readonly status:number,options?:ErrorOptions){super(message,options);this.name="AppError";}}
export function toErrorResponse(error:unknown){if(error instanceof AppError)return{status:error.status,body:{error:error.code,message:error.message}};return{status:500,body:{error:"INTERNAL_ERROR" as const,message:"Une erreur interne est survenue."}};}
