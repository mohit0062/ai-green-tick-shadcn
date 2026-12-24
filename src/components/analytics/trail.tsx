"use client";

import { usePathname } from "next/navigation";
import { pageTrail } from "@/lib/cms/jsonld";
import { JsonLd } from "./json-ld";

/** BreadcrumbList for the fixed inner pages. Blog and case-study posts add their own trail with the post title. */
export function PageTrail({ site }: { site: string }) {
  const path = usePathname();
  return <JsonLd data={pageTrail(site, path)} />;
}
