"use client"

import { Share2, Link2, ArrowUpRight } from "lucide-react"

const handleScroll = (href: string) => {
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: "smooth" })
}

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Contact", href: "#contact" },
]

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white">
      {/* Top CTA strip */}
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-stone-500 font-medium mb-4">
                Start Something
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl text-white tracking-[-0.01em] leading-tight max-w-xl">
                Ready to create a space of lasting significance?
              </h2>
            </div>
            <button
              onClick={() => handleScroll("#contact")}
              className="flex-shrink-0 group flex items-center gap-3 border border-stone-600 px-8 py-4 text-[12px] tracking-[0.15em] uppercase font-medium text-stone-300 hover:bg-white hover:text-stone-900 hover:border-white transition-all duration-400"
            >
              Begin a Project
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 border border-stone-600 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-white" />
              </div>
              <span className="text-[12px] font-medium tracking-[0.2em] uppercase text-white">
                Aura Studio
              </span>
            </div>
            <p className="text-stone-500 text-[13px] leading-relaxed font-light max-w-[200px]">
              Architecture and interior design of enduring quality, built on restraint and precision.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 border border-stone-700 flex items-center justify-center text-stone-500 hover:border-stone-400 hover:text-white transition-all duration-300"
              >
                <Share2 size={14} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 border border-stone-700 flex items-center justify-center text-stone-500 hover:border-stone-400 hover:text-white transition-all duration-300"
              >
                <Link2 size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-stone-600 font-medium mb-5">
              Navigation
            </p>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleScroll(link.href)}
                  className="text-left text-[13px] text-stone-400 hover:text-white transition-colors duration-300 font-light"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Studio */}
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-stone-600 font-medium mb-5">
              Studio
            </p>
            <div className="flex flex-col gap-2 items-start">
              {["About Us", "Awards", "Process", "Careers", "Press"].map((item) => {
                const handleFooterLinkClick = (linkItem: string) => {
                  let id = "";
                  if (linkItem === "About Us") id = "#services";
                  else if (linkItem === "Awards") id = "#recognition";
                  else if (linkItem === "Process") id = "#process";
                  else if (linkItem === "Careers") id = "#contact";
                  else if (linkItem === "Press") id = "#recognition";
                  
                  if (id) {
                    const target = document.querySelector(id);
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                  }
                };
                return (
                  <button
                    key={item}
                    onClick={() => handleFooterLinkClick(item)}
                    className="text-left text-[13px] text-stone-400 hover:text-white transition-colors duration-300 font-light"
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-stone-600 font-medium mb-5">
              Location
            </p>
            <address className="not-italic flex flex-col gap-2">
              <span className="text-[13px] text-stone-400 font-light">Thames 2142, Piso 3</span>
              <span className="text-[13px] text-stone-400 font-light">Palermo Soho</span>
              <span className="text-[13px] text-stone-400 font-light">Buenos Aires, Argentina</span>
              <a
                href="mailto:hola@aurastudio.ar"
                className="text-[13px] text-stone-400 hover:text-white transition-colors duration-300 font-light mt-2"
              >
                hola@aurastudio.ar
              </a>
              <a
                href="tel:+541148327900"
                className="text-[13px] text-stone-400 hover:text-white transition-colors duration-300 font-light"
              >
                +54 11 4832 7900
              </a>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-stone-600 text-[12px] font-light">
            &copy; {new Date().getFullYear()} Aura Studio. All rights reserved.
          </p>
          <p className="text-stone-700 text-[11px] font-light text-right leading-relaxed">
            This is a fictional demo website created for portfolio purposes only.{" "}
            <span className="text-stone-600">All content, projects, and contact details are simulated.</span>
            {" "}Designed &amp; developed by{" "}
            <span className="text-stone-500 font-medium">Santino Cozzi</span>.
          </p>
        </div>
      </div>
    </footer>
  )
}
