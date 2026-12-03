import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Work } from "@/components/Work";
import { WorkTunnel } from "@/components/WorkTunnel";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata("work");

export default function WorkPage() {
  return (
    <>
      <WorkTunnel set="work" />
      <Work />
      <CtaBand />
    </>
  );
}
