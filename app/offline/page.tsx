import Link from "next/link";
import { WifiOff } from "lucide-react";
import { AppLogo } from "@/components/ui/AppLogo";

export default function OfflinePage() { return <main className="flex min-h-screen flex-col p-6 sm:p-10"><AppLogo/><div className="m-auto max-w-lg text-center"><span className="mx-auto grid size-20 place-items-center rounded-[1.75rem] bg-[var(--brand-soft)] text-[var(--brand)]"><WifiOff size={34}/></span><h1 className="mt-7 text-4xl font-semibold tracking-[-.045em]">You’re offline for a moment.</h1><p className="mt-4 text-lg leading-8 text-[var(--muted)]">Reconnect to continue. The basic Arovia shell is saved, but this prototype does not cache personal form entries or future health data.</p><Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[var(--brand)] px-6 font-bold text-white">Try again</Link></div></main>; }
