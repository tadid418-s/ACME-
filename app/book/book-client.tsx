"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Header } from "@/app/components/header";
import { Footer } from "@/app/components/footer";

type Service = {
  id: string;
  name: string;
  description: string;
  includes: string[];
  duration: string;
  price: string;
  calSlug: string;
};

const SERVICES: Service[] = [
  {
    id: "exterior",
    name: "Exterior Detail",
    description: "A careful hand wash and finish that restores a crisp, glossy first impression.",
    includes: ["Foam pre-wash", "Hand wash", "Wheel cleanse", "Spot-free dry"],
    duration: "About 1.5 hours",
    price: "From $89",
    calSlug: "exterior-detail",
  },
  {
    id: "interior",
    name: "Interior Detail",
    description: "A deep cabin reset focused on cleanliness, comfort, and refined surfaces.",
    includes: ["Deep vacuum", "Trim wipe-down", "Glass finish", "Odor refresh"],
    duration: "About 2 hours",
    price: "From $129",
    calSlug: "interior-detail",
  },
  {
    id: "full",
    name: "Full Detail",
    description: "Our complete inside-and-out service for a vehicle that feels renewed everywhere.",
    includes: ["Interior + exterior", "Paint decontamination", "Trim care", "Final gloss"],
    duration: "About 4 hours",
    price: "From $219",
    calSlug: "full-detail",
  },
  {
    id: "ceramic",
    name: "Ceramic Coating",
    description: "Long-lasting protection that enhances gloss and makes maintenance easier.",
    includes: ["Paint prep", "Ceramic layer", "Hydrophobic finish", "Care guidance"],
    duration: "About 5 hours",
    price: "From $499",
    calSlug: "ceramic-coating",
  },
];

const FAQS = [
  {
    q: "How long does a detail take?",
    a: "It depends on the service and vehicle condition. Most appointments take 1.5 to 5 hours. The selected service card shows an estimate.",
  },
  {
    q: "Do I need to be present?",
    a: "Not for the whole appointment. We just need access to the vehicle at drop-off (or at your location for mobile service) and a way to reach you.",
  },
  {
    q: "What if I need to reschedule?",
    a: "No problem. Use the reschedule link in your confirmation email, or contact us and we’ll help you find a new time.",
  },
  {
    q: "Do you come to me?",
    a: "Yes. We offer mobile detailing in select service areas, as well as studio appointments in Seattle and Edmonton.",
  },
  {
    q: "How do I pay?",
    a: "Payment is handled after the service. We accept major cards and electronic payment. Your booking confirmation will include the details.",
  },
];

// Replace with your self-hosted Cal.diy instance URL (no trailing slash).
// Example: "https://booking.yourdomain.com" or "https://cal.yourdomain.com"
// Cal.diy is self-hosted (see https://www.cal.diy/installation), then your booking links work like: <CALDIY_BASE_URL>/<username>/<service-slug>
// You can also set NEXT_PUBLIC_CALDIY_BASE_URL and NEXT_PUBLIC_CALDIY_USERNAME in .env.local.
const CALDIY_BASE_URL =
  process.env.NEXT_PUBLIC_CALDIY_BASE_URL?.replace(/\/$/, "") || "https://booking.example.com";
const CALDIY_USERNAME = process.env.NEXT_PUBLIC_CALDIY_USERNAME || "acme-detailing";
const IS_CAL_CONFIGURED =
  !CALDIY_BASE_URL.includes("example.com") && CALDIY_BASE_URL.startsWith("http");

const STEPS = [
  { id: 1, label: "Choose service" },
  { id: 2, label: "Pick date & time" },
  { id: 3, label: "Confirm" },
] as const;

