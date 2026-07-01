import Link from "next/link";
import { siteConfig } from "@/shared/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
        <p>
          {siteConfig.name} · {siteConfig.location} · Demo appointment workflow
        </p>
        <div className="flex gap-4">
          <Link className="font-semibold text-teal-800" href="/admin">
            Admin
          </Link>
          <a className="font-semibold text-teal-800" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
