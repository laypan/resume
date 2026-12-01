'use client'
import { useLanguage } from '@/components/language-provider'
import Link from 'next/link'
import { experiences, skills, projects } from '@/lib/portfolio-data'
import { WorkGrid } from '@/components/work-grid'
import { ContactForm } from '@/components/contact-form'
import { SiteHeader } from '@/components/site-header'

export default function Home() {
 const {t}=useLanguage()
 return <main id="top" className="portfolio-site">
  <SiteHeader />
  <section className="hero" aria-labelledby="hero-title">
   <div className="hero-media" aria-hidden="true"><img src="/images/ray-portrait.webp" alt="" /></div>
   <div className="hero-photo-vignette" aria-hidden="true"/>
   <div className="hero-corner hero-corner-top" aria-hidden="true"/>
   <div className="hero-corner hero-corner-bottom" aria-hidden="true"/>
   <div className="hero-inner shell">
    <div className="hero-copy">
     <p className="code-label">&lt; Ray Pan /&gt;<span className="cursor">_</span></p>
     <h1 id="hero-title"><span>BEYOND</span><span className="accent-line">THE CODE<span className="period">.</span></span></h1>
     <p className="hero-name">{t('潘俊宇')} <span>Ray Pan</span></p>
     <p className="hero-role">前端開發 <span>×</span> 網頁設計 <span>×</span> AI 應用</p>
     <p className="hero-description">{t("10+ 年實戰經驗，從跨境電商到金融服務，")}<br className="desktop-only"/>{t("持續運用技術與 AI 打造更好的數位體驗。")}</p>
     <div className="hero-stats" aria-label="專業概覽">
      <div className="stat"><span className="stat-symbol" aria-hidden="true">&lt;/&gt;</span><strong>10<span>+</span></strong><small>{t("年前端實戰經驗")}</small></div>
      <div className="stat"><span className="stat-symbol" aria-hidden="true">◇</span><strong>02</strong><small>{t("電商 × 金融產業")}</small></div>
      <div className="stat"><span className="stat-symbol stat-ai" aria-hidden="true">✳</span><strong>AI</strong><small>{t("持續進化的方向")}</small></div>
     </div>
     <div className="hero-actions"><a href="#projects" className="button-primary">探索作品 <span>↗</span></a><a href="#about" className="text-link">認識 Ray <span>↘</span></a></div>
    </div>
    <div className="hero-bottom-tag"><span>// Frontend Developer</span> / Web Designer / AI Explorer</div>
   </div>
   <a className="hero-scroll" href="#projects" aria-label="向下捲動探索作品">SCROLL TO EXPLORE <span>↓</span></a>
  </section>
  <div className="ticker" aria-hidden="true"><div>CREATIVE DEVELOPMENT <span>✳</span> FRONTEND ENGINEERING <span>✳</span> DESIGN THINKING <span>✳</span> AI APPLICATIONS <span>✳</span></div></div>
  <section className="section projects-section shell" id="projects">
   <div className="section-heading"><div><p className="eyebrow"><span className="num">01</span> / SELECTED WORK</p><h2>Ideas turned<br/><em>into reality.</em></h2></div><div className="heading-side"><p>{t("每一個作品，都是設計與技術合作的成果。")}<br/>{t("從大型跨境服務到金融與企業品牌網站。")}</p><span className="count-pill">{String(projects.length).padStart(2,'0')} PROJECTS</span></div></div>
   <WorkGrid />
  </section>
  <section className="section about-section" id="about"><div className="shell about-layout">
   <div className="about-title"><p className="eyebrow"><span className="num">02</span> / WHO I AM</p><h2>DESIGN<br/><em>MEETS</em><br/>LOGIC.</h2><div className="about-outline">RP_</div></div>
   <div className="about-content"><p className="intro-overline">HELLO, I'M RAY PAN.</p><h3>{t("我相信，好的網站不只是能運作，")}<br/>{t("更要讓人願意使用。")}</h3><p>{t("擁有超過十年的前端開發與網頁設計經驗，曾參與大型跨境電商、金融服務及不同產業的網站製作。熟悉從需求溝通、視覺實作到長期維護的完整過程。")}</p><p>{t("現在持續學習 AI 應用與自動化技術，以既有前端專長為基礎，探索更有效率的產品開發方式。")}</p><div className="principles"><div><b>01</b><span>{t("以使用者為中心")}</span></div><div><b>02</b><span>{t("設計與工程並重")}</span></div><div><b>03</b><span>{t("持續學習與進化")}</span></div></div></div>
  </div></section>
  <section className="section expertise-section shell" id="expertise"><div className="section-heading"><div><p className="eyebrow"><span className="num">03</span> / MY TOOLKIT</p><h2>Tools are good.<br/><em>Thinking is better.</em></h2></div></div><div className="expertise-layout"><div className="expertise-categories"><article><span>01 / DEVELOPMENT</span><h3>{t("前端工程")}</h3><p>{t("從響應式版面、功能實作到跨瀏覽器相容與維運。")}</p></article><article><span>02 / DESIGN</span><h3>{t("網頁設計")}</h3><p>{t("兼顧資訊架構、視覺傳達及實際使用體驗。")}</p></article><article><span>03 / NEXT CHAPTER</span><h3>{t("AI 應用")}</h3><p>{t("整合 AI 輔助開發與自動化思維，持續延伸專業能力。")}</p></article></div><div className="skill-cloud">{[...skills,'Next.js','TypeScript','Supabase','AI-Assisted Workflow'].map((skill,i)=><span key={skill} className={i%5===0?'hot':''}>{skill}</span>)}</div></div></section>
  <section className="section journey-section" id="experience"><div className="shell"><div className="section-heading"><div><p className="eyebrow"><span className="num">04</span> / EXPERIENCE</p><h2>Where I've<br/><em>made an impact.</em></h2></div></div><div className="career-list">{experiences.map((job,i)=><article className="career-item" key={t(job.company)}><span className="career-index">0{i+1}</span><div><p className="career-meta">{t(job.period)} <span>· {t(job.tenure)}</span></p><h3>{t(job.company)}</h3><p className="career-position">{t(job.role)}</p><p className="career-description">{t(job.description)}</p></div><span className="career-arrow" aria-hidden="true">↗</span></article>)}</div></div></section>
  <section className="section contact-section" id="contact"><div className="shell"><p className="eyebrow"><span className="num">05</span> / CONNECT</p><h2>LET'S MAKE<br/><em>IT HAPPEN.</em></h2><p>{t("有合作想法、工作機會，或只是想交流？")}<br/>{t("歡迎填寫表單或透過社群與我聯繫。")}</p><ContactForm/><div className="social-links"><a href="https://www.linkedin.com/in/laypan0310/" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a><a href="https://github.com/laypan" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a><a href="https://www.instagram.com/laypan0310/" target="_blank" rel="noopener noreferrer">Instagram <span>↗</span></a><a href="https://www.facebook.com/laypan.tw" target="_blank" rel="noopener noreferrer">Facebook <span>↗</span></a></div><div className="footer-bottom"><span className="footer-mark">RP<span>_</span></span><span>© {new Date().getFullYear()} RAY PAN. BUILT BEYOND THE CODE.</span><a href="#top">BACK TO TOP ↑</a></div></div></section>
 </main>
}