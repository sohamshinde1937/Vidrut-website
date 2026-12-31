'use client';
import {useEffect,useState} from 'react';
import {motion} from 'framer-motion';
import {CONTACT_EMAIL} from '../data/team';
const ROLES=['Sponsor','Industry Delegate','Professor / Judge','Student Builder'];
const KEY='vidrut-visitors';
export default function Wall(){
  const [list,setList]=useState([]),[live,setLive]=useState(false),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[open,setOpen]=useState(false);
  useEffect(()=>{
    const load=()=>fetch('/api/visitors').then(r=>{if(!r.ok)throw 0;return r.json()}).then(v=>{setList(v);setLive(true)})
      .catch(()=>{setLive(false);try{setList(JSON.parse(localStorage.getItem(KEY))||[])}catch{}});
    load();const t=setInterval(load,15000);return()=>clearInterval(t);
  },[]);
  async function submit(e){
    e.preventDefault();const form=e.currentTarget,v=Object.fromEntries(new FormData(form));setBusy(true);
    try{
      const r=await fetch('/api/visitors',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)});
      if(!r.ok)throw 0;const saved=await r.json();setList(l=>[saved,...l]);setLive(true);setMsg('Signed. You are on the wall.');
    }catch{
      const next=[{...v,id:Date.now()},...list];setList(next);try{localStorage.setItem(KEY,JSON.stringify(next))}catch{}
      setMsg('Saved on this device only. The shared wall is not reachable.');
    }
    form.reset();setBusy(false);
  }
  const partner=e=>{e.preventDefault();const f=new FormData(e.currentTarget);location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Partnership: '+f.get('org'))}&body=${encodeURIComponent(f.get('note'))}`};
  return <section id="wall"><h2>Visitor wall</h2>
    <p className="font-mono text-cyan mb-4">{list.length} check-ins {live?'on the shared wall':'on this device'}</p>
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={submit} className="card p-4 space-y-3">
        <input name="name" required maxLength={60} placeholder="Name" aria-label="Name" className="field"/>
        <input name="org" required maxLength={80} placeholder="Organization / IIT / Company" aria-label="Organization" className="field"/>
        <select name="role" aria-label="Role" className="field">{ROLES.map(r=><option key={r}>{r}</option>)}</select>
        <input name="note" maxLength={140} placeholder="Short note (shown publicly)" aria-label="Note" className="field"/>
        <button disabled={busy} className="btn btn-main w-full">Sign the wall</button><p aria-live="polite">{msg}</p>
      </form>
      <ul className="space-y-3 max-h-96 overflow-auto">{!list.length&&<li className="text-slate-600">No check-ins yet. Be the first to sign.</li>}
        {list.map(v=><motion.li key={v.id} initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} className="card p-3 break-words"><b>{v.name}</b> <span className="text-safety text-sm">{v.role}</span><div className="text-sm text-slate-600">{v.org}</div>{v.note&&<p>{v.note}</p>}</motion.li>)}</ul>
    </div>
    <div className="flex flex-wrap gap-3 mt-8"><a className="btn" href="/assets/capability-deck.pdf" download>Download Team Capability Deck (PDF)</a><button className="btn btn-main" onClick={()=>setOpen(true)}>Partner With Team Vidrut</button></div>
    {open&&<div role="dialog" aria-modal="true" aria-label="Partner with us" className="fixed inset-0 z-50 bg-black/80 grid place-items-center p-4" onKeyDown={e=>e.key==='Escape'&&setOpen(false)}>
      <form onSubmit={partner} className="card p-5 w-full max-w-md space-y-3"><input autoFocus name="org" required placeholder="Your organization" className="field"/><textarea name="note" required placeholder="How would you like to partner?" className="field"/>
        <button className="btn btn-main">Open email draft</button> <button type="button" className="btn" onClick={()=>setOpen(false)}>Close</button></form></div>}
  </section>;
}
