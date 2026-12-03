import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { CraftHero } from "@/components/CraftHero";
import { Work } from "@/components/Work";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata("design");

export default function DesignPage() {
  return (
    <>
      <CraftHero craft="design" />
      <Work scope="design" />
      <CtaBand />
    </>
  );
}
