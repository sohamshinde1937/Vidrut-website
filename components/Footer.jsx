'use client';
import {useState} from 'react';
import {CONTACT_INFO as C,MOTTO} from '../data/team';

const LINKS=[['achievements','Achievements'],['video','Video & CAD'],['team','Team'],['wall','Visitor Wall']];
const filled=v=>v&&!v.startsWith('[INSERT');

export default function Footer(){
  const [copied,setCopied]=useState(false);
  const copy=()=>navigator.clipboard?.writeText(C.email).then(()=>setCopied(true)).catch(()=>{});
  return <footer id="contact" className="bg-[#030710] text-[#F5F8FF] border-t border-[color:var(--line)]" style={{'--text':'#F5F8FF','--muted':'#9FB0CC'}}>
    <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
      <div>
        <img src="/assets/vidrut-logo.png" alt="Team Vidrut" className="w-20 h-20 rounded-full mb-3"/>
        <p className="font-bold text-blue-950">{MOTTO}</p><p>{C.affiliation}</p>
      </div>
      <div className="space-y-2 break-words">
        <h3 className="font-bold text-blue-950">Contact</h3>
        <p>{filled(C.email)?<a className="text-cyan underline" href={'mailto:'+C.email}>{C.email}</a>:C.email}
          {filled(C.email)&&<button onClick={copy} className="ml-2 text-xs border border-cyan/40 rounded px-2">{copied?'Copied':'Copy'}</button>}</p>
        {C.phones.map(p=><p key={p.label}><span className="block text-sm text-slate-600">{p.label}: {p.name}</span>
          {filled(p.phone)?<a className="text-cyan underline" href={'tel:'+p.phone.replace(/\s/g,'')}>{p.phone}</a>:p.phone}</p>)}
      </div>
      <div>
        <h3 className="font-bold text-blue-950 mb-2">Quick links</h3>
        {LINKS.map(([h,n])=><a key={h} href={'#'+h} className="block hover:text-cyan">{n}</a>)}
        <div className="flex gap-4 mt-3">{Object.entries(C.socials).map(([n,u])=>filled(u)
          ?<a key={n} href={u} target="_blank" rel="noreferrer" className="text-cyan underline">{n}</a>
          :<span key={n} className="text-slate-600" title={u}>{n}</span>)}</div>
      </div>
    </div>
    <p className="border-t border-cyan/20 text-center text-sm py-4">© {new Date().getFullYear()} Team Vidrut</p>
  </footer>;
}
