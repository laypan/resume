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
      <footer id="contact" className="border-t border-border bg-background px-6 py-16 text-center text-foreground"><h2 className="text-3xl font-black">Let’s connect.</h2><div className="my-6 flex flex-wrap justify-center gap-6 text-primary">{[["Facebook","https://www.facebook.com/laypan.tw"],["Instagram","https://www.instagram.com/laypan0310/"],["LinkedIn","https://www.linkedin.com/in/laypan0310/"],["GitHub","https://github.com/laypan"]].map(([label,url])=><a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}</div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Ray Pan · 前端網頁設計師／前端工程師
        </p>
      </footer>
    </>
  )
}
