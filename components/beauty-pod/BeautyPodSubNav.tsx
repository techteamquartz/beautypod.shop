"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { appBarSize } from "@/utils/constants";

const navLinks = [
  { name: "Overview", href: "/beauty-pod" },
  { name: "Software", href: "/beauty-pod/software" },
  { name: "Technology", href: "/beauty-pod/technology" },
  { name: "Manufacturing", href: "/beauty-pod/manufacturing" },
  { name: "Contact", href: "/beauty-pod/contact-us" },
];

export default function BeautyPodSubNav() {
  const pathname = usePathname();

  return (
    <nav
      className="w-full z-40 border-b border-white/10"
      style={{
        position: "sticky",
        top: appBarSize,
        background:
          "linear-gradient(180deg, #1A4E3E 0%, #163f32 100%)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div
          className="flex items-center justify-start sm:justify-center gap-2 sm:gap-3 overflow-x-auto py-2.5 text-sm whitespace-nowrap"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/beauty-pod"
                ? pathname === "/beauty-pod"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 font-medium tracking-wide transition-all duration-200 ${
                  active
                    ? "bg-[#FDC878] text-[#1A4E3E] shadow-[0_4px_14px_rgba(253,200,120,0.35)]"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.name}
                {active && (
                  <span className="absolute -bottom-[7px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FDC878] sm:hidden" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
