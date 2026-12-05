/**
 * "Counts as" field for the transaction detail sheet. Replaces the per-row
 * type chip: how a transaction is treated (spending, bill, refund, income,
 * card payment, savings, transfer) is an attribute of the transaction, so it
 * lives with the other details instead of on every list row.
 */
import { useState } from "react";
import { Check, ChevronDown, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { TXN_TYPES, txnTypeOption, type TxnClass } from "@/lib/spending-insights";

export function TxnTypeField({ type, edited, onChange }: {
  type: TxnClass; edited: boolean; onChange: (type: TxnClass) => void;
}) {
  const [open, setOpen] = useState(false);
  const cur = txnTypeOption(type);
  return (
    <div className="min-w-0">
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open}
        className="ml-auto flex max-w-full items-center justify-end gap-1.5 text-right text-[13px] font-medium text-foreground">
        <span className="truncate">{cur.label}</span>
        {edited && <Pencil className="h-3 w-3 shrink-0 text-[hsl(var(--primary))]" aria-label="Edited by you" />}
        <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 opacity-60 transition-transform", open && "rotate-180")} />
      </button>
      <div className="mt-0.5 text-right text-[11px] text-muted-foreground">{cur.hint}</div>
      {open && (
        <div role="radiogroup" aria-label="Counts as" className="mt-2 rounded-lg border border-border/60 p-1 text-left">
          {TXN_TYPES.map(o => (
            <button key={o.key} type="button" role="radio" aria-checked={o.key === cur.key}
              onClick={() => { if (o.key !== cur.key) onChange(o.key); setOpen(false); }}
              className="flex min-h-9 w-full items-start gap-2 rounded-md px-2 py-1.5 hover:bg-muted/50">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center">
                {o.key === cur.key && <Check className="h-3.5 w-3.5 text-[hsl(var(--primary))]" />}
              </span>
              <span className="min-w-0">
                <span className="block text-[12.5px] font-medium text-foreground">{o.label}</span>
                <span className="block text-[11px] text-muted-foreground">{o.hint}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
