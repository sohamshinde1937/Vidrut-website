'use client';
import {useEffect,useRef,useState} from 'react';
import {DRONE_VIDEO as V} from '../data/team';

const youtubeId=url=>url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/)?.[1];

export default function DroneVideo(){
  const ref=useRef(null);
  const [failed,setFailed]=useState(false);
  const id=V.youtubeUrl&&youtubeId(V.youtubeUrl);

  // The error can fire before React attaches onError, so check once on mount too.
  useEffect(()=>{const v=ref.current;if(v&&(v.error||v.networkState===3))setFailed(true)},[]);

  return <div className="card p-3">
    <div className="flex items-center gap-3 px-1 pb-3">
      <span className="w-2 h-10 rounded bg-[color:var(--blue)]"/>
      <div><h2 className="!mb-0">{V.title}</h2><p className="font-mono text-sm text-cyan">{V.subtitle}</p></div>
    </div>
    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-[color:var(--line)]">
      {V.youtubeUrl
        ? id
          ? <iframe className="absolute inset-0 w-full h-full" src={'https://www.youtube-nocookie.com/embed/'+id} title={V.title} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
          : <p className="absolute inset-0 grid place-items-center p-4 text-center text-slate-200">Check the YouTube link in data/team.js</p>
        : failed
          ? <div className="absolute inset-0 grid place-items-center p-4 text-center text-slate-200"><p>Video coming soon.<br/>Add <code className="font-mono text-sky-300 break-all">public/videos/drone-showcase.mp4</code></p></div>
          : <video ref={ref} className="absolute inset-0 w-full h-full object-contain" src={V.videoSrc} poster={V.poster} controls playsInline preload="metadata" onError={()=>setFailed(true)}/>}
    </div>
  </div>;
}
