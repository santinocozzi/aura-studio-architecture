"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

interface Project {
  id: string
  name: string
  category: string
  location: string
  year: string
  image: string
  span: string
}

const projects: Project[] = [
  {
    id: "01",
    name: "Casa Meridian",
    category: "Residential",
    location: "Buenos Aires, AR",
    year: "2024",
    image: "https://image.pollinations.ai/prompt/luxury%20modern%20residential%20house%20architecture%20exterior%20white%20clean%20lines%20minimalist%20pool%20Buenos%20Aires%20photography%20editorial?width=900&height=700&seed=301&nologo=true",
    span: "col-span-1 row-span-2",
  },
  {
    id: "02",
    name: "Volta Office HQ",
    category: "Commercial",
    location: "São Paulo, BR",
    year: "2024",
    image: "https://image.pollinations.ai/prompt/modern%20minimalist%20office%20interior%20open%20plan%20concrete%20glass%20natural%20light%20corporate%20architecture%20photography?width=900&height=500&seed=302&nologo=true",
    span: "col-span-1 row-span-1",
  },
  {
    id: "03",
    name: "Villa Serena",
    category: "Residential",
    location: "Mendoza, AR",
    year: "2023",
    image: "https://image.pollinations.ai/prompt/modern%20luxury%20villa%20exterior%20architecture%20mountains%20Andes%20infinity%20pool%20stone%20wood%20minimalist%20photography?width=900&height=500&seed=303&nologo=true",
    span: "col-span-1 row-span-1",
  },
  {
    id: "04",
    name: "Lumen Gallery",
    category: "Cultural",
    location: "Montevideo, UY",
    year: "2023",
    image: "https://image.pollinations.ai/prompt/minimalist%20art%20gallery%20interior%20white%20walls%20natural%20zenithal%20light%20exhibition%20space%20contemporary%20architecture%20photography?width=1200&height=500&seed=304&nologo=true",
    span: "col-span-2 row-span-1",
  },
  {
    id: "05",
    name: "Haus Nordik",
    category: "Residential",
    location: "Santiago, CL",
    year: "2022",
    image: "https://image.pollinations.ai/prompt/scandinavian%20modern%20house%20exterior%20architecture%20dark%20wood%20concrete%20minimalist%20forest%20photography%20editorial?width=900&height=500&seed=305&nologo=true",
    span: "col-span-1 row-span-1",
  },
  {
    id: "06",
    name: "Estudio Palermo",
    category: "Interior",
    location: "Buenos Aires, AR",
    year: "2022",
    image: "https://image.pollinations.ai/prompt/elegant%20apartment%20interior%20design%20minimalist%20warm%20tones%20natural%20light%20linen%20wood%20details%20Buenos%20Aires%20photography?width=900&height=500&seed=306&nologo=true",
    span: "col-span-1 row-span-1",
  },
]

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className={`relative overflow-hidden bg-stone-100 ${project.span} cursor-pointer group`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image */}
      <div className="absolute inset-0">
        <Image
          src={project.image}
          alt={project.name}
          fill
          unoptimized
          className={`object-cover transition-transform duration-700 ease-out ${hovered ? "scale-105" : "scale-100"}`}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Permanent subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/10 to-transparent" />

      {/* Project number — always visible */}
      <div className="absolute top-5 left-5 z-10">
        <span className="text-[11px] tracking-[0.2em] text-white/60 font-medium">{project.id}</span>
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-stone-900/75 z-10"
          />
        )}
      </AnimatePresence>

      {/* Bottom info — always visible name, more detail on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mb-3"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-medium bg-white/10 px-2.5 py-1">
                  {project.category}
                </span>
              </div>
              <p className="text-white/70 text-[12px] font-light">{project.location} &bull; {project.year}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end justify-between">
          <h3 className="font-serif text-white text-xl leading-tight">{project.name}</h3>
          <motion.div
            animate={{ scale: hovered ? 1 : 0.8, opacity: hovered ? 1 : 0.5 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 ml-4"
          >
            <div className="w-9 h-9 border border-white/40 flex items-center justify-center">
              <ArrowUpRight size={14} className="text-white" />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-4 font-medium"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl lg:text-4xl text-stone-900 tracking-[-0.01em]"
            >
              Projects that define<br className="hidden sm:block" /> our approach.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-stone-400 text-[13px] tracking-[0.05em] font-light max-w-[220px] text-right hidden sm:block"
          >
            120+ completed projects across residential, commercial, and cultural typologies.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 auto-rows-[240px] lg:auto-rows-[280px]">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 text-center"
        >
          <p className="text-stone-400 text-[13px] font-light mb-5">
            Each project is a collaboration shaped by place, purpose, and people.
          </p>
          <button className="text-[12px] tracking-[0.15em] uppercase border border-stone-200 px-8 py-3.5 text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-all duration-300 font-medium">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  )
}
