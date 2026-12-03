import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { WebStudio } from "@/components/WebStudio";

export const metadata: Metadata = pageMetadata("web");

export default function WebPage() {
  return <WebStudio />;
}
