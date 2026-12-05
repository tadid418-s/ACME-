
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import {
  Navbar,
  NavBody,
  NavItems,
  NavbarLogo,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from "./ui/resizable-navbar";

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();
  const isBookPage = pathname === "/book";

  const ctaClassName =
    "inline-flex items-center justify-center gap-2 rounded-full border border-white bg-transparent px-8 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

  const items = [
    { name: "Services", link: "/#services" },
    { name: "About", link: "/#about" },
    { name: "Contact", link: "/#contact" },
  ];

  return (
    <Navbar>
      <NavBody>
        <NavbarLogo />
        <NavItems items={items} />
        <div className="relative z-20 ml-auto flex items-center gap-3">
          {isBookPage ? (
            <>
              <a
                href="tel:+15550142026"
                aria-label="Call us"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#9FE99F]/60 hover:text-[#9FE99F]"
              >
                <Phone className="size-4" />
              </a>
              <a
                href="https://wa.me/15550142026"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#9FE99F]/60 hover:text-[#9FE99F]"
              >
                <IconBrandWhatsapp className="size-4" />
              </a>
              <a
                href="tel:+15550142026"
                className="hidden text-sm font-medium text-white/80 transition hover:text-white lg:inline-flex"
              >
                (555) 014-2026
              </a>
            </>
          ) : (
            <Link href="/book" className={ctaClassName}>
              Book Now
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
        </MobileNavHeader>
      </MobileNav>

      <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {items.map((it) => (
          <a
            key={it.name}
            href={it.link}
            onClick={() => setIsOpen(false)}
            className="w-full py-3 text-white text-sm font-medium hover:text-[#6B7F6D] transition"
          >
            {it.name}
          </a>
        ))}
        <div className="w-full pt-4 border-t border-white/10 space-y-3">
          {isBookPage ? (
            <div className="flex items-center gap-3">
              <a
                href="tel:+15550142026"
                aria-label="Call us"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80"
              >
                <Phone className="size-4" />
              </a>
              <a
                href="https://wa.me/15550142026"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80"
              >
                <IconBrandWhatsapp className="size-4" />
              </a>
              <span className="text-sm text-white/50">(555) 014-2026</span>
            </div>
          ) : (
            <Link href="/book" onClick={() => setIsOpen(false)} className={`${ctaClassName} w-full`}>
              Book Now
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </MobileNavMenu>
    </Navbar>
  );
}
