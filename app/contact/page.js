import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";

export const metadata = {
  title: "Plan Your Trip | Travel Unbounded",
  description:
    "Tell us where you want to go and when. Send a booking enquiry and a Travel Unbounded expert will reach out within 24 hours.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-rust">Get in touch</p>
          <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
            Plan Your Trip
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65 sm:text-base">
            Share a few details about the trip you have in mind and a travel expert from one of
            our offices &mdash; Bengaluru, Kochi, or Nairobi &mdash; will get back to you within
            24 hours with a plan built around what you actually want to do.
          </p>

          <div className="mt-10 space-y-4 border-t border-ink/10 pt-6 text-sm text-ink/60">
            <p>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/40">
                Prefer email?
              </span>
              <br />
              hello@travelunbounded.example
            </p>
            <p>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/40">
                Response time
              </span>
              <br />
              Within 24 hours, every day
            </p>
          </div>
        </div>

        <div className="border border-ink/10 bg-paper-2/60 p-6 sm:p-8">
          <Suspense fallback={<FormSkeleton />}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function FormSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-11 animate-pulse bg-ink/5" />
      ))}
    </div>
  );
}
