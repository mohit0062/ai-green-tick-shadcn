"use client";

import { useRef } from "react";
import { ArrowDownIcon, ArrowUpIcon, BoldIcon, Heading2Icon, Heading3Icon, ImageIcon, ItalicIcon, LinkIcon, ListIcon, ListOrderedIcon, PilcrowIcon, QuoteIcon, Trash2Icon } from "lucide-react";
import { ImageField } from "./image-field";
import type { Block } from "@/lib/server/posts-schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const LABEL: Record<Block["type"], string> = { h2: "Heading", h3: "Small heading", p: "Paragraph", quote: "Quote", ul: "Bullet list", ol: "Numbered list", image: "Picture" };

const ADD: { type: Block["type"]; label: string; icon: typeof PilcrowIcon }[] = [
  { type: "p", label: "Paragraph", icon: PilcrowIcon },
  { type: "h2", label: "Heading", icon: Heading2Icon },
  { type: "h3", label: "Small heading", icon: Heading3Icon },
  { type: "ul", label: "Bullet list", icon: ListIcon },
  { type: "ol", label: "Numbered list", icon: ListOrderedIcon },
  { type: "image", label: "Picture", icon: ImageIcon },
  { type: "quote", label: "Quote", icon: QuoteIcon },
];

export const newBlock = (type: Block["type"]): Block =>
  type === "ul" || type === "ol" ? { type, items: [""] } : type === "image" ? { type, src: "", alt: "", caption: "" } : { type, text: "" };

/** Removes empty blocks and empty list lines before saving. */
export function cleanBody(body: Block[]): Block[] {
  const out: Block[] = [];
  for (const b of body) {
    if (b.type === "ul" || b.type === "ol") {
      const items = b.items.map((s) => s.trim()).filter(Boolean);
      if (items.length) out.push({ type: b.type, items });
    } else if (b.type === "image") {
      if (b.src.trim()) out.push({ ...b, src: b.src.trim(), alt: b.alt.trim(), caption: b.caption.trim() });
    } else if (b.text.trim()) out.push({ type: b.type, text: b.text.trim() });
  }
  return out;
}

function move<T>(a: T[], from: number, to: number) {
  const b = [...a];
  const [x] = b.splice(from, 1);
  b.splice(to, 0, x);
  return b;
}

/** A text box with Bold, Italic and Link buttons. They wrap the selected words in the marks the site understands. */
function MarkedText({ id, value, onChange, rows }: { id: string; value: string; onChange: (v: string) => void; rows: number }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const wrap = (open: string, close: string, ask?: () => string | null) => {
    const el = ref.current;
    if (!el) return;
    const a = el.selectionStart;
    const b = el.selectionEnd;
    const picked = value.slice(a, b) || "text";
    let tail = close;
    if (ask) {
      const url = ask();
      if (!url) return;
      tail = `](${url.trim()})`;
    }
    onChange(value.slice(0, a) + open + picked + tail + value.slice(b));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(a + open.length, a + open.length + picked.length);
    });
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <Button type="button" variant="outline" size="sm" aria-label="Bold" onClick={() => wrap("**", "**")}>
          <BoldIcon />
        </Button>
        <Button type="button" variant="outline" size="sm" aria-label="Italic" onClick={() => wrap("*", "*")}>
          <ItalicIcon />
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => wrap("[", "", () => window.prompt("Where should the link go? Paste the address (for example https://... or /pricing)."))}>
          <LinkIcon data-icon="inline-start" />
          Link
        </Button>
        <span className="text-xs text-muted-foreground">Select words first, then press a button.</span>
      </div>
      <Textarea id={id} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function PostBodyEditor({ value, onChange }: { value: Block[]; onChange: (b: Block[]) => void }) {
  const set = (i: number, b: Block) => onChange(value.map((x, j) => (j === i ? b : x)));
  return (
    <div className="flex flex-col gap-3">
      {value.length === 0 && <p className="m-0 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">Nothing written yet. Add a paragraph, a heading or a picture with the buttons below.</p>}
      {value.map((b, i) => (
        <Card size="sm" key={i} className="bg-muted/40 ring-1">
          <CardHeader className="grid-cols-[1fr_auto] items-center">
            <CardTitle>{LABEL[b.type]}</CardTitle>
            <div className="flex items-center gap-1">
              <Button type="button" variant="outline" size="icon-sm" aria-label={`Move block ${i + 1} up`} disabled={i === 0} onClick={() => onChange(move(value, i, i - 1))}>
                <ArrowUpIcon />
              </Button>
              <Button type="button" variant="outline" size="icon-sm" aria-label={`Move block ${i + 1} down`} disabled={i === value.length - 1} onClick={() => onChange(move(value, i, i + 1))}>
                <ArrowDownIcon />
              </Button>
              <Button type="button" variant="destructive" size="icon-sm" aria-label={`Remove block ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}>
                <Trash2Icon />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {b.type === "p" || b.type === "quote" ? (
              <MarkedText id={`blk-${i}`} rows={b.type === "p" ? 5 : 3} value={b.text} onChange={(t) => set(i, { type: b.type, text: t })} />
            ) : b.type === "h2" || b.type === "h3" ? (
              <Input id={`blk-${i}`} aria-label={LABEL[b.type]} className="h-9" maxLength={200} value={b.text} onChange={(e) => set(i, { type: b.type, text: e.target.value })} />
            ) : b.type === "ul" || b.type === "ol" ? (
              <Field>
                <FieldLabel htmlFor={`blk-${i}`}>One item on each line</FieldLabel>
                <Textarea id={`blk-${i}`} rows={5} value={b.items.join("\n")} onChange={(e) => set(i, { type: b.type, items: e.target.value.split("\n") })} />
              </Field>
            ) : (
              <div className="flex flex-col gap-3">
                <ImageField id={`blk-${i}`} label="Picture" value={b.src} onChange={(s) => set(i, { ...b, src: s })} />
                <Field>
                  <FieldLabel htmlFor={`blk-${i}-alt`}>Describe the picture (for people who cannot see it)</FieldLabel>
                  <Input id={`blk-${i}-alt`} className="h-9" maxLength={200} value={b.alt} onChange={(e) => set(i, { ...b, alt: e.target.value })} />
                </Field>
                <Field>
                  <FieldLabel htmlFor={`blk-${i}-cap`}>Words under the picture (optional)</FieldLabel>
                  <Input id={`blk-${i}-cap`} className="h-9" maxLength={200} value={b.caption} onChange={(e) => set(i, { ...b, caption: e.target.value })} />
                </Field>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Add to the text">
        {ADD.map((a) => (
          <Button key={a.type} type="button" variant="outline" disabled={value.length >= 300} onClick={() => onChange([...value, newBlock(a.type)])}>
            <a.icon data-icon="inline-start" />
            {a.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
