import Link from "next/link";
import { site } from "@/content/site";
import { ClosingBand } from "@/components/shared/ClosingBand";

export function CtaBanner() {
  return (
    <ClosingBand
      title="Ready to run on AI infrastructure?"
      body="Book a 30-minute call. We'll map your workflows, show you which manual work disappears first, and tell you honestly whether we're the right fit. No slides, no sales theatre."
      href="/contact"
      cta={site.cta.primary}
      figure={{ value: "31.5", label: "hours lost every week you wait" }}
    >
      <Link href="/booklet" className="inline-flex min-h-11 items-center text-callout underline underline-offset-4">
        Read the infrastructure booklet
      </Link>
    </ClosingBand>
  );
}
