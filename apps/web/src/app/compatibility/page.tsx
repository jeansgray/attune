"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  DNA_QUESTIONS, DNA_GOALS, DNA_GOAL_LABELS, DNA_IMPORT_PROMPT,
  DnaAnswersSchema, DnaProfileSchema, EMPTY_DNA, Genders,
  type DnaAnswers, type DnaProfileInput,
} from "@attune/shared";
import { SiteNav } from "@/components/AppNav";
import { api, getToken } from "@/lib/api";

type Saved = { dna: (Omit<DnaProfileInput,"consent"> & {consentedAt:string}) | null; profile: {gender:string|null;city:string|null;onboardingComplete:boolean}|null };
export default function CompatibilityPage(){
  const router=useRouter();
  const [answers,setAnswers]=useState<DnaAnswers>({...EMPTY_DNA});
  const [source,setSource]=useState<DnaProfileInput["source"]>("guided");
  const [preferences,setPreferences]=useState<DnaProfileInput["preferences"]>({goal:"long_term",genders:[],minAge:18,maxAge:100});
  const [importText,setImportText]=useState("");
  const [consent,setConsent]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const [loading,setLoading]=useState(true);
  const [saved,setSaved]=useState(false);
  useEffect(()=>{
    if(!getToken()){router.replace("/login");return;}
    api<Saved>("/profiles/me/dna").then(d=>{
      if(!d.profile?.onboardingComplete||!d.profile?.gender||!d.profile?.city){router.replace("/onboarding");return;}
      if(d.dna){setAnswers(d.dna.answers);setPreferences(d.dna.preferences);setSource(d.dna.source);setSaved(true);}
    }).catch(e=>setError(e.message)).finally(()=>setLoading(false));
  },[router]);
  const complete=Object.values(answers).filter(v=>v!==null).length;
  function importDna(){
    setError("");setMessage("");
    try{
      const result=DnaAnswersSchema.safeParse(JSON.parse(importText.trim().replace(/^```(?:json)?\s*|\s*```$/g,"")));
      if(!result.success)throw new Error("Import the eight numeric fields from the prompt only. No transcripts or other details.");
      setAnswers(result.data);setSource("chatgpt");setConsent(false);setImportText("");
      setMessage("Draft imported. Review and edit every answer below before approving.");
    }catch(e){setError(e instanceof Error?e.message:"Invalid profile");}
  }
  async function save(e:React.FormEvent){
    e.preventDefault();setError("");setMessage("");
    const result=DnaProfileSchema.safeParse({answers,preferences,source,consent});
    if(!result.success){setError("Answer at least five questions, set mutual dating preferences and approve the profile.");return;}
    setBusy(true);
    try{await api("/profiles/me/dna",{method:"POST",body:JSON.stringify(result.data)});router.push("/discover");}
    catch(e){setError(e instanceof Error?e.message:"Could not save");}finally{setBusy(false);}
  }
  async function remove(){
    if(!window.confirm("Delete your Compatibility DNA? You will stop appearing in new introductions until you create a new profile."))return;
    setBusy(true);setError("");
    try{await api("/profiles/me/dna",{method:"DELETE"});setAnswers({...EMPTY_DNA});setConsent(false);setSaved(false);setImportText("");setMessage("Compatibility DNA deleted.");}
    catch(e){setError(e instanceof Error?e.message:"Could not delete");}finally{setBusy(false);}
  }
  return <><SiteNav authed/><main className="container section">
    <div className="page-head"><div><h1>Compatibility DNA</h1><p className="meta">Find people whose way of connecting fits yours.</p></div><Link className="btn secondary" href="/onboarding">Edit basics</Link></div>
    {loading?<p className="loading-pulse">Loading your profile…</p>:<form className="panel wide" onSubmit={save}>
      <h2>Choose how to build your profile</h2>
      <div className="dna-mode"><button type="button" className={"btn "+(source==="chatgpt"?"":"secondary")} onClick={()=>{setSource("chatgpt");setConsent(false);}}>Start with ChatGPT</button><button type="button" className={"btn "+(source==="guided"?"":"secondary")} onClick={()=>{setSource("guided");setImportText("");setConsent(false);}}>Answer in Attune</button></div>
      {source==="chatgpt"&&<section className="dna-import">
        <h3>Bring a draft, not your chat history</h3><p>Copy this prompt into your own ChatGPT conversation. Copy only the resulting JSON here. Attune cannot access your ChatGPT account or private conversations.</p>
        <textarea readOnly rows={6} aria-label="ChatGPT compatibility prompt" value={DNA_IMPORT_PROMPT}/>
        <div className="dna-mode"><button type="button" className="btn secondary" onClick={async()=>{try{await navigator.clipboard.writeText(DNA_IMPORT_PROMPT);setMessage("Prompt copied.");}catch{setMessage("Select and copy the prompt above.");}}}>Copy prompt</button><a className="btn secondary" href="https://chatgpt.com/" target="_blank" rel="noreferrer">Open ChatGPT</a></div>
        <label htmlFor="dna-json">Paste only the JSON response</label><textarea id="dna-json" rows={4} maxLength={1800} value={importText} onChange={e=>setImportText(e.target.value)} placeholder='{"curiosity": 3, ...}'/>
        <button type="button" className="btn" onClick={importDna} disabled={!importText.trim()}>Review imported draft</button>
      </section>}
      {message&&<p role="status" className="score">{message}</p>}
      {error&&<p role="alert" className="error">{error}</p>}
      <h2 style={{marginTop:"2rem"}}>Your connection style</h2><p className="meta">{complete} of {DNA_QUESTIONS.length} answered · at least five required. Choose “Not sure” for unknowns.</p>
      {DNA_QUESTIONS.map(q=><fieldset key={q.key} className="dna-question"><legend>{q.question}</legend>
        <div className="dna-anchors"><span>{q.low}</span><span>{q.high}</span></div>
        <div className="dna-ratings">{[0,1,2,3,4].map(n=><button type="button" aria-label={q.label+": "+n} aria-pressed={answers[q.key]===n} key={n} className={"chip "+(answers[q.key]===n?"on":"")} onClick={()=>{setAnswers(a=>({...a,[q.key]:n}));setConsent(false);}}>{n+1}</button>)}<button type="button" aria-pressed={answers[q.key]===null} className={"chip "+(answers[q.key]===null?"on":"")} onClick={()=>{setAnswers(a=>({...a,[q.key]:null}));setConsent(false);}}>Not sure</button></div>
      </fieldset>)}
      <h2 style={{marginTop:"2rem"}}>Who you want to meet</h2><p className="meta">These preferences are provided by you, not inferred from AI.</p>
      <div className="field"><label htmlFor="goal">Looking for</label><select id="goal" value={preferences.goal} onChange={e=>{setPreferences(p=>({...p,goal:e.target.value as DnaProfileInput["preferences"]["goal"]}));setConsent(false);}}>{DNA_GOALS.map(g=><option key={g} value={g}>{DNA_GOAL_LABELS[g]}</option>)}</select></div>
      <div className="field"><label>Open to meeting</label><div className="chip-row">{Genders.map(g=><button type="button" key={g} aria-pressed={preferences.genders.includes(g)} className={"chip "+(preferences.genders.includes(g)?"on":"")} onClick={()=>{setPreferences(p=>({...p,genders:p.genders.includes(g)?p.genders.filter(x=>x!==g):[...p.genders,g]}));setConsent(false);}}>{g.replaceAll("_"," ")}</button>)}</div></div>
      <div className="dna-age"><div className="field"><label htmlFor="min-age">Minimum age</label><input id="min-age" type="number" min="18" max="100" required value={preferences.minAge} onChange={e=>{setPreferences(p=>({...p,minAge:Number(e.target.value)}));setConsent(false);}}/></div><div className="field"><label htmlFor="max-age">Maximum age</label><input id="max-age" type="number" min="18" max="100" required value={preferences.maxAge} onChange={e=>{setPreferences(p=>({...p,maxAge:Number(e.target.value)}));setConsent(false);}}/></div></div>
      <label className="dna-consent"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I have reviewed these answers and agree to use them for matching. Other members see compatibility estimates, not my individual answers. I can delete or edit my DNA at any time. <Link href="/privacy">Privacy details</Link>.</span></label>
      <div className="form-actions"><button className="btn" disabled={busy||!consent||complete<5}>{busy?"Saving…":"Approve & see introductions"}</button>{saved&&<button type="button" className="btn secondary" disabled={busy} onClick={()=>void remove()}>Delete DNA</button>}</div>
      <p className="meta">Compatibility estimates describe alignment in your approved answers; they do not predict relationship success.</p>
    </form>}
  </main></>;
}
