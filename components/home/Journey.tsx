"use client";
import { useState } from "react";
import { copy, type CopyId } from "@/content/copy";
const stages = ["reclaim","restore","renew","reimagine","repurpose"] as const;

export function Journey() {
  const [active,setActive]=useState(0); const stage=stages[active];
  const onKey=(e:React.KeyboardEvent)=>{if(e.key==="ArrowRight")setActive((active+1)%stages.length);if(e.key==="ArrowLeft")setActive((active+stages.length-1)%stages.length);if(e.key==="Home")setActive(0);if(e.key==="End")setActive(stages.length-1)};
  return <div><div className="journey-desktop"><div className="journey-tabs" role="tablist" aria-label={copy("home.journey.eyebrow")} onKeyDown={onKey}>{stages.map((s,i)=><button key={s} role="tab" aria-selected={i===active} aria-controls="journey-panel" tabIndex={i===active?0:-1} onClick={()=>setActive(i)} data-copy-id={`journey.${s}.title` as CopyId}>{copy(`journey.${s}.title` as CopyId)}</button>)}</div><div id="journey-panel" className="journey-panel" role="tabpanel" aria-live="polite"><h3 data-copy-id={`journey.${stage}.short` as CopyId}>{copy(`journey.${stage}.short` as CopyId)}</h3><p data-copy-id={`journey.${stage}.body` as CopyId}>{copy(`journey.${stage}.body` as CopyId)}</p></div></div><div className="journey-mobile">{stages.map((s)=><details key={s}><summary><span data-copy-id={`journey.${s}.title` as CopyId}>{copy(`journey.${s}.title` as CopyId)}</span><small data-copy-id={`journey.${s}.short` as CopyId}>{copy(`journey.${s}.short` as CopyId)}</small></summary><p data-copy-id={`journey.${s}.body` as CopyId}>{copy(`journey.${s}.body` as CopyId)}</p></details>)}</div></div>;
}
