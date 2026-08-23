"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { copy, type CopyId } from "@/content/copy";
import { submitDemoForm } from "@/lib/demo-submit";

type Mode = "involved" | "donation" | "challenge" | "vendor" | "leader" | "prayer" | "contact";
const config: Record<Mode, { title: CopyId; submit: CopyId; confirmTitle: CopyId; confirmBody: CopyId }> = {
  involved: { title: "involved.form.title", submit: "involved.form.submit", confirmTitle: "involved.confirm.title", confirmBody: "involved.confirm.body" },
  donation: { title: "donate.form.title", submit: "donate.form.submit", confirmTitle: "donate.confirm.title", confirmBody: "donate.confirm.body" },
  challenge: { title: "challenge.form.title", submit: "challenge.form.submit", confirmTitle: "challenge.confirm.title", confirmBody: "challenge.confirm.body" },
  vendor: { title: "market.form.title", submit: "market.form.submit", confirmTitle: "market.confirm.title", confirmBody: "market.confirm.body" },
  leader: { title: "leaders.form.title", submit: "leaders.form.submit", confirmTitle: "leaders.confirm.title", confirmBody: "leaders.confirm.body" },
  prayer: { title: "form.prayer.commitment.label", submit: "form.prayer.submit", confirmTitle: "form.prayer.confirm.title", confirmBody: "form.prayer.confirm.body" },
  contact: { title: "details.contact.title", submit: "details.contact.submit", confirmTitle: "details.contact.confirm.title", confirmBody: "details.contact.confirm.body" },
};
const field = (id: CopyId, name: string, type = "text", required = true) => ({ id, name, type, required });

export function DemoForm({ mode, defaultChoice = "" }: { mode: Mode; defaultChoice?: string }) {
  const c = config[mode];
  const [values, setValues] = useState<Record<string,string>>({ choice: defaultChoice });
  const [errors, setErrors] = useState<string[]>([]);
  const [reviewing, setReviewing] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const confirmRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  useEffect(() => { if (done) confirmRef.current?.focus(); }, [done]);

  const common = [field("form.common.firstName.label","firstName"), field("form.common.lastName.label","lastName", "text", false), field("form.common.email.label","email","email"), field("form.common.phone.label","phone","tel", false)];
  const extras = mode === "donation" ? [field("form.donation.category.label","category"),field("form.donation.description.label","description"),field("form.donation.condition.label","condition"),field("form.donation.quantity.label","quantity","number"),field("form.donation.access.label","message","text",false)]
    : mode === "challenge" ? [field("form.challenge.audience.label","audience"),field("form.challenge.experience.label","experience"),field("form.challenge.project.label","project"),field("form.challenge.skills.label","skills","text",false)]
    : mode === "vendor" ? [field("form.vendor.business.label","business"),field("form.vendor.categories.label","categories"),field("form.vendor.description.label","description"),field("form.vendor.booth.label","booth","text",false)]
    : mode === "leader" ? [field("form.leader.role.label","role"),field("form.leader.experience.label","experience"),field("form.leader.why.label","why"),field("form.leader.availability.label","availability","text",false)]
    : mode === "prayer" ? [field("form.prayer.theme.label","theme"),field("form.prayer.request.label","request","text",false)]
    : [field("form.common.message.label","message")];
  const fields = mode === "prayer" ? [...common.slice(0,3), ...extras] : [...common, ...extras];

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const invalid = fields.filter((f) => f.required && !values[f.name]?.trim()).map((f) => f.name);
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) invalid.push("email");
    setErrors([...new Set(invalid)]);
    if (invalid.length) { document.getElementById(`field-${invalid[0]}`)?.focus(); return; }
    setReviewing(true); const result = await submitDemoForm(values); setReviewing(false); setDone(result.reference);
  };
  const reset = () => { if (window.confirm(`${copy("form.common.resetConfirm.title")}\n\n${copy("form.common.resetConfirm.body")}`)) { setValues({ choice: defaultChoice }); setErrors([]); setDone(null); if (preview) URL.revokeObjectURL(preview); setPreview(null); } };

  if (done) return <section className="form-confirm" role="status"><h2 ref={confirmRef} tabIndex={-1} data-copy-id={c.confirmTitle}>{copy(c.confirmTitle)}</h2><p data-copy-id={c.confirmBody}>{copy(c.confirmBody)}</p><strong aria-label="Demo reference">{done}</strong><button className="button primary" onClick={() => { setValues({ choice: defaultChoice }); setDone(null); }} data-copy-id="form.common.startAnother">{copy("form.common.startAnother")}</button></section>;
  return <form className="demo-form" onSubmit={submit} noValidate>
    <div className="demo-notice"><p data-copy-id="global.demo.notice">{copy("global.demo.notice")}</p></div>
    <h2 data-copy-id={c.title}>{copy(c.title)}</h2>
    {errors.length > 0 && <div className="error-summary" role="alert" tabIndex={-1}><strong data-copy-id="form.common.errorSummary">{copy("form.common.errorSummary")}</strong><p data-copy-id="form.error.required">{copy("form.error.required")}</p></div>}
    <div className="form-grid">
      {fields.map((f) => <label key={f.name} className={f.name === "message" || f.name === "description" || f.name === "why" ? "wide" : ""} htmlFor={`field-${f.name}`} data-copy-id={f.id}>{copy(f.id)}{f.required && <span aria-hidden="true"> *</span>}<input id={`field-${f.name}`} name={f.name} type={f.type} min={f.type === "number" ? 1 : undefined} max={f.type === "number" ? 99 : undefined} value={values[f.name] || ""} onChange={(e)=>setValues(v=>({...v,[f.name]:e.target.value}))} aria-invalid={errors.includes(f.name)} aria-describedby={errors.includes(f.name) ? `error-${f.name}` : undefined}/>{errors.includes(f.name)&&<span id={`error-${f.name}`} className="field-error" data-copy-id="form.error.required">{copy("form.error.required")}</span>}</label>)}
      {(mode === "donation" || mode === "vendor") && <label className="wide file-field" data-copy-id={mode === "vendor" ? "form.vendor.images.label" : "form.upload.label"}>{copy(mode === "vendor" ? "form.vendor.images.label" : "form.upload.label")}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e)=>{const file=e.target.files?.[0]; if(!file)return; if(preview)URL.revokeObjectURL(preview);setPreview(URL.createObjectURL(file));}}/>{preview && <span className="preview"><Image src={preview} alt="" width={90} height={70} unoptimized/><button type="button" onClick={()=>{URL.revokeObjectURL(preview);setPreview(null);}} data-copy-id="form.upload.remove">{copy("form.upload.remove")}</button></span>}<small data-copy-id="form.upload.help">{copy("form.upload.help")}</small></label>}
    </div>
    <div className="form-actions"><button className="button primary" type="submit" disabled={reviewing} data-copy-id={reviewing ? "form.common.reviewing" : c.submit}>{copy(reviewing ? "form.common.reviewing" : c.submit)}</button><button className="button quiet" type="button" onClick={reset} data-copy-id="form.common.reset">{copy("form.common.reset")}</button></div>
  </form>;
}
