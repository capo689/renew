"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { copy, type CopyId } from "@/content/copy";
import { submitDemoForm } from "@/lib/demo-submit";

type Mode = "involved" | "donation" | "challenge" | "vendor" | "leader" | "prayer" | "contact" | "volunteer" | "business";
type FieldDef = { id: CopyId; name: string; type?: string; required?: boolean; wide?: boolean; options?: CopyId[]; textarea?: boolean; help?: CopyId; show?: (values: Record<string,string>) => boolean };
const config: Record<Mode, { title: CopyId; submit: CopyId; confirmTitle: CopyId; confirmBody: CopyId }> = {
  involved: { title: "involved.form.title", submit: "involved.form.submit", confirmTitle: "involved.confirm.title", confirmBody: "involved.confirm.body" },
  donation: { title: "donate.form.title", submit: "donate.form.submit", confirmTitle: "donate.confirm.title", confirmBody: "donate.confirm.body" },
  challenge: { title: "challenge.form.title", submit: "challenge.form.submit", confirmTitle: "challenge.confirm.title", confirmBody: "challenge.confirm.body" },
  vendor: { title: "market.form.title", submit: "market.form.submit", confirmTitle: "market.confirm.title", confirmBody: "market.confirm.body" },
  leader: { title: "leaders.form.title", submit: "leaders.form.submit", confirmTitle: "leaders.confirm.title", confirmBody: "leaders.confirm.body" },
  prayer: { title: "form.prayer.commitment.label", submit: "form.prayer.submit", confirmTitle: "form.prayer.confirm.title", confirmBody: "form.prayer.confirm.body" },
  contact: { title: "details.contact.title", submit: "details.contact.submit", confirmTitle: "details.contact.confirm.title", confirmBody: "details.contact.confirm.body" },
  volunteer: { title: "volunteer.form.title", submit: "volunteer.form.submit", confirmTitle: "volunteer.confirm.title", confirmBody: "volunteer.confirm.body" },
  business: { title: "business.form.title", submit: "business.form.submit", confirmTitle: "business.confirm.title", confirmBody: "business.confirm.body" },
};
const pathOptions: CopyId[] = ["path.give.title","path.build.title","path.teach.title","path.sell.title","path.serve.title","path.share.title","leader.card.cta","form.prayer.commitment.label"];
const roleOptions: CopyId[] = ["leader.operations.title","leader.furniture.title","leader.people.title","leader.partnerships.title","leader.experience.title","leader.marketing.title"];
const categoryOptions: CopyId[] = ["market.category.furniture","market.category.home","market.category.art","market.category.garden","market.category.gifts"];

const common: FieldDef[] = [
  {id:"form.common.firstName.label",name:"firstName",required:true}, {id:"form.common.lastName.label",name:"lastName"},
  {id:"form.common.email.label",name:"email",type:"email",required:true}, {id:"form.common.phone.label",name:"phone",type:"tel"},
  {id:"form.common.contact.label",name:"contact",options:["form.common.contact.email","form.common.contact.phone"],required:true},
];

