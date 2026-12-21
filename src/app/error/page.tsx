import type { Metadata } from "next";
import { NotFoundView } from "@/components/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function ErrorPage() {
  return <NotFoundView />;
}
