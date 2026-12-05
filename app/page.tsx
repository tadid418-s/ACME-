import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";
import { Header } from "@/app/components/header";
import { AnimatedCounter } from "@/app/components/animated-counter";
import { CardContainer, CardBody, CardItem } from "@/app/components/ui/3d-card";
import BlurText from "@/app/components/blur-text";

const services = [
  {
    number: "01",
    title: "Exterior Wash",
    tagline: "Hand wash • Foam rinse • Dry",
    description:
      "A careful exterior reset with pre-rinse foam, hand washing, streak-free drying, and wheel cleanup for a crisp first impression.",
    points: ["Foam pre-wash", "Wheel cleanse", "Spot-free dry"],
  },
  {
    number: "02",
    title: "Interior Detail",
    tagline: "Vacuum • Surfaces • Finishing",
    description:
      "A minimal, restorative interior detail focused on dust removal, deep vacuuming, trim care, glass clarity, and a clean cabin feel.",
    points: ["Deep vacuum", "Trim wipe-down", "Glass finish"],
  },
  {
    number: "03",
    title: "Paint Correction",
    tagline: "Polish • Refine • Restore",
    description:
      "Targeted paint correction to reduce swirl marks and restore gloss, helping the finish look smoother, brighter, and more even.",
    points: ["Swirl reduction", "Gloss refinement", "Paint leveling"],
  },
  {
    number: "04",
    title: "Ceramic Protection",
    tagline: "Seal • Protect • Maintain",
    description:
      "Longer-lasting protection with a ceramic coating layer that helps resist contamination, simplifies upkeep, and preserves shine.",
    points: ["Ceramic layer", "Hydrophobic finish", "Long-term care"],
  },
] as const;

