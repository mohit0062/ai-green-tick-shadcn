import * as React from "react";
import { ldString, type Json } from "@/lib/cms/jsonld";

/** Renders one JSON-LD block. Works in server and client components. */
export function JsonLd({ data }: { data: Json | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(data) }} />;
}

/** Plain text of a React node (for FAQ answers that hold links or bold words). */
export function nodeText(n: React.ReactNode): string {
  if (n === null || n === undefined || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(nodeText).join("");
  if (React.isValidElement(n)) return nodeText((n.props as { children?: React.ReactNode }).children);
  return "";
}
