import Link from "next/link";
import { copy, type CopyId } from "@/content/copy";
const paths = [
  ["give","/donate"],["build","/second-life-challenge"],["teach","/get-involved?path=teach#interest"],["sell","/renew-market#apply"],["serve","/get-involved?path=serve#interest"],["share","/get-involved?path=share#interest"],
] as const;
export function ParticipationGrid(){return <div className="cards">{paths.map(([id,href],i)=><article className="card" key={id}><span className="number" aria-hidden="true">0{i+1}</span><h3 data-copy-id={`path.${id}.title` as CopyId}>{copy(`path.${id}.title` as CopyId)}</h3><p data-copy-id={`path.${id}.body` as CopyId}>{copy(`path.${id}.body` as CopyId)}</p><Link className="button secondary" href={href} data-copy-id={`path.${id}.action` as CopyId} data-action-id={`path.${id}`}>{copy(`path.${id}.action` as CopyId)}</Link></article>)}</div>}
