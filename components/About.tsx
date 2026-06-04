"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { GradientHeading } from "@/components/ui/gradient-heading"

const services = [
  { title: "Residential Design", description: "Private homes, villas, and apartments of exceptional quality." },
  { title: "Commercial Spaces", description: "Offices, hospitality, and retail environments that inspire." },
  { title: "Interior Architecture", description: "Complete interior environments from concept to completion." },
  { title: "Master Planning", description: "Urban and landscape frameworks for lasting communities." },
]

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {

  return (
    <>
      {/* Services Section */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-6 font-medium">
              What We Do
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimatedSection delay={0.1}>
              <GradientHeading
                variant="stone"
                size="xl"
                weight="semi"
                className="font-serif"
                asChild
              >
                <h2>
                  Architecture is the art of shaping human experience.
                </h2>
              </GradientHeading>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid sm:grid-cols-2 gap-8 pt-2">
                {services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="group"
                  >
                    <div className="w-8 h-px bg-stone-300 mb-5 group-hover:w-14 transition-all duration-500" />
                    <h3 className="font-medium text-stone-900 mb-2 text-[15px]">{service.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed font-light">{service.description}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-32 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            {/* Left image column */}
            <div className="lg:col-span-5">
              <AnimatedSection>
                <div className="relative">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <Image
                      src="/images/about.png"
                      alt="Architectural detail with natural materials"
                      fill
                      className="object-cover"
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                  {/* Decorative offset border */}
                  <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-stone-200 -z-10" />

                  {/* Quote overlay */}
                  <div className="absolute -bottom-8 -left-4 bg-stone-900 text-white p-6 max-w-[220px]">
                    <p className="font-serif text-[13px] leading-relaxed italic text-stone-300">
                      &ldquo;Less, but better — the simplest ideas create the most meaningful spaces.&rdquo;
                    </p>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-stone-500 mt-3 font-medium">
                      — Studio Manifesto
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right text column */}
            <div className="lg:col-span-7 lg:pl-16 pt-8 lg:pt-16">
              <AnimatedSection delay={0.15}>
                <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-8 font-medium">
                  Our Philosophy
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-stone-900 leading-[1.15] mb-10 tracking-[-0.01em]">
                  We believe in the enduring power of restraint.
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.25}>
                <p className="text-stone-500 leading-relaxed mb-6 font-light text-[15px]">
                  At Aura Studio, we approach every project as an act of
                  careful listening. Before a single line is drawn, we study
                  the site, understand the light, and deeply engage with the
                  people who will inhabit the space. This rigor forms the
                  foundation of everything we create.
                </p>
                <p className="text-stone-500 leading-relaxed mb-12 font-light text-[15px]">
                  Our work is defined by material honesty — we do not hide
                  structure, nor do we ornament for its own sake. We believe
                  that beauty emerges from the precise alignment of form,
                  program, and context. Every project we undertake is an
                  opportunity to contribute something of lasting value to its
                  environment and to the culture at large.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.35}>
                <div className="grid grid-cols-3 gap-6 pt-10 border-t border-stone-100">
                  {[
                    { value: "Buenos Aires", label: "Founded" },
                    { value: "4 Countries", label: "Active Projects" },
                    { value: "RIBA Certified", label: "Accreditation" },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="font-serif text-stone-900 text-[15px] font-medium">{item.value}</p>
                      <p className="text-[11px] tracking-[0.1em] uppercase text-stone-400 mt-1 font-medium">{item.label}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-20">
            <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-6 font-medium">
              Our Methodology
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-900 leading-[1.15] tracking-[-0.01em]">
              A path of precision, from<br />concept to hand-over.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Context & Analysis",
                desc: "We begin by analyzing the site's unique characteristics—understanding wind patterns, seasonal sunlight angles, views, and local building histories. This site analysis informs the initial placement and orientation of the project."
              },
              {
                step: "02",
                title: "Spatial Volumetrics",
                desc: "Using physical modeling and digital studies, we experiment with architectural massing. We focus on how shadows fall, how air moves through spaces, and how different room arrangements interact dynamically with the landscape."
              },
              {
                step: "03",
                title: "Materiality & Detail",
                desc: "We believe in structural clarity and material honesty. We define the concrete mixtures, selection of local timber species, and custom steel details early, ensuring every joint, corner, and texture contributes to the visual narrative."
              },
              {
                step: "04",
                title: "Craft & Construction",
                desc: "We work directly with master carpenters, stone masons, and structural engineers. Our architects supervise the construction process directly, ensuring that the precision of the paper plan is fully realized in physical form."
              }
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group relative border-l border-stone-200 pl-6 py-4 hover:border-stone-900 transition-colors duration-500"
              >
                <div className="text-[11px] tracking-[0.2em] font-serif text-stone-400 group-hover:text-stone-900 transition-colors duration-500 mb-6">
                  {item.step}
                </div>
                <h3 className="font-medium text-[16px] text-stone-900 mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-stone-500 text-[13px] leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
