"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import {SiteNav} from "@/components/AppNav";
import {ProfileGallery} from "@/components/ProfileGallery";
import {SafetyActions} from "@/components/SafetyActions";
import {PromptCard} from "@/components/PromptCard";
import {api,getToken} from "@/lib/api";

type Entitlement={isPlus:boolean;likesRemainingToday:number|null;dailyLikeLimit:number};
type Intro={userId:string;score:{total:number;coverage:number;dimensions:{label:string;score:number}[];reasons:string[];discuss:string[]};profile:{displayName:string;birthYear:number|null;bio:string;city:string|null;specialInterests:string[];photoUrls:string[]};prompts:{id:string;promptText:string;answer:string;mediaType?:string;mediaUrl?:string|null}[]};
export default function DiscoverPage(){
 const router=useRouter();const[items,setItems]=useState<Intro[]>([]);const[entitlement,setEntitlement]=useState<Entitlement|null>(null);const[loading,setLoading]=useState(true);const[error,setError]=useState("");const[busy,setBusy]=useState<string|null>(null);const[matched,setMatched]=useState("");
 useEffect(()=>{if(!getToken()){router.replace("/login");return;}api<{entitlement:Entitlement;results:Intro[]}>("/discover").then(r=>{setItems(r.results);setEntitlement(r.entitlement);}).catch(e=>{if(String(e.message).includes("Compatibility DNA"))router.replace("/compatibility");else setError(e.message);}).finally(()=>setLoading(false));},[router]);
 function remove(id:string){setItems(xs=>xs.filter(x=>x.userId!==id));}
 async function requestIntro(item:Intro){setBusy(item.userId);setError("");try{const r=await api<{matched:boolean;entitlement:Entitlement}>("/likes",{method:"POST",body:JSON.stringify({toUserId:item.userId})});setEntitlement(r.entitlement);remove(item.userId);if(r.matched)setMatched(item.profile.displayName);}catch(e){setError(e instanceof Error?e.message:"Could not send request");}finally{setBusy(null);}}
 return <><SiteNav authed/><main className="container section"><div className="page-head"><div><h1>Your introductions</h1><p className="meta">Curated by mutual preferences and reviewed connection styles. No endless swiping.</p></div><Link className="btn secondary" href="/compatibility">Edit DNA</Link></div>
 {entitlement&&<p className="meta">{entitlement.isPlus?"Attune Plus":entitlement.likesRemainingToday+" introduction requests left today"}</p>}{error&&<p role="alert" className="error">{error}</p>}{matched&&<p className="score" role="status">You and {matched} both want to connect! <Link href="/matches">Open matches</Link></p>}
 {loading?<p className="loading-pulse">Finding introductions…</p>:!items.length?<div className="empty-state"><h2>No introductions available yet</h2><p>We only show members with mutually compatible preferences and enough shared answers. Check back as the community grows.</p><Link className="btn secondary" href="/compatibility">Review your preferences</Link></div>:
 <div className="dna-intros">{items.map(item=><article className="profile-card" key={item.userId}><ProfileGallery photoUrls={item.profile.photoUrls} alt={item.profile.displayName}/><div className="profile-card-head"><div><h2>{item.profile.displayName}{item.profile.birthYear?", ~"+(new Date().getFullYear()-item.profile.birthYear):""}</h2><p className="meta">{item.profile.city??"Location not shared"}</p></div><span className="score">{item.score.total}% alignment</span></div><p>{item.profile.bio}</p>
 <div className="chip-row">{item.profile.specialInterests.map(x=><span className="chip" key={x}>{x}</span>)}</div>
 <div className="dna-explain"><h3>Why we introduced you</h3>{item.score.reasons.length?<p>Aligned on {item.score.reasons.join(", ").toLowerCase()}.</p>:<p>Both people meet each other's stated preferences.</p>}{item.score.discuss.length>0&&<p><strong>Worth discussing:</strong> {item.score.discuss.join(", ")}.</p>}
 {item.score.dimensions.map(d=><div className="dna-dimension" key={d.label}><span>{d.label}</span><progress value={d.score} max={100}/><span>{d.score}%</span></div>)}<p className="meta">{item.score.coverage}% of weighted questionnaire compared. Estimates, not predictions.</p></div>
 {item.prompts.map(p=><PromptCard key={p.id} prompt={p}/>)}<div className="form-actions"><button className="btn" disabled={busy!==null} onClick={()=>void requestIntro(item)}>{busy===item.userId?"Sending…":"Request introduction"}</button><button className="btn secondary" disabled={busy!==null} onClick={()=>remove(item.userId)}>Not now</button></div><SafetyActions userId={item.userId} displayName={item.profile.displayName} onBlocked={()=>remove(item.userId)}/></article>)}</div>}
 </main></>;
}