function fieldsFor(mode: Mode): FieldDef[] {
  if (mode === "involved") return [...common,{id:"involved.paths.title",name:"choice",options:pathOptions,required:true,wide:true},{id:"form.common.message.label",name:"message",textarea:true,wide:true}];
  if (mode === "donation") return [...common,
    {id:"form.donation.category.label",name:"category",options:["donation.need.tables","donation.need.dressers","donation.need.beds","donation.need.couches","donation.need.tools"],required:true},
    {id:"form.donation.description.label",name:"description",textarea:true,required:true,wide:true},{id:"form.donation.condition.label",name:"condition",required:true},
    {id:"form.donation.quantity.label",name:"quantity",type:"number",required:true},{id:"form.donation.logistics.label",name:"logistics",options:["form.donation.pickup","form.donation.dropoff","form.donation.unsure"],required:true},
    {id:"form.donation.address.label",name:"address",wide:true,show:(v)=>v.logistics==="form.donation.pickup"},{id:"form.donation.access.label",name:"access",wide:true,help:"form.donation.access.help"},
  ];
  if (mode === "challenge") return [...common,
    {id:"form.challenge.division.label",name:"division",options:["challenge.division.furniture.title","challenge.division.scratch.title"],required:true},
    {id:"form.challenge.audience.label",name:"audience",options:["challenge.audience.builder","challenge.audience.team"],required:true},
    {id:"form.challenge.experience.label",name:"experience",required:true},{id:"form.challenge.project.label",name:"project",textarea:true,wide:true,required:true},
    {id:"form.challenge.materials.label",name:"materials",wide:true,required:true},{id:"form.challenge.dimensions.label",name:"dimensions",required:true},
    {id:"form.challenge.delivery.label",name:"delivery",options:["form.challenge.delivery.yes","form.challenge.delivery.help"],required:true},
    {id:"form.challenge.teamName.label",name:"teamName",show:(v)=>v.audience==="challenge.audience.team"},{id:"form.challenge.teamSize.label",name:"teamSize",type:"number",show:(v)=>v.audience==="challenge.audience.team"},
    {id:"form.challenge.accessibility.label",name:"accessibility",textarea:true,wide:true},
  ];
  if (mode === "vendor") return [...common,
    {id:"form.vendor.business.label",name:"business",required:true},{id:"form.vendor.contact.label",name:"vendorContact",required:true},
    {id:"form.vendor.website.label",name:"website",type:"url"},{id:"form.vendor.categories.label",name:"categories",options:categoryOptions,required:true},
    {id:"form.vendor.description.label",name:"description",textarea:true,wide:true,required:true},{id:"form.vendor.booth.label",name:"booth",wide:true},
    {id:"form.vendor.power.label",name:"power"},{id:"form.vendor.fee.label",name:"feeType",options:["form.fee.sell","form.fee.sellSponsor"],required:true,wide:true},
  ];
  if (mode === "leader") return [...common,{id:"form.leader.role.label",name:"role",options:roleOptions,required:true},{id:"form.leader.experience.label",name:"experience",textarea:true,wide:true,required:true},{id:"form.leader.why.label",name:"why",textarea:true,wide:true,required:true},{id:"form.leader.availability.label",name:"availability",wide:true}];
  if (mode === "prayer") return [common[0],common[2],{id:"form.prayer.theme.label",name:"theme",required:true},{id:"form.prayer.request.label",name:"request",textarea:true,wide:true}];
  if (mode === "volunteer") return [...common,
    {id:"form.volunteer.timing.label",name:"timing",options:["form.volunteer.timing.before","form.volunteer.timing.day","form.volunteer.timing.both"],required:true},
    {id:"form.volunteer.interest.label",name:"interest",options:["volunteer.team.setup.title","volunteer.team.hospitality.title","volunteer.team.donation.title","volunteer.team.activities.title","volunteer.team.prayer.title","volunteer.team.cleanup.title"],required:true},
    {id:"form.volunteer.experience.label",name:"experience",textarea:true,wide:true},{id:"form.volunteer.availability.label",name:"availability",wide:true},{id:"form.volunteer.accessibility.label",name:"accessibility",textarea:true,wide:true},
  ];
  if (mode === "business") return [...common,
    {id:"form.business.organization.label",name:"organization",required:true},{id:"form.business.website.label",name:"website",type:"url"},
    {id:"form.business.fee.label",name:"feeType",options:["form.fee.contribute","form.fee.sell"],required:true,wide:true},
    {id:"form.business.sponsor.label",name:"sponsorInterest",options:["form.business.sponsor.no","form.business.sponsor.yes"],required:true,wide:true},
    {id:"form.business.path.label",name:"participation",options:["business.action.showcase.title","business.action.demonstrate.title","business.action.teach.title","business.action.hands.title","business.action.mentor.title","business.action.careers.title"],required:true},
    {id:"form.business.offer.label",name:"offer",textarea:true,wide:true,required:true},{id:"form.business.audience.label",name:"audience",wide:true},{id:"form.business.needs.label",name:"needs",textarea:true,wide:true},
  ];
  return [...common,{id:"form.common.message.label",name:"message",textarea:true,wide:true,required:true}];
}

const consentByMode: Partial<Record<Mode, CopyId>> = { donation:"form.donation.consent", challenge:"form.challenge.consent", vendor:"form.vendor.consent", leader:"form.leader.consent", volunteer:"form.volunteer.consent", business:"form.business.consent" };

