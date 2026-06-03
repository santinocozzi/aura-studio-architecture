"use client"

import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { ArrowDownRight } from "lucide-react"
import Image from "next/image"

const handleScroll = (href: string) => {
  const target = document.querySelector(href)
  if (target) target.scrollIntoView({ behavior: "smooth" })
}

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-stone-50 overflow-hidden flex items-center pt-20">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1c1917 1px, transparent 1px),
            linear-gradient(to bottom, #1c1917 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center min-h-[calc(100vh-80px)]">
          {/* Left column */}
          <div className="flex flex-col justify-center lg:py-20 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-8 font-medium">
                Architecture & Interior Design — Est. 2018
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[3.2rem] sm:text-[4rem] lg:text-[4.5rem] xl:text-[5.2rem] leading-[1.05] text-stone-900 mb-8 tracking-[-0.02em]"
            >
              Form,<br />
              <em className="not-italic text-stone-600">space,</em><br />
              and light.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-stone-500 text-[15px] leading-relaxed max-w-[380px] mb-12 font-light"
            >
              We design spaces that endure — where material honesty,
              structural clarity, and the quality of light shape
              environments of lasting significance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 items-start"
            >
              <button
                onClick={() => handleScroll("#contact")}
                className="group flex items-center gap-3 bg-stone-900 text-white px-8 py-4 text-[12px] tracking-[0.15em] uppercase font-medium hover:bg-stone-800 transition-all duration-300"
              >
                Begin a Project
                <ArrowDownRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-300"
                />
              </button>
              <button
                onClick={() => handleScroll("#portfolio")}
                className="flex items-center gap-3 text-stone-600 px-8 py-4 text-[12px] tracking-[0.15em] uppercase font-medium border border-stone-200 hover:border-stone-400 hover:text-stone-900 transition-all duration-300"
              >
                View Our Work
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex gap-10 mt-16 pt-10 border-t border-stone-100"
            >
              {[
                { value: "120+", label: "Projects Completed" },
                { value: "14", label: "Awards Won" },
                { value: "8", label: "Years of Practice" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl text-stone-900 font-light">{stat.value}</p>
                  <p className="text-[11px] tracking-[0.1em] uppercase text-stone-400 mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column - Image */}
          <div className="relative order-1 lg:order-2 h-[50vh] lg:h-screen">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              {/* Main image */}
              <div className="absolute inset-0 lg:inset-y-8 lg:right-0 lg:left-8 overflow-hidden">
                <Image
                  src="https://image.pollinations.ai/prompt/minimalist%20modern%20luxury%20residential%20architecture%20interior%20white%20walls%20concrete%20floor%20natural%20light%20elegant%20living%20room%20photography%20editorial?width=1200&height=1600&seed=101&nologo=true"
                  alt="Modern architectural interior with clean lines and natural light"
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent" />
              </div>

              {/* Floating project tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-12 -left-6 lg:bottom-20 lg:-left-8 bg-white shadow-xl px-6 py-4 z-10"
              >
                <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-1">Featured</p>
                <p className="font-serif text-stone-900 text-[15px]">Casa Meridian</p>
                <p className="text-[11px] text-stone-400 mt-0.5">Buenos Aires, 2024</p>
              </motion.div>

              {/* Decorative line */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ originY: 0 }}
                className="absolute -right-4 top-8 bottom-8 w-px bg-stone-200 hidden lg:block"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-stone-300 to-transparent"
        />
      </motion.div>
    </section>
  )
}
