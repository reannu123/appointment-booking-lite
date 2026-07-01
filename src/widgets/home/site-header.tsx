import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-white"
        >
          <span className="grid h-9 w-9 place-items-center rounded-md bg-white/15 ring-1 ring-white/30 backdrop-blur">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
          </span>
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="#booking"
            className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-teal-50"
          >
            Book
          </Link>
          <Link
            href="/admin"
            className="rounded-md bg-zinc-950/55 px-3 py-2 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-zinc-950/75"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
