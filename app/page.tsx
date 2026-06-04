import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Portfolio from "@/components/Portfolio"
import Awards from "@/components/Awards"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="flex flex-col w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Awards />
      <Contact />
      <Footer />
    </main>
  )
}
