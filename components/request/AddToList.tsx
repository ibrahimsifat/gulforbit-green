"use client";
import { IconCheck, IconPlus } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { useRequestList } from "./RequestList";

const T = { ar: { add: "أضف للطلب", added: "في القائمة" }, en: { add: "Add to request", added: "In your list" } };

export function AddToList({ id, name, locale, className = "" }: { id: string; name: string; locale: Locale; className?: string }) {
  const { add, has, setOpen } = useRequestList();
  const inList = has(id);
  return (
    <button
      type="button"
      onClick={() => (inList ? setOpen(true) : add(id, name))}
      aria-pressed={inList}
      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-tag px-3 text-sm font-semibold transition-colors ${inList ? "bg-sap-500 text-white" : "bg-shoot-100 text-forest-800 hover:bg-shoot-200"} ${className}`}
    >
      {inList ? <IconCheck className="h-4 w-4" /> : <IconPlus className="h-4 w-4" />}
      {inList ? T[locale].added : T[locale].add}
    </button>
  );
}
