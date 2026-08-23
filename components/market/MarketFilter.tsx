"use client";
import { useState } from "react";
import { copy, type CopyId } from "@/content/copy";
const categories: CopyId[]=["market.category.furniture","market.category.home","market.category.art","market.category.garden","market.category.gifts"];
export function MarketFilter(){const [active,setActive]=useState(categories[0]);return <><div className="filter-bar" role="group" aria-label={copy("market.categories.title")}>{categories.map(id=><button className={id===active?"active":""} key={id} onClick={()=>setActive(id)} data-copy-id={id}>{copy(id)}</button>)}</div><div className="card"><span className="icon-badge" aria-hidden="true">↻</span><h3 data-copy-id={active}>{copy(active)}</h3><p data-copy-id="market.vendors.empty">{copy("market.vendors.empty")}</p></div></>}
