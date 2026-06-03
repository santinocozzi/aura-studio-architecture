"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-stone-50/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }) }}
            className="flex items-center gap-3 group"
          >
            <div className="w-7 h-7 border border-stone-900 flex items-center justify-center">
              <div className="w-3 h-3 bg-stone-900" />
            </div>
            <span className="text-[13px] font-medium tracking-[0.2em] uppercase text-stone-900">
              Aura Studio
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[13px] tracking-[0.12em] uppercase text-stone-500 hover:text-stone-900 transition-colors duration-300 font-medium"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#contact")}
              className="text-[12px] tracking-[0.15em] uppercase border border-stone-900 px-5 py-2.5 text-stone-900 hover:bg-stone-900 hover:text-white transition-all duration-300 font-medium"
            >
              Inquire
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center text-stone-900"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "absolute transition-all duration-300",
                menuOpen ? "opacity-100 rotate-0" : "opacity-0 rotate-90"
              )}
            >
              <X size={22} strokeWidth={1.5} />
            </span>
            <span
              className={cn(
                "absolute transition-all duration-300",
                menuOpen ? "opacity-0 -rotate-90" : "opacity-100 rotate-0"
              )}
            >
              <Menu size={22} strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-500 ease-in-out",
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="bg-stone-50/98 backdrop-blur-md border-t border-stone-100 px-6 py-6">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-[13px] tracking-[0.15em] uppercase text-stone-600 hover:text-stone-900 transition-colors py-3 border-b border-stone-100 last:border-0 font-medium"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#contact")}
              className="mt-4 text-[12px] tracking-[0.15em] uppercase border border-stone-900 px-5 py-3 text-stone-900 font-medium w-full text-center"
            >
              Inquire
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
