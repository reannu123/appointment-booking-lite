import Link from "next/link";
import { ArrowDown, Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-[76vh] items-end overflow-hidden bg-zinc-950 px-4 pb-14 pt-28 text-white sm:px-6 lg:px-8"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(15,23,23,0.88) 0%, rgba(15,23,23,0.62) 45%, rgba(15,23,23,0.18) 100%), url('/luma-salon-studio.png')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-teal-100">
            {siteConfig.location} booking demo
          </p>
          <h1 className="mt-4 text-5xl font-bold tracking-normal sm:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-100">
            Request a salon or wellness appointment and let the front desk
            confirm the slot before you arrive.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#booking"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-teal-50"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              Request a slot
            </Link>
            <Link
              href="/admin"
              className="inline-flex h-12 items-center rounded-md bg-zinc-950/50 px-5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-zinc-950/70"
            >
              Booking desk
            </Link>
          </div>
          <dl className="mt-8 grid gap-3 text-sm text-zinc-100 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-teal-100" aria-hidden="true" />
              <span>{siteConfig.hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-teal-100" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
