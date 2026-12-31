'use client';
import {useEffect,useRef,useState} from 'react';
const LINKS=[['achievements','About & Achievements'],['video','Video & CAD'],['journey','Journey'],['team','Team'],['wall','Visitor Wall'],['contact','Contact']];
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function AerospaceEffects({children}){
  const [active,setActive]=useState(''),[sky,setSky]=useState(false),[hum,setHum]=useState(false);
  const audio=useRef(null);

  useEffect(()=>{
    const root=document.documentElement;
    try{setSky(localStorage.getItem('vidrut-theme')==='sky')}catch{}
    const scroll=()=>{
      const max=root.scrollHeight-innerHeight;
      document.getElementById('progress').style.width=(max?scrollY/max*100:0)+'%';
      let cur='';LINKS.forEach(([id])=>{if(document.getElementById(id)?.getBoundingClientRect().top<innerHeight*.4)cur=id});setActive(cur);
    };
    const move=e=>{if(e.pointerType!=='mouse')return;const s=root.style;s.setProperty('--mx',e.clientX+'px');s.setProperty('--my',e.clientY+'px');s.setProperty('--px',e.clientX/innerWidth-.5);s.setProperty('--py',e.clientY/innerHeight-.5)};
    addEventListener('scroll',scroll,{passive:true});addEventListener('pointermove',move);scroll();
    let timer,n=0;
    if(new URLSearchParams(location.search).get('mode')==='kiosk'){
      root.dataset.kiosk='';
      timer=setInterval(()=>{const s=document.querySelectorAll('main section');n=(n+1)%s.length;s[n].scrollIntoView({behavior:'smooth'})},7000);
    }
    return()=>{removeEventListener('scroll',scroll);removeEventListener('pointermove',move);clearInterval(timer);delete root.dataset.kiosk;audio.current?.close();audio.current=null};
  },[]);

  const theme=()=>{const v=!sky;setSky(v);try{localStorage.setItem('vidrut-theme',v?'sky':'night')}catch{}};
  useEffect(()=>{document.documentElement.dataset.theme=sky?'sky':'night'},[sky]);

  const toggleHum=()=>{
    if(audio.current){audio.current.close();audio.current=null;return setHum(false)}
    const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
    const c=new Ctx(),g=c.createGain();g.gain.value=.025;g.connect(c.destination);
    [110,113].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;const lp=c.createBiquadFilter();lp.frequency.value=500;o.connect(lp).connect(g);o.start()});
    audio.current=c;setHum(true);
  };
  const round='w-9 h-9 shrink-0 rounded-full border border-[color:var(--line)]';

  return <>
    <div className="splash" aria-hidden="true"><img src="/assets/vidrut-logo.png" alt="" className="w-24 rounded-full"/><b className="orb text-2xl tracking-[.4em]">VIDRUT</b><i/></div>
    <div id="progress"/><div id="glow"/>
    <header className="sticky top-0 z-40 backdrop-blur-md border-b border-[color:var(--line)]" style={{background:'color-mix(in srgb,var(--bg) 75%,transparent)'}}>
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href="#hero" className="flex items-center gap-2 orb font-bold"><img src="/assets/vidrut-logo.png" alt="" className="w-10 h-10 rounded-full"/>VIDRUT</a>
        <nav className="nav-links order-last lg:order-none w-full lg:w-auto lg:flex-1 flex lg:justify-center gap-4 overflow-x-auto whitespace-nowrap text-xs">
          {LINKS.map(([id,t])=><a key={id} href={'#'+id} className={'py-1 border-b-2 '+(active===id?'border-[color:var(--sky)]':'border-transparent')}>{t}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button className={round} onClick={theme} aria-pressed={sky} aria-label="Toggle sky theme">☾</button>
          <button className={round+(hum?' bg-[color:var(--blue)]':'')} onClick={toggleHum} aria-pressed={hum} aria-label="Toggle drone hum">♪</button>
          <a href="#contact" className="btn hidden sm:inline-block">Contact Us</a>
        </div>
      </div>
    </header>
    {children}
  </>;
}

export function Particles(){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d');let raf,w,h;
    const dots=Array.from({length:50},()=>[Math.random(),Math.random(),Math.random()*1.8+.4]);
    const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;draw(false)};
    function draw(loop=true){x.clearRect(0,0,w,h);x.fillStyle='rgba(77,163,255,.6)';dots.forEach(d=>{if(loop)d[1]=(d[1]-d[2]*.0003+1)%1;x.beginPath();x.arc(d[0]*w,d[1]*h,d[2],0,7);x.fill()});if(loop)raf=requestAnimationFrame(()=>draw())}
    addEventListener('resize',size);size();if(!still())draw();
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size)};
  },[]);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none"/>;
}
