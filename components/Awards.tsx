"use client"

import { motion } from "motion/react"

const awardsList = [
  { year: "2024", award: "RIBA International Prize", project: "Casa Meridian", status: "Shortlisted" },
  { year: "2023", award: "Bienal de Arquitectura de Buenos Aires", project: "Villa Serena", status: "Gold Medal" },
  { year: "2023", award: "Premio SCA-CPAU", project: "Estudio Palermo", status: "First Prize" },
  { year: "2022", award: "Mies Crown Hall Americas Prize (MCHAP)", project: "Lumen Gallery", status: "Nominee" },
  { year: "2021", award: "ArchDaily Building of the Year", project: "Haus Nordik", status: "Finalist" },
]

const pressLogos = [
  "ArchDaily", "AD Magazine", "El Croquis", "Dezeen", "Wallpaper*", "C3"
]

export default function Awards() {
  return (
    <section id="recognition" className="py-32 bg-stone-50 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-6 font-medium">
              Recognition
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-900 leading-[1.15] mb-6 tracking-[-0.01em]">
              Selected Awards &amp; Press
            </h2>
            <p className="text-stone-500 text-[14px] leading-relaxed font-light mb-8 max-w-[280px]">
              Our commitment to material honesty and architectural restraint has been recognized by leading institutions worldwide.
            </p>
            
            {/* Press List */}
            <div className="pt-8 border-t border-stone-200/60">
              <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-4">
                Featured In
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {pressLogos.map((press) => (
                  <span 
                    key={press} 
                    className="text-[13px] text-stone-400 font-serif italic hover:text-stone-900 transition-colors duration-300 cursor-default"
                  >
                    {press}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Table */}
          <div className="lg:col-span-8 lg:pl-12">
            <div className="flex flex-col">
              {/* Header row - Desktop Only */}
              <div className="hidden md:grid grid-cols-12 py-4 border-b border-stone-200 text-[10px] tracking-[0.25em] uppercase text-stone-400 font-medium">
                <div className="col-span-2">Year</div>
                <div className="col-span-5">Award / Institution</div>
                <div className="col-span-3">Project</div>
                <div className="col-span-2 text-right">Result</div>
              </div>

              {/* Awards rows */}
              {awardsList.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="py-6 border-b border-stone-100 hover:bg-stone-100/40 px-2 -mx-2 transition-all duration-300 group"
                >
                  {/* Desktop Layout */}
                  <div className="hidden md:grid grid-cols-12 items-center w-full">
                    <div className="col-span-2 text-[13px] text-stone-400 font-light group-hover:text-stone-900 transition-colors duration-300">
                      {item.year}
                    </div>
                    <div className="col-span-5 text-[14px] font-medium text-stone-800 group-hover:text-stone-900 transition-colors duration-300">
                      {item.award}
                    </div>
                    <div className="col-span-3 text-[13px] text-stone-500 font-light italic group-hover:text-stone-900 transition-colors duration-300">
                      {item.project}
                    </div>
                    <div className="col-span-2 text-right text-[11px] tracking-[0.1em] uppercase text-stone-400 font-medium group-hover:text-stone-950 transition-colors duration-300">
                      {item.status}
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <div className="flex flex-col gap-1.5 md:hidden">
                    <div className="flex justify-between items-center text-[10px] tracking-[0.15em] uppercase text-stone-400 font-medium">
                      <span>{item.year}</span>
                      <span className="text-stone-800 font-semibold">{item.status}</span>
                    </div>
                    <div className="text-[14px] font-medium text-stone-800 leading-snug">
                      {item.award}
                    </div>
                    <div className="text-[12px] text-stone-500 font-light italic">
                      {item.project}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