export function BookPageClient() {
  const [selectedId, setSelectedId] = React.useState<string>(SERVICES[2].id);
  const [step, setStep] = React.useState<1 | 2>(1);
  const selected = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];
  const calUrl = `${CALDIY_BASE_URL}/${CALDIY_USERNAME}/${selected.calSlug}?embed=true&theme=dark&layout=month_view`;
  const calDirectUrl = `${CALDIY_BASE_URL}/${CALDIY_USERNAME}/${selected.calSlug}`;

  const goToStep2 = () => {
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToStep1 = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <main className="pt-[100px]">
        {/* Compact title + stepper */}
        <section className="border-b border-white/10 bg-black py-8 sm:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">Booking</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Book Your Detail
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Pick a service, choose a time, and we&apos;ll take care of the rest. Takes under 2 minutes.
                </p>
              </div>

              <div className="w-full max-w-xl">
                <div className="grid grid-cols-3 gap-2">
                  {STEPS.map((item) => {
                    const active = item.id === step || (item.id === 3 && step === 2);
                    const current = item.id === step;
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl border px-3 py-3 text-left transition ${
                          current
                            ? "border-[#6B7F6D] bg-[#6B7F6D]/12"
                            : active
                              ? "border-white/20 bg-white/[0.04]"
                              : "border-white/10 bg-white/[0.02]"
                        }`}
                      >
                        <p className={`text-[11px] font-medium uppercase tracking-[0.25em] ${current ? "text-[#CFE6D1]" : "text-white/40"}`}>
                          Step {item.id}
                        </p>
                        <p className={`mt-1 text-sm font-medium ${current ? "text-white" : "text-white/65"}`}>{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {step === 1 ? (
          <section className="border-b border-white/10 bg-[#0a0a0a] py-10 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">Step 1</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Choose a service</h2>
                  <p className="mt-3 text-sm leading-7 text-white/60 sm:text-base">
                    Select the service that fits your vehicle, then continue to pick a time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goToStep2}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-[#6B7F6D] bg-[#6B7F6D] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#5f7261] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B7F6D]/70"
                >
                  Next: Pick a time
                  <ArrowRight className="size-4" />
                </button>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {SERVICES.map((service) => {
                  const active = service.id === selectedId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedId(service.id)}
                      className={`group flex h-full flex-col rounded-[28px] border p-5 text-left transition duration-300 sm:p-6 ${
                        active
                          ? "border-[#6B7F6D] bg-[#6B7F6D]/12 shadow-[0_0_0_1px_rgba(107,127,109,0.25),0_0_30px_rgba(107,127,109,0.14)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-[0.35em] text-white/40">Service</p>
                          <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">{service.name}</h3>
                        </div>
                        <span
                          className={`mt-1 inline-flex size-6 items-center justify-center rounded-full border ${
                            active ? "border-[#9FE99F] bg-[#9FE99F]/15 text-[#9FE99F]" : "border-white/20 text-transparent"
                          }`}
                        >
                          <CheckCircle2 className="size-4" />
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-white/62">{service.description}</p>

                      <ul className="mt-5 space-y-2 text-sm text-white/72">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#9FE99F]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                        <div>
                          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/45">
                            <Clock className="size-3.5" />
                            {service.duration}
                          </p>
                          <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{service.price}</p>
                        </div>
                        <span
                          className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition ${
                            active ? "bg-[#6B7F6D] text-white" : "border border-white/20 text-white group-hover:border-white/40"
                          }`}
                        >
                          {active ? "Selected" : "Select"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 px-5 py-4">
                <p className="text-sm leading-7 text-white/70">
                  <span className="font-medium text-white">Prices vary by vehicle:</span> Sedan, SUV, Pickup/Van. Final pricing is
                  confirmed based on vehicle size and condition. You&apos;ll select your vehicle type in the booking form.
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={goToStep2}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#6B7F6D] bg-[#6B7F6D] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#5f7261] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B7F6D]/70"
                >
                  Next: Pick a time
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="border-b border-white/10 bg-[#0a0a0a] py-10 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">Step 2 &amp; 3</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Pick a date &amp; time</h2>
                  <p className="mt-3 text-sm leading-7 text-white/60 sm:text-base">
                    Choose an available slot for <span className="text-white">{selected.name}</span>. Then confirm your details in the form.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goToStep1}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/[0.04]"
                >
                  <ArrowLeft className="size-4" />
                  Back to services
                </button>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                  <div className="mb-4 flex flex-col gap-3 border-b border-white/10 px-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">{selected.name}</p>
                      <p className="mt-1 text-sm text-white/50">
                        {selected.duration} · {selected.price}
                      </p>
                    </div>
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-white/65">
                      <CalendarDays className="size-3.5 text-[#9FE99F]" />
                      Real-time availability
                    </div>
                  </div>

                  {/* Cal.diy embed. Configure via NEXT_PUBLIC_CALDIY_BASE_URL / NEXT_PUBLIC_CALDIY_USERNAME in .env.local. */}
                  <div className="overflow-hidden rounded-[20px] bg-[#0a0a0a]">
                    {IS_CAL_CONFIGURED ? (
                      <iframe
                        key={selected.id}
                        title={`Book ${selected.name}`}
                        src={calUrl}
                        className="h-[700px] w-full border-0 sm:h-[760px]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-[420px] flex-col items-center justify-center gap-5 px-6 text-center sm:h-[520px]">
                        <div className="inline-flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                          <CalendarDays className="size-6 text-[#9FE99F]" />
                        </div>
                        <div className="max-w-md">
                          <p className="text-lg font-semibold tracking-tight text-white">Online scheduling is being connected</p>
                          <p className="mt-3 text-sm leading-7 text-white/60">
                            Our live calendar is not linked to this site yet. In the meantime, call or message us and we&apos;ll
                            lock in a time for <span className="text-white">{selected.name}</span>.
                          </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row">
                          <a
                            href="tel:+15550142026"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#6B7F6D] bg-[#6B7F6D] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5f7261]"
                          >
                            <Phone className="size-4" />
                            Call to book
                          </a>
                          <a
                            href="https://wa.me/15550142026"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/[0.04]"
                          >
                            <MessageCircle className="size-4" />
                            WhatsApp us
                          </a>
                        </div>
                        <p className="text-xs text-white/35">
                          Admin: set <span className="text-white/55">NEXT_PUBLIC_CALDIY_BASE_URL</span> and{" "}
                          <span className="text-white/55">NEXT_PUBLIC_CALDIY_USERNAME</span> in <span className="text-white/55">.env.local</span>.
                        </p>
                      </div>
                    )}
                  </div>
                  {IS_CAL_CONFIGURED && (
                    <p className="mt-3 px-2 text-xs leading-6 text-white/40">
                      Powered by Cal.diy. If the calendar doesn&apos;t load,{" "}
                      <a
                        href={calDirectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white/70 underline underline-offset-4 hover:text-white"
                      >
                        open booking in a new tab
                      </a>
                      .
                    </p>
                  )}
                </div>

                <aside className="space-y-4">
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/45">Booking info</p>
                    <div className="mt-5 space-y-4 text-sm leading-7 text-white/68">
                      <div className="flex gap-3">
                        <Clock className="mt-1 size-4 shrink-0 text-[#9FE99F]" />
                        <p>
                          <span className="text-white">Hours:</span> Mon–Sat, 8:00 AM – 6:00 PM. Sunday by appointment.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <MapPin className="mt-1 size-4 shrink-0 text-[#9FE99F]" />
                        <p>
                          <span className="text-white">Location:</span> Studio appointments in Seattle &amp; Edmonton. Mobile service
                          available in select areas.
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#9FE99F]" />
                        <p>
                          <span className="text-white">Policy:</span> Free rescheduling up to 24 hours before your appointment.
                          Cancellations within 24 hours may incur a fee.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/45">Questions?</p>
                    <p className="mt-4 text-sm leading-7 text-white/65">
                      Not sure which service to pick? We&apos;ll help you choose the right detail for your vehicle.
                    </p>
                    <div className="mt-5 space-y-3">
                      <a
                        href="tel:+15550142026"
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white transition hover:border-white/25"
                      >
                        <Phone className="size-4 text-[#9FE99F]" />
                        (555) 014-2026
                      </a>
                      <a
                        href="https://wa.me/15550142026"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white transition hover:border-white/25"
                      >
                        <MessageCircle className="size-4 text-[#9FE99F]" />
                        WhatsApp us
                      </a>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        )}

        {/* Trust strip */}
        <section className="border-b border-white/10 bg-black py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">Why book with ACME</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Care you can trust</h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/60">
                  Professional products, careful hands, and results that speak for themselves.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: ShieldCheck, label: "Insured" },
                  { icon: Sparkles, label: "Quality products" },
                  { icon: CheckCircle2, label: "Satisfaction guarantee" },
                ].map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/80"
                    >
                      <Icon className="size-4 text-[#9FE99F]" />
                      {badge.label}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  quote:
                    "Absolutely transformed my car. The attention to detail was incredible and the results exceeded expectations.",
                  name: "Sarah Mitchell",
                },
                {
                  quote: "Professional, thorough, and fair pricing. My car looks showroom-ready. Will definitely be back.",
                  name: "James Chen",
                },
                {
                  quote: "The interior cleaning was impeccable. Every surface sparkles and smells fresh. Highly recommended.",
                  name: "Emma Rodriguez",
                },
              ].map((item) => (
                <div key={item.name} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex gap-1 text-[#9FE99F]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="size-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/70">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-5 text-sm font-medium text-white">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mini FAQ */}
        <section className="border-b border-white/10 bg-[#0a0a0a] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">FAQ</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Before you book</h2>
                <p className="mt-4 max-w-md text-base leading-7 text-white/60">
                  A few quick answers to common questions. Still unsure? Call or message us anytime.
                </p>
                <Link href="/#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white">
                  Contact us
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-medium text-white">
                      <span>{faq.q}</span>
                      <span className="shrink-0 text-white/40 transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 pr-6 text-sm leading-7 text-white/62">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
