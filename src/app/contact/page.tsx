import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = pageMetadata("contact");

export default function ContactPage() {
  return <Contact />;
}