export default function Home() {
  const ctaClassName =
    "inline-flex items-center justify-center gap-2 rounded-full border border-white/80 bg-black/55 px-8 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";
  const filledCtaClassName =
    "inline-flex items-center justify-center gap-2 rounded-full border border-white bg-white px-8 py-3 text-sm font-medium text-black transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Section with Car Background */}
      <section className="relative min-h-screen w-full overflow-hidden pt-[100px]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/undefined.jpg"
            alt="Luxury car detailing"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex h-full min-h-screen flex-col items-start justify-start px-4 pt-12 text-left sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/55">
              ACME Car Detailing
            </p>
            <BlurText
              text="Luxury car detailing"
              className="text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
              animateBy="words"
              delay={100}
              direction="top"
            />
            <BlurText
              text="Experience the prestige of a professionally detailed car, radiating elegance and refinement at every turn."
              className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg"
              animateBy="words"
              delay={50}
              direction="top"
            />
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#quote" className={filledCtaClassName}>
                Get a Quote
                <ArrowRight className="size-4" />
              </a>
              <a href="#services" className={ctaClassName}>
                View Services
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* Services Section */}
      <section id="services" className="border-t border-white/10 bg-[#0a0a0a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">
            <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">
              Services
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Detailing services built around precision
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/60">
              Four focused services that cover the exterior, interior, correction, and long-term protection of your vehicle.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-[28px] border border-white/10 bg-white/[0.03] px-6 py-6 transition duration-300 hover:border-[#6B7F6D]/50 hover:bg-[#6B7F6D]/10 hover:shadow-[0_0_0_1px_rgba(107,_127,_109,_0.18),_0_0_30px_rgba(107,_127,_109,_0.18)] sm:px-8"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/35">
                      {service.number}
                    </p>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/45">
                      {service.tagline}
                    </p>
                    <div className="mt-6">
                      <p className="text-base leading-7 text-white/60">
                        {service.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.points.map((point) => (
                          <span
                            key={point}
                            className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75"
                          >
                            {point}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 md:flex-col md:items-end md:text-right">
                    <div className="flex items-center gap-3 text-sm text-white/40 transition-colors duration-300 group-hover:text-[#9FE99F]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#9FE99F] shadow-[0_0_18px_rgba(159,_233,_159,_0.7)]" />
                      <span>Details available</span>
                    </div>
                    <a href="#quote" className={ctaClassName}>
                      Book
                      <ArrowRight className="size-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Why choose <span className="italic">us?</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-white/60">
              From routine maintenance to major repairs, we&apos;ve got your car covered with reliable and friendly service.
            </p>
          </div>

          <div className="relative grid md:grid-cols-4 gap-8 items-center mb-20">
            {/* Top Left */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#6B7F6D] mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m6 2a6 6 0 11-12 0 6 6 0 0112 0zm-2 9l-3-3m0 0l-3 3m3-3v6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">Expert Technicians</h3>
              <p className="mt-2 text-sm text-white/60">Our certified experts provide top-quality service. Trust us for accurate diagnostics and repairs.</p>
            </div>

            {/* Center - Highlighted */}
            <div className="md:col-span-2 md:row-span-2 flex flex-col items-center justify-center">
              <CardContainer className="inter-var">
                <CardBody className="bg-black relative group/card dark:hover:shadow-2xl dark:hover:shadow-[#6B7F6D]/[0.1] border-white/[0.2] w-full aspect-square rounded-[28px] p-6 border">
                  <CardItem
                    translateZ={100}
                    className="w-full h-full"
                  >
                    <Image
                      src="/Images/car_about.jpg"
                      height="1000"
                      width="1000"
                      className="h-full w-full object-cover rounded-xl group-hover/card:shadow-xl"
                      alt="luxury car detailing"
                    />
                  </CardItem>
                </CardBody>
              </CardContainer>
              <a href="#quote" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#6B7F6D] bg-[#6B7F6D] px-8 py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B7F6D]/70">
                Get a FREE quote
                <ArrowRight className="size-4" />
              </a>
            </div>

            {/* Top Right */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#6B7F6D] mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">Affordable Pricing</h3>
              <p className="mt-2 text-sm text-white/60">High-quality repairs at prices you can afford. No hidden fees, just honest and transparent pricing.</p>
            </div>

            {/* Bottom Left */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#6B7F6D] mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">Fast Turnaround</h3>
              <p className="mt-2 text-sm text-white/60">Get back on the road quickly with our efficient service. Most repairs are completed within the same day.</p>
            </div>

            {/* Bottom Right */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#6B7F6D] mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">All-Inclusive Services</h3>
              <p className="mt-2 text-sm text-white/60">From routine maintenance to complex repairs, we handle it all. Your one-stop shop for all your car care needs.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { stat: "10", suffix: "+", label: "Satisfied Clients" },
              { stat: "6", suffix: "+", label: "Months Experience" },
              { stat: "100", suffix: "%", label: "Satisfaction Rate" },
            ].map((item) => (
              <AnimatedCounter key={item.label} stat={item.stat} suffix={item.suffix} label={item.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="border-t border-white/10 bg-[#0a0a0a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">
            <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">
              Testimonials
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Reviews from real people
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/60">
              Hear what our clients say about their detailing experience with ACME.
            </p>
          </div>

          <div className="mt-12 overflow-hidden">
            <div className="marquee-container flex gap-6">
              {[
                {
                  name: "Sarah Mitchell",
                  date: "2 days ago",
                  text: "Absolutely transformed my car. The team paid incredible attention to detail and the results exceeded all my expectations.",
                  rating: 5,
                  initials: "SM",
                },
                {
                  name: "James Chen",
                  date: "1 week ago",
                  text: "Professional, thorough, and fair pricing. My car looks showroom-ready. Will definitely be back for maintenance.",
                  rating: 5,
                  initials: "JC",
                },
                {
                  name: "Emma Rodriguez",
                  date: "5 days ago",
                  text: "The interior cleaning was impeccable. Every surface sparkles and smells fresh. Highly recommended for luxury vehicles.",
                  rating: 5,
                  initials: "ER",
                },
                {
                  name: "Marcus Thompson",
                  date: "3 days ago",
                  text: "Paint correction was flawless. The swirl marks are completely gone and the finish has an incredible shine.",
                  rating: 5,
                  initials: "MT",
                },
                {
                  name: "Lisa Anderson",
                  date: "1 day ago",
                  text: "Best detail work I've seen in years. The ceramic coating protection gives me peace of mind for my investment.",
                  rating: 5,
                  initials: "LA",
                },
                {
                  name: "David Park",
                  date: "4 days ago",
                  text: "Outstanding service from start to finish. The team explained everything clearly and delivered exactly what they promised.",
                  rating: 5,
                  initials: "DP",
                },
                {
                  name: "Victoria Stone",
                  date: "6 days ago",
                  text: "Mobile service was convenient and professional. The results were remarkable—my car is practically new again.",
                  rating: 5,
                  initials: "VS",
                },
              ]
                .flatMap((review) => [review, review])
                .map((review, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0 w-96 rounded-[24px] border border-white/10 bg-white/[0.03] p-6 flex flex-col"
                  >
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-[#9FE99F]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm leading-6 text-white/70 mb-6 flex-grow">
                      {review.text}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#6B7F6D]/30 flex items-center justify-center">
                        <span className="text-xs font-semibold text-white/80">{review.initials}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{review.name}</p>
                        <p className="text-xs text-white/40">{review.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-white/10 bg-[#0a0a0a] py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">
            <p className="text-xs font-medium uppercase tracking-[0.45em] text-white/45">
              Contact
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Get in Touch</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/60">
              Ready to elevate your vehicle? Contact us to book your premium detailing experience.
            </p>
          </div>

          <div
            id="quote"
            className="mt-12 rounded-[28px] border border-white/10 bg-white/[0.03] p-8"
          >
            <h3 className="text-2xl font-medium tracking-tight text-white">Schedule Your Detail</h3>
            <div className="mt-6 grid gap-4 text-sm leading-7 text-white/65 sm:grid-cols-3">
              <p>
                <span className="text-white">Email:</span> hello@acmecardetailing.com
              </p>
              <p>
                <span className="text-white">Phone:</span> (555) 014-2026
              </p>
              <p>
                <span className="text-white">Service:</span> Mobile & Studio Appointments Available
              </p>
            </div>
            <a
              href="mailto:hello@acmecardetailing.com"
              className="mt-6 inline-flex rounded-full border border-white/20 px-8 py-3 text-sm font-medium text-white transition hover:border-white/40"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr_0.9fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-white/40">ACME Car Detailing</p>
              <h3 className="mt-4 max-w-[18ch] text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                Premium detailing studios for city and winter driving.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
                Visit us in Seattle or Edmonton for precision detailing, paint care, and deep interior restoration.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/45">Studios</p>
              <div className="mt-4 space-y-5 text-sm leading-7 text-white/70">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="flex items-center gap-2 text-white">
                    <MapPin className="size-4 text-[#9FE99F]" />
                    Seattle
                  </p>
                  <p className="mt-1 text-white/65">1284 Aurora Ave N, Seattle, WA 98109</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="flex items-center gap-2 text-white">
                    <MapPin className="size-4 text-[#9FE99F]" />
                    Edmonton
                  </p>
                  <p className="mt-1 text-white/65">10451 80 Ave NW, Edmonton, AB T6E 1V1</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/45">Social</p>
              <div className="mt-4 flex items-center gap-3">
                {[
                  { name: "Instagram", href: "https://instagram.com", icon: IconBrandInstagram },
                  { name: "Facebook", href: "https://facebook.com", icon: IconBrandFacebook },
                  { name: "LinkedIn", href: "https://linkedin.com", icon: IconBrandLinkedin },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.name}
                      className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#9FE99F]/60 hover:text-[#9FE99F]"
                    >
                      <Icon className="size-4" />
                    </a>
                  );
                })}
              </div>
              <p className="mt-6 text-sm leading-7 text-white/60">
                hello@acmecardetailing.com
                <br />
                (555) 014-2026
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-white/40">&copy; 2026 ACME Car Detailing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
