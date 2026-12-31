'use client';
import {useEffect,useRef,useState} from 'react';
import {motion,useScroll,useTransform} from 'framer-motion';
import * as D from '../data/team';
import Img from '../components/Img';
import AerospaceEffects,{Particles} from '../components/AerospaceEffects';
import DroneVideo from '../components/DroneVideo';
import CadViewer from '../components/CadViewer';
import Wall from '../components/Wall';
import Footer from '../components/Footer';

const real=v=>v&&!v.startsWith('[INSERT');
const Head=({tag,a,b})=><><p className="tag">// {tag}</p><h2 className="sec-title">{a} <span>{b}</span></h2></>;

function Countdown(){
  const [now,setNow]=useState(null);
  useEffect(()=>{setNow(Date.now());const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
  const left=Date.parse(D.CONFIG.eventDate)-now;
  if(!now||Number.isNaN(left))return null;
  const s=Math.floor(left/1000);
  return <p className="orb text-sm mb-4 text-cyan">{D.CONFIG.eventName} {left>0?`${Math.floor(s/86400)}d ${Math.floor(s/3600)%24}h ${Math.floor(s/60)%60}m ${s%60}s`:'● LIVE'}</p>;
}

function Journey(){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start 70%','end 50%']});
  const pos=useTransform(scrollYProgress,v=>v*100+'%');
  return <section id="journey"><Head tag="Flight path" a="Our build" b="journey"/>
    <div ref={ref} className="relative pl-14">
      <div className="absolute left-4 inset-y-0 w-0.5 bg-[color:var(--line)]"/>
      <motion.div className="absolute left-4 top-0 w-0.5 bg-[color:var(--blue)] shadow-[0_0_12px_#1E6BFF]" style={{height:pos}}/>
      <motion.span aria-hidden="true" className="absolute left-4 -ml-3 -mt-3 text-2xl text-cyan" style={{top:pos,rotate:90}}>✈︎</motion.span>
      {D.JOURNEY.map((t,n)=><div key={t} className="card p-6 mb-6"><p className="tag">0{n+1}</p><h3 className="text-xl font-bold uppercase">{t}</h3></div>)}
    </div>
  </section>;
}

export default function Page(){
  const [zoom,setZoom]=useState(null),[sub,setSub]=useState(null),[open,setOpen]=useState(null);
  useEffect(()=>{const k=e=>e.key==='Escape'&&setZoom(null);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);

  return <AerospaceEffects>
    <main>
      <div className="relative overflow-hidden">
        <Particles/>
        <svg aria-hidden="true" viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute bottom-0 w-full h-40">
          <path d="M0 200V130L180 60L330 140L520 30L720 150L900 70L1050 130L1200 80V200Z" fill="#1E6BFF" opacity=".12"/>
          <path d="M0 200V170L250 100L450 180L650 110L850 175L1020 120L1200 170V200Z" fill="#1E6BFF" opacity=".2"/>
        </svg>
        {['top-3 left-3 border-t-2 border-l-2','top-3 right-3 border-t-2 border-r-2','bottom-3 left-3 border-b-2 border-l-2','bottom-3 right-3 border-b-2 border-r-2'].map(c=><span key={c} className={'hud '+c}/>)}
        <section id="hero" className="relative grid md:grid-cols-2 gap-10 items-center md:min-h-[80vh]">
          <div>
            <p className="tag mb-3">{D.CONFIG.gps} · VIT Bhopal</p>
            <Countdown/>
            <h1 className="font-black leading-none"><span className="block text-5xl sm:text-7xl">VIDRUT</span><span className="block text-2xl sm:text-3xl tracking-[.5em] text-cyan">DRONES</span></h1>
            <p className="orb my-6 text-lg">{D.MOTTO.split(' ').join('. ')}.</p>
            {D.heroSubtitle&&<p className="mb-5 text-slate-700">{D.heroSubtitle}</p>}
            <div className="flex flex-wrap gap-3"><a href="#team" className="btn">Meet the Team</a><a href="#video" className="btn btn-out">Explore CAD &amp; Flight</a></div>
          </div>
          <div className="float"><div className="parallax card p-3"><Img src={D.CONFIG.heroImage} alt="Team Vidrut" className="w-full h-72 md:h-96 object-contain rounded-lg"/></div></div>
        </section>
      </div>

      <section id="achievements"><Head tag="About & achievements" a="What drives" b="us"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">{D.VALUES.map(([t,x])=><div key={t} className="card p-5"><h3 className="font-bold uppercase text-cyan mb-2">{t}</h3><p className="text-sm text-slate-600">{x}</p></div>)}</div>
        {D.ACHIEVEMENTS.map(a=><article key={a.title} className="card p-5 mb-5">
          <p className="tag">{real(a.date)?a.date+' · ':''}{a.cat}</p><h3 className="text-xl font-bold my-2">{a.title}</h3><p>{a.text}</p>
          {a.photos&&<div className="grid md:grid-cols-2 gap-3 mt-4">{a.photos.map(p=><button key={p} onClick={()=>setZoom(p)} aria-label="Open photo"><Img src={p} alt={a.title} className="w-full h-52 md:h-64 object-contain rounded-lg"/></button>)}</div>}
          {a.endorsements&&<div className="grid md:grid-cols-2 gap-3 mt-4">{D.SAMVITYA_ENDORSEMENTS.map(e=><blockquote key={e.name} className="border border-[color:var(--line)] rounded-lg p-3">{real(e.quote)&&<p>“{e.quote}”</p>}<footer className="text-sm text-cyan">{e.name}{real(e.title)?', '+e.title:''}</footer></blockquote>)}</div>}
        </article>)}
      </section>

      <section id="video"><p className="tag mb-3">// Flight footage</p><DroneVideo/></section>
      <section id="model"><Head tag="CAD model" a="Explore in" b="3D"/><CadViewer/></section>
      <Journey/>

      <section id="team"><Head tag="Crew" a="The minds behind" b="Vidrut"/>
        <div className="grid md:grid-cols-3 gap-5">{D.LEADERSHIP.map(p=><div key={p.role} className="card overflow-hidden">
          <button className="w-full text-left" aria-expanded={open===p.role} onClick={()=>setOpen(open===p.role?null:p.role)}>
            <Img src={p.img} alt={p.name} className="w-full h-80 object-cover object-top"/>
            <div className="p-4"><h3 className="text-lg font-bold">{p.name}</h3><p className="text-cyan">{p.role}</p>
              {open===p.role&&<p className="text-sm mt-2">Specialty: {p.specialty}<br/>Breakthrough: {p.breakthrough}</p>}</div></button>
          {p.linkedin&&<a href={p.linkedin} className="block px-4 pb-4 text-cyan">LinkedIn</a>}
        </div>)}</div>
        <div className="card p-3 mt-6"><Img src="/assets/whole-team.jpg" alt="Full Team Vidrut" className="w-full h-64 md:h-96 object-cover rounded-lg"/>
          <div className="flex flex-wrap gap-2 mt-3">{Object.keys(D.TEAM_ROSTER).map(k=><button key={k} aria-pressed={sub===k} onClick={()=>setSub(sub===k?null:k)} className="border border-[color:var(--line)] rounded-full px-4 py-2 text-sm">{k}</button>)}</div>
          {sub&&<p className="mt-3">{D.TEAM_ROSTER[sub].join(', ')}</p>}</div>
      </section>

      <Wall/>
    </main>
    <Footer/>
    {zoom&&<div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/95 grid place-content-center justify-items-center gap-4 p-4" onClick={()=>setZoom(null)}><Img src={zoom} alt="Samvitya photo" className="max-w-full max-h-[80vh]"/><button autoFocus className="btn">Close</button></div>}
  </AerospaceEffects>;
}
