'use client';
import Script from 'next/script';
import {useEffect,useRef,useState} from 'react';
import {CAD_MODEL} from '../data/team';

export default function CadViewer(){
  const box=useRef(null), viewer=useRef(null);
  const [status,setStatus]=useState('checking'), [rotate,setRotate]=useState(true), [canFull,setCanFull]=useState(false);

  useEffect(()=>{
    setCanFull(!!document.fullscreenEnabled);
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)setRotate(false);
    fetch(CAD_MODEL,{method:'HEAD'}).then(r=>setStatus(r.ok?'ready':'missing')).catch(()=>setStatus('failed'));
  },[]);

  useEffect(()=>{
    const el=viewer.current;if(!el)return;
    const fail=()=>setStatus('failed');
    el.addEventListener('error',fail);return()=>el.removeEventListener('error',fail);
  },[status]);

  const reset=()=>{
    const el=viewer.current;if(!el)return;
    el.cameraOrbit='0deg 75deg 105%';el.cameraTarget='auto auto auto';el.fieldOfView='auto';
    el.resetTurntableRotation?.();el.jumpCameraToGoal?.();
  };
  const full=()=>document.fullscreenElement?document.exitFullscreen():box.current.requestFullscreen();

  return <div ref={box} className="card p-3 flex flex-col">
    <Script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js" onError={()=>setStatus('failed')}/>
    <div className="relative flex-1 min-h-[60vh] rounded-lg border border-[color:var(--line)] bg-ink overflow-hidden"
      style={{backgroundImage:'linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)',backgroundSize:'32px 32px'}}>
      {['top-2 left-2 border-t-2 border-l-2','top-2 right-2 border-t-2 border-r-2','bottom-2 left-2 border-b-2 border-l-2','bottom-2 right-2 border-b-2 border-r-2'].map(c=><span key={c} className={'absolute w-6 h-6 border-[color:var(--sky)] pointer-events-none z-10 '+c}/>)}
      {status==='ready'
        ? <model-viewer ref={viewer} src={CAD_MODEL} alt="3D CAD model of the Vidrut drone" camera-controls="" touch-action="pan-y"
            camera-orbit="0deg 75deg 105%" shadow-intensity="1" auto-rotate-delay="0" {...(rotate?{'auto-rotate':''}:{})}
            style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
        : <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <p className="card p-4 max-w-sm">{status==='checking'?'Loading model…':status==='missing'?<>3D model coming soon. Add your file at <code className="font-mono text-cyan break-all">public/models/vidrut-drone.glb</code></>:'The 3D viewer could not load. Check your connection and the .glb file.'}</p>
          </div>}
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[color:var(--card)] border border-[color:var(--line)] px-3 py-1 text-xs font-mono pointer-events-none">Drag to Orbit • Scroll/Pinch to Zoom</p>
    </div>
    <div className="flex flex-wrap gap-2 mt-3">
      <button className="btn" disabled={status!=='ready'} aria-pressed={rotate} onClick={()=>setRotate(!rotate)}>Auto-rotate: {rotate?'On':'Off'}</button>
      <button className="btn btn-out" disabled={status!=='ready'} onClick={reset}>Reset View</button>
      {canFull&&<button className="btn" onClick={full}>Fullscreen</button>}
    </div>
  </div>;
}
