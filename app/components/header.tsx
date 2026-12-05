
"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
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
  const ctaClassName =
    "inline-flex items-center justify-center gap-2 rounded-full border border-white bg-transparent px-8 py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

  const items = [
    { name: "Services", link: "#services" },
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <Navbar>
      <NavBody>
        <NavbarLogo />
        <NavItems items={items} />
        <div className="ml-auto flex items-center gap-4">
          <a href="#quote" className={ctaClassName}>
            Get a Quote
            <ArrowRight className="size-4" />
          </a>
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
          <a key={it.name} href={it.link} onClick={() => setIsOpen(false)} className="w-full py-3 text-white text-sm font-medium hover:text-[#6B7F6D] transition">
            {it.name}
          </a>
        ))}
        <div className="w-full pt-4 border-t border-white/10">
          <a href="#quote" className={`${ctaClassName} w-full`}>
            Get a Quote
            <ArrowRight className="size-4" />
          </a>
        </div>
      </MobileNavMenu>
    </Navbar>
  );
}
