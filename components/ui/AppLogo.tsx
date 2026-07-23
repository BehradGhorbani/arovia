import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function AppLogo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 font-bold tracking-[-.02em]" aria-label={`${BRAND.name} home`}>
      <span className="relative grid size-9 place-items-center rounded-[12px] bg-[var(--brand)] text-white" aria-hidden="true">
        <span className="h-4 w-2.5 rotate-[-32deg] rounded-full border-2 border-white" />
        <span className="absolute h-2.5 w-4 translate-x-1.5 translate-y-1 rotate-[-32deg] rounded-full border-2 border-white" />
      </span>
      <span className="text-[1.15rem]">{BRAND.name}</span>
    </Link>
  );
}
