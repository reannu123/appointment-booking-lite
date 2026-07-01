import { CalendarClock, ClipboardCheck, MessageSquareText } from "lucide-react";
import { BookingForm } from "@/features/booking/ui/booking-form";

const steps = [
  {
    title: "Request",
    body: "Choose a service, preferred date, and contact path.",
    icon: CalendarClock,
  },
  {
    title: "Review",
    body: "The front desk checks capacity and avoids double-booking manually.",
    icon: ClipboardCheck,
  },
  {
    title: "Confirm",
    body: "Staff confirm or decline the request using your chosen contact method.",
    icon: MessageSquareText,
  },
];

export function BookingSection() {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-teal-800">
            Appointment request
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal text-zinc-950">
            Ask for a slot without needing a login.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            This v1 treats booking as a staff-reviewed request, which is the
            smallest workflow that solves a real local-service problem.
          </p>
          <div className="mt-8 grid gap-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.title}
                  className="rounded-lg border border-zinc-200 bg-white p-4"
                >
                  <div className="flex gap-3">
                    <Icon
                      className="mt-1 h-5 w-5 flex-none text-teal-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-bold text-zinc-950">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-zinc-600">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
