"use client";
import { Zap, Share2, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  return (
    // NAVIGATION BAR
    <header className="border-b border-white/10 bg-[#0a0a0f]">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-1.5">
          <span className="text-base font-semibold tracking-tight text-white">
            RepeatGuard
          </span>
          <Zap className="h-4 w-4 fill-violet-500 text-violet-500" />
        </a>

        {pathname === "/model_manager" ? (
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-full border border-violet-500/70 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:bg-violet-500/20"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-violet-400" />
            <span>Analyze</span>
          </Link>
        ) : (
          <Link
            href="/model_manager"
            className="flex items-center gap-2 rounded-full border border-violet-500/70 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:bg-violet-500/20"
          >
            <Share2 className="h-3.5 w-3.5 text-violet-400" />
            <span>Model Hub</span>
          </Link>
        )}
      </div>
    </header>
  );
}
