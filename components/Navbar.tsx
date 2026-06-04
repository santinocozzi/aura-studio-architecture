"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      // Scroll Spy Logic
      const sections = ["services", "portfolio", "philosophy", "contact"]
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Run once on load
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
          ? "bg-stone-50/80 backdrop-blur-md border-b border-stone-200/40 py-2"
          : "bg-transparent py-4"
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
              <motion.div 
                animate={{ rotate: scrolled ? 90 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-3 h-3 bg-stone-900" 
              />
            </div>
            <span className="text-[13px] font-medium tracking-[0.2em] uppercase text-stone-900">
              Aura Studio
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "text-[12px] tracking-[0.15em] uppercase transition-all duration-300 font-medium relative py-1",
                    isActive ? "text-stone-900" : "text-stone-400 hover:text-stone-900"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-900"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              )
            })}
            <button
              onClick={() => handleNavClick("#contact")}
              className="text-[11px] tracking-[0.18em] uppercase border border-stone-900 px-5 py-2.5 text-stone-900 hover:bg-stone-900 hover:text-white transition-all duration-300 font-medium"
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
        <div className="bg-stone-50/98 backdrop-blur-md border-t border-stone-200/50 px-6 py-6 shadow-xl">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "text-left text-[12px] tracking-[0.15em] uppercase transition-colors py-3.5 border-b border-stone-100 last:border-0 font-medium",
                    isActive ? "text-stone-900 pl-1 font-semibold" : "text-stone-500"
                  )}
                >
                  {link.label}
                </button>
              )
            })}
            <button
              onClick={() => handleNavClick("#contact")}
              className="mt-6 text-[11px] tracking-[0.18em] uppercase border border-stone-900 py-3.5 text-stone-900 font-medium w-full text-center"
            >
              Inquire
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