export function DemoForm({ mode, defaultChoice = "" }: { mode: Mode; defaultChoice?: string }) {
  const c = config[mode];
  const allFields = useMemo(() => fieldsFor(mode), [mode]);
  const [values, setValues] = useState<Record<string,string>>({ choice: defaultChoice });
  const [errors, setErrors] = useState<string[]>([]);
  const [step, setStep] = useState<"edit"|"review"|"done">("edit");
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [reference, setReference] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<CopyId | null>(null);
  const [showReset, setShowReset] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const visibleFields = allFields.filter((f) => !f.show || f.show(values));

  useEffect(() => {
    if (mode === "involved" && !defaultChoice) {
      const path = new URLSearchParams(window.location.search).get("path");
      const matching = pathOptions.find((id) => id.includes(`.${path}.`));
      if (matching) setValues((v) => ({...v,choice:matching}));
    }
  }, [mode, defaultChoice]);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  useEffect(() => { if (step !== "edit") headingRef.current?.focus(); }, [step]);

  const update = (name:string,value:string) => { setValues((v)=>({...v,[name]:value})); if(errors.includes(name)) setErrors((e)=>e.filter((x)=>x!==name)); };
  const validate = () => {
    const invalid = visibleFields.filter((f)=>f.required&&!values[f.name]?.trim()).map((f)=>f.name);
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) invalid.push("email");
    if (values.phone && values.phone.replace(/\D/g,"").length < 10) invalid.push("phone");
    if (consentByMode[mode] && values.consent !== "yes") invalid.push("consent");
    setErrors([...new Set(invalid)]);
    return invalid;
  };
  const beginReview = (event: React.FormEvent) => { event.preventDefault(); const invalid=validate(); if(invalid.length){document.getElementById(`field-${invalid[0]}`)?.focus();return;} setStep("review"); };
  const finish = async () => {
    setBusy(true);
    setSubmitError(false);
    const submittedValues = Object.fromEntries(Object.entries(values).map(([name, value]) => {
      const field = allFields.find((candidate) => candidate.name === name);
      return [name, field?.options?.includes(value as CopyId) ? copy(value as CopyId) : value];
    }));
    try {
      const result = await submitDemoForm(mode, submittedValues);
      setReference(result.reference);
      setStep("done");
    } catch {
      setSubmitError(true);
    } finally {
      setBusy(false);
    }
  };
  const clear = () => { setValues({choice:defaultChoice}); setErrors([]); setSubmitError(false); setStep("edit"); setReference(""); setShowReset(false); setFileError(null); if(preview)URL.revokeObjectURL(preview); setPreview(null); };
  const pickFile = (file?: File) => { if(!file)return; if(!["image/jpeg","image/png","image/webp"].includes(file.type)){setFileError("form.error.fileType");return;} if(file.size>10*1024*1024){setFileError("form.error.fileSize");return;} setFileError(null); if(preview)URL.revokeObjectURL(preview); setPreview(URL.createObjectURL(file)); };

  if (step === "done") return <section className="form-confirm" role="status"><h2 ref={headingRef} tabIndex={-1} data-copy-id={c.confirmTitle}>{copy(c.confirmTitle)}</h2><p data-copy-id={c.confirmBody}>{copy(c.confirmBody)}</p><strong>{reference}</strong><button className="button inverse" onClick={clear} data-copy-id="form.common.startAnother">{copy("form.common.startAnother")}</button></section>;
  if (step === "review") return <section className="form-review"><h2 ref={headingRef} tabIndex={-1} data-copy-id={c.submit}>{copy(c.submit)}</h2><dl>{visibleFields.filter((f)=>values[f.name]).map((f)=><div key={f.name}><dt data-copy-id={f.id}>{copy(f.id)}</dt><dd data-copy-id={f.options?.includes(values[f.name] as CopyId)?values[f.name]:undefined}>{f.options?.includes(values[f.name] as CopyId)?copy(values[f.name] as CopyId):values[f.name]}</dd></div>)}</dl>{preview&&<Image src={preview} alt="" width={180} height={130} unoptimized/>}{submitError&&<p className="field-error" role="alert" data-copy-id="form.error.submit">{copy("form.error.submit")}</p>}<div className="form-actions"><button className="button secondary" type="button" onClick={()=>setStep("edit")} data-copy-id="form.common.back">{copy("form.common.back")}</button><button className="button primary" type="button" onClick={finish} disabled={busy} data-copy-id={busy?"form.common.sending":"form.common.send"}>{copy(busy?"form.common.sending":"form.common.send")}</button></div></section>;

  return <form className="demo-form" onSubmit={beginReview} noValidate>
    <h2 data-copy-id={c.title}>{copy(c.title)}</h2>
    <p className="form-key"><span data-copy-id="form.common.required">{copy("form.common.required")}</span> · <span data-copy-id="form.common.optional">{copy("form.common.optional")}</span></p>
    {errors.length>0&&<div className="error-summary" role="alert"><strong data-copy-id="form.common.errorSummary">{copy("form.common.errorSummary")}</strong><p data-copy-id={errors.includes("email")?"form.error.email":errors.includes("phone")?"form.error.phone":"form.error.required"}>{copy(errors.includes("email")?"form.error.email":errors.includes("phone")?"form.error.phone":"form.error.required")}</p></div>}
    <div className="form-grid">{visibleFields.map((f)=><label key={f.name} className={f.wide?"wide":""} htmlFor={`field-${f.name}`} data-copy-id={f.id}>{copy(f.id)} {f.required&&<span aria-hidden="true">*</span>}
      {f.options
        ? <select id={`field-${f.name}`} value={values[f.name]||""} onChange={(e)=>update(f.name,e.target.value)} aria-invalid={errors.includes(f.name)}><option value="" />{f.options.map((id)=><option key={id} value={id} data-copy-id={id}>{copy(id)}</option>)}</select>
        : f.textarea
          ? <textarea id={`field-${f.name}`} rows={4} value={values[f.name]||""} onChange={(e)=>update(f.name,e.target.value)} aria-invalid={errors.includes(f.name)}/>
          : <input id={`field-${f.name}`} type={f.type||"text"} min={f.type==="number"?1:undefined} max={f.type==="number"?99:undefined} value={values[f.name]||""} onChange={(e)=>update(f.name,e.target.value)} aria-invalid={errors.includes(f.name)}/>}
      {f.help&&<small data-copy-id={f.help}>{copy(f.help)}</small>}{errors.includes(f.name)&&<small className="field-error" data-copy-id={f.name==="email"?"form.error.email":f.name==="phone"?"form.error.phone":"form.error.required"}>{copy(f.name==="email"?"form.error.email":f.name==="phone"?"form.error.phone":"form.error.required")}</small>}
    </label>)}
    <label className="form-honeypot" aria-hidden="true">Leave this field empty<input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={values.botcheck||""} onChange={(e)=>update("botcheck",e.target.value)}/></label>
    {(mode==="donation"||mode==="vendor")&&<label className="wide file-field" data-copy-id={mode==="vendor"?"form.vendor.images.label":"form.upload.label"}>{copy(mode==="vendor"?"form.vendor.images.label":"form.upload.label")}<span className="file-button" data-copy-id="form.upload.choose">{copy("form.upload.choose")}</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e)=>pickFile(e.target.files?.[0])}/><small data-copy-id="form.upload.help">{copy("form.upload.help")}</small>{fileError&&<small className="field-error" data-copy-id={fileError}>{copy(fileError)}</small>}{preview&&<span className="preview"><Image src={preview} alt="" width={90} height={70} unoptimized/><button type="button" onClick={()=>{URL.revokeObjectURL(preview);setPreview(null);}} data-copy-id="form.upload.remove">{copy("form.upload.remove")}</button></span>}</label>}
    {consentByMode[mode]&&<label className="wide consent-field"><input id="field-consent" type="checkbox" checked={values.consent==="yes"} onChange={(e)=>update("consent",e.target.checked?"yes":"")}/><span data-copy-id={consentByMode[mode]}>{copy(consentByMode[mode]!)}</span>{errors.includes("consent")&&<small className="field-error" data-copy-id="form.error.required">{copy("form.error.required")}</small>}</label>}
    </div>
    <div className="form-actions"><button className="button primary" type="submit" data-copy-id={c.submit}>{copy(c.submit)}</button><button className="button quiet" type="button" onClick={()=>setShowReset(true)} data-copy-id="form.common.reset">{copy("form.common.reset")}</button></div>
    {showReset&&<div className="reset-confirm" role="alertdialog" aria-modal="true"><h3 data-copy-id="form.common.resetConfirm.title">{copy("form.common.resetConfirm.title")}</h3><p data-copy-id="form.common.resetConfirm.body">{copy("form.common.resetConfirm.body")}</p><div className="form-actions"><button type="button" className="button primary" onClick={clear} data-copy-id="form.common.resetConfirm.yes">{copy("form.common.resetConfirm.yes")}</button><button type="button" className="button secondary" onClick={()=>setShowReset(false)} data-copy-id="form.common.resetConfirm.no">{copy("form.common.resetConfirm.no")}</button></div></div>}
  </form>;
}
