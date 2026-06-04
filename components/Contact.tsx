"use client"

import { useState, FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { MapPin, Mail, Phone, MessageCircle, CheckCircle } from "lucide-react"

interface FormData {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function ContactInfoItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-start gap-4 group">
      <div className="flex-shrink-0 w-10 h-10 border border-stone-200 flex items-center justify-center group-hover:border-stone-400 transition-colors duration-300 mt-0.5">
        <Icon size={15} className="text-stone-500" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-1">{label}</p>
        <p className="text-stone-700 text-[14px] font-light leading-relaxed">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
        {content}
      </a>
    )
  }
  return content
}

function SuccessMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center py-16 px-8 h-full min-h-[400px]"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="w-16 h-16 border border-stone-200 flex items-center justify-center mb-8"
      >
        <CheckCircle size={24} className="text-stone-600" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 font-medium mb-4">
          Inquiry Received
        </p>
        <h3 className="font-serif text-2xl text-stone-900 mb-4 leading-tight">
          Thank you.
        </h3>
        <p className="text-stone-500 text-[14px] leading-relaxed font-light max-w-[300px]">
          Our team will review your architectural inquiry within 24 hours. We look forward to exploring this project with you.
        </p>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-16 h-px bg-stone-300 mt-10"
      />
    </motion.div>
  )
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = "Your name is required."
    if (!formData.email.trim()) {
      newErrors.email = "Your email is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address."
    }
    if (!formData.message.trim()) newErrors.message = "Please describe your project."
    else if (formData.message.trim().length < 20) newErrors.message = "Please provide more detail (min. 20 characters)."
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
      setErrors({})
    }, 1000)
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const inputClass = (hasError: boolean) =>
    `w-full bg-transparent border-b ${hasError ? "border-red-300" : "border-stone-200"} py-3 text-stone-800 text-[14px] font-light placeholder:text-stone-300 focus:outline-none focus:border-stone-600 transition-colors duration-300`

  return (
    <section id="contact" className="py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] tracking-[0.3em] uppercase text-stone-400 mb-4 font-medium"
          >
            Get in Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl lg:text-4xl text-stone-900 tracking-[-0.01em] max-w-xl"
          >
            Let&apos;s begin a conversation about your next space.
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-8 mb-14">
              <ContactInfoItem
                icon={MapPin}
                label="Studio"
                value={"Thames 2142, Piso 3\nPalermo Soho, Buenos Aires\nC1425 Argentina"}
              />
              <ContactInfoItem
                icon={Mail}
                label="Email"
                value="hola@aurastudio.ar"
                href="mailto:hola@aurastudio.ar"
              />
              <ContactInfoItem
                icon={Phone}
                label="Phone"
                value="+54 11 4832 7900"
                href="tel:+541148327900"
              />
              <ContactInfoItem
                icon={MessageCircle}
                label="WhatsApp"
                value="Message us directly for a faster response"
                href="https://wa.me/5491155550100?text=Hi%2C%20I%20would%20like%20to%20discuss%20an%20architectural%20project%20with%20Aura%20Studio."
              />
            </div>

            {/* Office hours */}
            <div className="border-t border-stone-100 pt-8">
              <p className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-medium mb-4">
                Studio Hours
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { days: "Monday – Friday", hours: "9:00 – 18:30" },
                  { days: "Saturday", hours: "10:00 – 14:00 (by appointment)" },
                  { days: "Sunday", hours: "Closed" },
                ].map((item) => (
                  <div key={item.days} className="flex justify-between items-center py-2 border-b border-stone-50">
                    <span className="text-[13px] text-stone-600 font-light">{item.days}</span>
                    <span className="text-[13px] text-stone-400 font-light">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp button */}
            <div className="mt-10">
              <a
                href="https://wa.me/5491155550100?text=Hi%2C%20I%20would%20like%20to%20discuss%20an%20architectural%20project%20with%20Aura%20Studio."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium hover:bg-[#20b858] transition-colors duration-300"
              >
                <MessageCircle size={15} strokeWidth={2} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <SuccessMessage key="success" />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-8"
                >
                  <p className="text-[11px] tracking-[0.3em] uppercase text-stone-400 font-medium">
                    Project Inquiry
                  </p>

                  {/* Name */}
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-3">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Your full name"
                      className={inputClass(!!errors.name)}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-[11px] mt-2 font-light">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-3">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="your@email.com"
                      className={inputClass(!!errors.email)}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-[11px] mt-2 font-light">{errors.email}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-stone-400 font-medium mb-3">
                      Project Description
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your project — type, scale, location, budget range, and any other relevant details…"
                      rows={5}
                      className={`${inputClass(!!errors.message)} resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-400 text-[11px] mt-2 font-light">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="text-stone-300 text-[11px] font-light">
                      We respond within 24 hours.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-3 bg-stone-900 text-white px-8 py-4 text-[12px] tracking-[0.15em] uppercase font-medium hover:bg-stone-800 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-3 h-3 border border-white/40 border-t-white rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        "Send Inquiry"
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
