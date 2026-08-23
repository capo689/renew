"use client";
import { copy, type CopyId } from "@/content/copy";
import { buildIcs } from "@/lib/download-ics";

export function CalendarButton({ copyId, className = "footer-button" }: { copyId: CopyId; className?: string }) {
  const download = () => {
    const url = URL.createObjectURL(new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "renew-october-3-2026.ics"; a.click(); URL.revokeObjectURL(url);
  };
  return <button type="button" className={className} onClick={download} data-copy-id={copyId} data-action-id="event.calendar.download">{copy(copyId)}</button>;
}
