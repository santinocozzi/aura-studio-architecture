"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import Image from "next/image"
import { ArrowUpRight, X, ArrowDownRight, Maximize2 } from "lucide-react"

interface Project {
  id: string
  name: string
  category: string
  location: string
  year: string
  image: string
  span: string
  area: string
  materials: string
  concept: string
  client: string
}

const projects: Project[] = [
  {
    id: "01",
    name: "Casa Meridian",
    category: "Residential",
    location: "Buenos Aires, AR",
    year: "2024",
    image: "/images/project-meridian.png",
    span: "col-span-1 md:col-span-2 lg:col-span-1 lg:row-span-2 h-[300px] md:h-[400px] lg:h-auto",
    area: "380 m²",
    materials: "Board-formed concrete, Travertine stone, White oak, Raw brass",
    concept: "Casa Meridian is structured around a series of raw concrete volumes that frame the transit of the sun. Deep overhangs protect the double-glazed facades, while a central open courtyard acts as a thermal regulator, creating a calm and contemplative living experience.",
    client: "Private Client",
  },
  {
    id: "02",
    name: "Volta Office HQ",
    category: "Commercial",
    location: "São Paulo, BR",
    year: "2024",
    image: "/images/project-volta.png",
    span: "col-span-1 h-[280px] lg:h-auto",
    area: "1,200 m²",
    materials: "Polished concrete, Structural steel, Acoustical pine panels, Structural glass",
    concept: "An open-plan workspace designed around light-wells that bring natural illumination deep into the floor plates. Material textures are kept raw, celebrating structural honesty and exposing active climate systems to highlight industrial elegance.",
    client: "Volta Group",
  },
  {
    id: "03",
    name: "Villa Serena",
    category: "Residential",
    location: "Mendoza, AR",
    year: "2023",
    image: "/images/project-serena.png",
    span: "col-span-1 h-[280px] lg:h-auto",
    area: "420 m²",
    materials: "Local volcanic stone, Cedar cladding, Terrazzo floors, Blackened steel",
    concept: "Nestled in the foothills of the Andes, Villa Serena mimics the site's geology. Its low profile and native stone facade integrate into the landscape, while panoramic windows offer framing views of the mountain peaks.",
    client: "Serena Holdings",
  },
  {
    id: "04",
    name: "Lumen Gallery",
    category: "Cultural",
    location: "Montevideo, UY",
    year: "2023",
    image: "/images/project-lumen.png",
    span: "col-span-1 md:col-span-2 lg:col-span-2 h-[280px] lg:h-auto",
    area: "850 m²",
    materials: "Stucco plaster, Microcement floors, Skylights, Translucent glass panels",
    concept: "A sanctuary for contemporary art designed around zenithal light. Curved ceilings distribute natural light evenly across exhibition walls, creating a shadowless, contemplative space that adapts to different artistic media.",
    client: "Lumen Foundation",
  },
  {
    id: "05",
    name: "Haus Nordik",
    category: "Residential",
    location: "Santiago, CL",
    year: "2022",
    image: "/images/project-nordik.png",
    span: "col-span-1 h-[280px] lg:h-auto",
    area: "290 m²",
    materials: "Charred pine (Shou Sugi Ban), Board-formed concrete, Wool insulation, Slate tiles",
    concept: "Positioned in a dense forest, Haus Nordik features a dark wood shell that protects a warm, light-filled interior. The layout wraps around a central fireplace, offering a cozy retreat with minimal ecological footprint.",
    client: "Private Client",
  },
  {
    id: "06",
    name: "Estudio Palermo",
    category: "Interior",
    location: "Buenos Aires, AR",
    year: "2022",
    image: "/images/project-palermo.png",
    span: "col-span-1 h-[280px] lg:h-auto",
    area: "110 m²",
    materials: "Recycled brick, Brushed steel, Belgian linen, Light oak woodwork",
    concept: "A compact apartment conversion that maximizes space through custom cabinetry and movable walls. The warm, tactile palette combines local brickwork with soft textiles to form an urban oasis.",
    client: "Private Client",
  },
]

function ProjectCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className={`relative overflow-hidden bg-stone-100 ${project.span} cursor-pointer group`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onSelect}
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
      <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
        <span className="text-[11px] tracking-[0.2em] text-white/70 font-medium">{project.id}</span>
        <span className="w-1.5 h-1.5 bg-white/40 rounded-full group-hover:bg-white group-hover:scale-125 transition-all duration-300" />
      </div>

      {/* Fullscreen indicator */}
      <div className="absolute top-5 right-5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-8 h-8 border border-white/20 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center rounded-full text-white hover:bg-white hover:text-stone-950 transition-colors duration-300">
          <Maximize2 size={12} />
        </div>
      </div>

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
                <span className="text-[10px] tracking-[0.2em] uppercase text-white font-medium bg-stone-900/40 backdrop-blur-sm border border-white/10 px-2.5 py-1">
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="portfolio" className="py-32 bg-white relative">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onSelect={() => setSelectedProject(project)} 
            />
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
          <button 
            onClick={() => {
              const target = document.querySelector("#contact");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[12px] tracking-[0.15em] uppercase border border-stone-200 px-8 py-3.5 text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-all duration-300 font-medium"
          >
            View All Projects
          </button>
        </motion.div>
      </div>

      {/* Lightbox / Spec Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-end bg-stone-955/60 backdrop-blur-sm p-4 md:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ x: "100%", opacity: 0.5 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.5 }}
              transition={{ type: "spring", damping: 30, stiffness: 180 }}
              className="bg-stone-50 w-full max-w-4xl h-full flex flex-col md:flex-row shadow-2xl relative overflow-y-auto md:overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-30 w-10 h-10 border border-stone-200 bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-600 hover:text-stone-900 hover:border-stone-400 transition-all duration-300"
                aria-label="Close details"
              >
                <X size={18} strokeWidth={1.5} />
              </button>

              {/* Left Side: Large Visual */}
              <div className="relative w-full md:w-1/2 h-[350px] md:h-full flex-shrink-0 bg-stone-100">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-955/40 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-white/80 font-medium">
                    {selectedProject.category}
                  </span>
                  <h4 className="font-serif text-3xl text-white mt-2 leading-tight">
                    {selectedProject.name}
                  </h4>
                </div>
              </div>

              {/* Right Side: Specifications & Concept */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between h-full overflow-y-auto bg-stone-50">
                <div className="pt-8 md:pt-0">
                  {/* Top tags */}
                  <div className="flex gap-4 mb-8">
                    <div>
                      <p className="text-[9px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-1">Location</p>
                      <p className="text-[13px] text-stone-800 font-medium">{selectedProject.location}</p>
                    </div>
                    <div className="border-l border-stone-200 pl-4">
                      <p className="text-[9px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-1">Year</p>
                      <p className="text-[13px] text-stone-800 font-medium">{selectedProject.year}</p>
                    </div>
                    <div className="border-l border-stone-200 pl-4">
                      <p className="text-[9px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-1">Client</p>
                      <p className="text-[13px] text-stone-800 font-medium">{selectedProject.client}</p>
                    </div>
                  </div>

                  {/* Concept description */}
                  <div className="mb-10">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-3">The Concept</p>
                    <p className="text-stone-600 text-[14px] leading-relaxed font-light">
                      {selectedProject.concept}
                    </p>
                  </div>

                  {/* Details table */}
                  <div className="border-t border-stone-200/80 pt-6">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-4">Technical Specs</p>
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between py-1 border-b border-stone-100">
                        <span className="text-[12px] text-stone-400 font-light">Built Area</span>
                        <span className="text-[13px] text-stone-800 font-medium">{selectedProject.area}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-stone-100">
                        <span className="text-[12px] text-stone-400 font-light">Scope</span>
                        <span className="text-[13px] text-stone-800 font-medium">Architecture, Interiors</span>
                      </div>
                      <div className="flex flex-col py-1">
                        <span className="text-[12px] text-stone-400 font-light mb-1">Primary Materials</span>
                        <span className="text-[13px] text-stone-700 leading-relaxed font-light">
                          {selectedProject.materials}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Inquiry CTA */}
                <div className="mt-12 pt-6 border-t border-stone-200">
                  <button 
                    onClick={() => {
                      setSelectedProject(null);
                      const target = document.querySelector("#contact");
                      if (target) target.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full flex items-center justify-center gap-3 bg-stone-900 text-white py-4 text-[12px] tracking-[0.15em] uppercase font-medium hover:bg-stone-800 transition-all duration-300"
                  >
                    Inquire About This Design
                    <ArrowDownRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
