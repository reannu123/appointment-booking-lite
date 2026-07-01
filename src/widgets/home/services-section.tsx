import { Scissors, Sparkles, Waves } from "lucide-react";
import { services } from "@/shared/config/site";

const icons = [Scissors, Sparkles, Waves, Sparkles, Waves];

export function ServicesSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-normal text-zinc-950">
            Services ready for request
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-600">
            V1 keeps the menu compact so the booking and admin flow stay easy
            to inspect.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <article
                key={service.id}
                className="rounded-lg border border-zinc-200 bg-zinc-50 p-5"
              >
                <Icon className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-zinc-950">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-zinc-500">
                  {service.duration} · {service.price}
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
