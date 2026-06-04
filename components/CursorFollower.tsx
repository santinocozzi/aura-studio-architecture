"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"

export default function CursorFollower() {
  const [mounted, setMounted] = useState(false)
  const [hovered, setHovered] = useState(false)

  // Position coordinates of mouse cursor
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // Spring settings for organic physics lag effect
  const springConfig = { damping: 35, stiffness: 400, mass: 0.3 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    setTimeout(() => setMounted(true), 0)

    const moveCursor = (e: MouseEvent) => {
      // Offset by half of circle width (e.g. 16px for a 32px circle) to center it on pointer
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)

      // Detect if mouse cursor is over any interactive element
      const target = e.target as HTMLElement
      if (target) {
        const isInteractive = 
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') || 
          target.classList.contains('cursor-pointer') ||
          target.closest('.cursor-pointer')
        
        setHovered(!!isInteractive)
      }
    }

    window.addEventListener("mousemove", moveCursor)
    return () => {
      window.removeEventListener("mousemove", moveCursor)
    }
  }, [cursorX, cursorY])

  if (!mounted) return null

  return (
    <motion.div
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
      }}
      animate={{
        scale: hovered ? 1.5 : 1,
        backgroundColor: hovered ? "rgba(120, 113, 108, 0.15)" : "rgba(120, 113, 108, 0.04)",
        borderColor: hovered ? "rgba(120, 113, 108, 0.6)" : "rgba(120, 113, 108, 0.25)",
      }}
      transition={{ type: "tween", ease: "easeOut", duration: 0.2 }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-stone-500/25 pointer-events-none z-[9999] hidden md:block"
    />
  )
}
