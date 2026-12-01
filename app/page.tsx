import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Experience } from '@/components/experience'
import { Portfolio } from '@/components/portfolio'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
      </main>
      <footer className="border-t border-border bg-primary py-8 text-center text-primary-foreground">
        <p className="text-sm text-primary-foreground/80">
          © {new Date().getFullYear()} Ray Pan · 前端網頁設計師／前端工程師
        </p>
      </footer>
    </>
  )
}
