import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { About } from "@/components/About";
import { Process } from "@/components/Process";
import { Clients } from "@/components/Clients";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <About mode="page" />
      <Process />
      <Clients />
      <CtaBand />
    </>
  );
}
