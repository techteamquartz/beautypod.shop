"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/beauty-pod" },
    { name: "Software", href: "/beauty-pod/software" },
    { name: "Technology", href: "/beauty-pod/technology" },
    { name: "Manufacturing", href: "/beauty-pod/manufacturing" },
    { name: "Contact Us", href: "/beauty-pod/contact-us" },
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-50">  
      {/* Info Bar */}
      <div className="bg-[#1A4E3E] py-1 text-xs text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="hidden sm:block">BeautyPod Innovation</div>
            <a 
              href="https://beautypod.shop/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mx-auto sm:mx-0 flex items-center hover:text-gray-200 transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
              </svg>
              <span>beautypod.shop</span>
              
            </a>
          </div>
        </div>
      </div>
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "fixed top-0 bg-[#356A5A] shadow-lg"
            : "absolute top-[24px] bg-[#356A5A]"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-4 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center">
              <Link href="/beauty-pod" className="flex items-center">
                <div className="flex-shrink-0">
                  <Image
                    src="/logos/beautypod-logo.png"
                    alt="BeautyPod logo"
                    width={150}
                    height={30}
                  />
                </div>
              </Link>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-white"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="-mr-2 flex md:hidden">
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center rounded-md bg-[#9CAF88] p-2 text-white hover:bg-[#8BA077] focus:outline-none"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                <span className="sr-only">Open main menu</span>
                {!isMenuOpen ? (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                ) : (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu, toggle based on menu state */}
        <div
          className={`md:hidden p-2 transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "max-h-60 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
          id="mobile-menu"
        >
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block py-2 text-base font-medium border-b border-[#1A4E3E] ${
                  pathname === link.href
                    ? "text-white"
                    : "text-gray-300 hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
