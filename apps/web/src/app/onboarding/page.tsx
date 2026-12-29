"use client";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Genders, type Gender } from "@attune/shared";
import { SiteNav } from "@/components/AppNav";
import { PhotoGrid } from "@/components/PhotoGrid";
import { api, getToken } from "@/lib/api";

type Basics={displayName:string;bio:string;city:string|null;gender:Gender|null;specialInterests:string[];photoUrls:string[]};
export default function OnboardingPage(){
  const router=useRouter();
  const [bio,setBio]=useState("");const [city,setCity]=useState("");const [gender,setGender]=useState<Gender|"">("");const [interests,setInterests]=useState("");const [photos,setPhotos]=useState<string[]>([]);const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
  useEffect(()=>{if(!getToken()){router.replace("/login");return;}api<{profile:Basics|null}>("/auth/me").then(({profile:p})=>{if(p){setBio(p.bio);setCity(p.city??"");setGender(p.gender??"");setInterests(p.specialInterests.join(", "));setPhotos(p.photoUrls.filter(u=>!u.includes("dicebear.com")));}}).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[router]);
  async function save(e:FormEvent){e.preventDefault();setError("");if(!gender||!city.trim()||!photos.length){setError("Add a real profile photo, city and self-described gender.");return;}setBusy(true);try{await api("/profiles/me",{method:"PATCH",body:JSON.stringify({bio,city:city.trim(),gender,photoUrls:photos,specialInterests:interests.split(",").map(x=>x.trim()).filter(Boolean).slice(0,12),onboardingComplete:true})});router.push("/compatibility");}catch(e){setError(e instanceof Error?e.message:"Could not save");}finally{setBusy(false);}}
  return <><SiteNav authed/><main className="container section">{loading?<p className="loading-pulse">Loading profile…</p>:<form className="panel wide" onSubmit={save}><h1>First, the basics</h1><p className="meta">A few details so we can introduce you to real people. Next, build your Compatibility DNA.</p>{error&&<p className="error" role="alert">{error}</p>}
  <div className="field"><label>Profile photos</label><PhotoGrid photoUrls={photos} onChange={setPhotos} onError={setError}/></div>
  <div className="field"><label htmlFor="city">City</label><input id="city" value={city} required maxLength={80} onChange={e=>setCity(e.target.value)} placeholder="City, state"/></div>
  <div className="field"><label htmlFor="gender">I identify as</label><select id="gender" required value={gender} onChange={e=>setGender(e.target.value as Gender)}><option value="">Select</option>{Genders.map(g=><option key={g} value={g}>{g.replaceAll("_"," ")}</option>)}</select></div>
  <div className="field"><label htmlFor="bio">A little about you</label><textarea id="bio" rows={4} maxLength={600} value={bio} onChange={e=>setBio(e.target.value)}/></div>
  <div className="field"><label htmlFor="interests">Interests (comma separated)</label><input id="interests" maxLength={500} value={interests} onChange={e=>setInterests(e.target.value)}/></div>
  <button type="submit" className="btn" disabled={busy}>{busy?"Saving…":"Continue to Compatibility DNA"}</button></form>}</main></>;
}
