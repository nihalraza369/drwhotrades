import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Signals from '@/components/Signals'
import Courses from '@/components/Courses'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Signals />
      <Courses />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
