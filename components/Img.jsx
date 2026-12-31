'use client';
import {useEffect,useRef,useState} from 'react';
export default function Img({src,alt,className=''}){
  const [bad,setBad]=useState(false), ref=useRef(null);
  useEffect(()=>{const i=ref.current;setBad(!!i&&i.complete&&!i.naturalWidth)},[src]);
  return <>
    <img ref={ref} src={src} alt={alt} loading="lazy" onError={()=>setBad(true)} className={className+(bad?' hidden':'')}/>
    {bad&&<div className={className+' grid place-items-center bg-ink text-xs font-mono text-slate-600 p-2 text-center'}>Add {src}</div>}
  </>;
}
