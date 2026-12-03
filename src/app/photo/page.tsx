import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { CraftHero } from "@/components/CraftHero";
import { Work } from "@/components/Work";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata("photo");

export default function PhotoPage() {
  return (
    <>
      <CraftHero craft="photo" />
      <Work scope="photos" />
      <CtaBand />
    </>
  );
}
