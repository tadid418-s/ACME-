import { MapPin } from "lucide-react";
import { IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";

export function Footer() {
  return (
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
  );
}
