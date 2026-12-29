import * as SecureStore from "expo-secure-store";
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || "https://api-production-c450d.up.railway.app").replace(/\/$/,"");
const TOKEN_KEY="attune_session_v1";
let token:string|null=null;
export async function restoreToken(){try{token=await SecureStore.getItemAsync(TOKEN_KEY)}catch{token=null}return token}
export function getToken(){return token}
export async function setToken(next:string|null){token=next;if(next)await SecureStore.setItemAsync(TOKEN_KEY,next);else await SecureStore.deleteItemAsync(TOKEN_KEY)}
export class ApiError extends Error{constructor(public status:number,message:string){super(message)}}
export async function api<T=unknown>(path:string,opts:RequestInit&{auth?:boolean}={}):Promise<T>{
 const headers=new Headers(opts.headers);if(!(opts.body instanceof FormData)&&!headers.has("Content-Type"))headers.set("Content-Type","application/json");
 if(opts.auth!==false&&token)headers.set("Authorization",`Bearer ${token}`);
 const res=await fetch(`${API_URL}/api${path}`,{...opts,headers});
 if(!res.ok){const e=await res.json().catch(()=>({message:res.statusText}));if(res.status===401&&opts.auth!==false)await setToken(null).catch(()=>{});const m=Array.isArray(e.message)?e.message.join(", "):typeof e.message==="string"?e.message:"Request failed";throw new ApiError(res.status,m)}
 return res.json() as Promise<T>;
}
export async function uploadPhoto(asset:{uri:string;mimeType?:string|null;fileName?:string|null}){const data=new FormData();data.append("file",{uri:asset.uri,type:asset.mimeType||"image/jpeg",name:asset.fileName||"profile.jpg"} as unknown as Blob);return api<{url:string;photoUrls:string[]}>("/profiles/me/photos",{method:"POST",body:data})}
export type Account={id:string;profile:{displayName:string;bio:string;city:string|null;gender:import("@attune/shared").Gender|null;photoUrls:string[];specialInterests:string[];onboardingComplete:boolean}|null};
export type DnaState={dna:{answers:import("@attune/shared").DnaAnswers;preferences:import("@attune/shared").DnaProfileInput["preferences"];source:"guided"|"chatgpt"}|null;profile:{onboardingComplete:boolean;gender:string|null;city:string|null}|null};
export async function homeRoute():Promise<"/onboarding"|"/compatibility"|"/discover">{const [me,state]=await Promise.all([api<Account>("/auth/me"),api<DnaState>("/profiles/me/dna")]);if(!me.profile?.onboardingComplete||!me.profile.gender||!me.profile.city||!me.profile.photoUrls.some(u=>!u.includes("dicebear.com")))return "/onboarding";return state.dna?"/discover":"/compatibility"}
