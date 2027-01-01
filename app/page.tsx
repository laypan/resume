'use client'
import { useLanguage } from '@/components/language-provider'
import Link from 'next/link'
import { experiences, skills, projects } from '@/lib/portfolio-data'
import { practiceProjects } from '@/lib/practice-projects'
import { WorkGrid } from '@/components/work-grid'
import { ContactForm } from '@/components/contact-form'
import { SiteHeader } from '@/components/site-header'

export default function Home() {
 const {t,locale}=useLanguage()
 const l=(zh:string,en:string)=>locale==='en'?en:zh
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
   <div className="section-heading"><div><p className="eyebrow"><span className="num">01</span> / SELECTED WORK</p><h2>Ideas turned<br/><em>into reality.</em></h2></div><div className="heading-side"><p>{t("每一個作品，都是設計與技術合作的成果。")}<br/>{l("從手刻 CSS 到 AI 輔助開發，涵蓋電商、線上教育與品牌官網。","From hand-coded CSS to AI-assisted development across commerce, education and brand websites.")}</p><span className="count-pill">{String(projects.length+practiceProjects.length).padStart(2,'0')} PROJECTS</span></div></div>
   <WorkGrid />
  </section>
  <section className="section about-section resume-about" id="about"><div className="shell resume-shell">
   <div className="resume-about-grid">
    <header className="resume-heading resume-about-heading"><p className="eyebrow"><span className="num">02</span> / WHO I AM</p><h2>{l('關於我','About me')}<span className="green-dot">.</span></h2><p className="resume-tagline">Design meets <em>logic.</em></p><div className="resume-about-stat"><strong>10<span>+</span></strong><span>{l('年前端與網頁設計經驗','Years in frontend & web design')}</span></div></header>
    <div className="resume-about-copy"><p className="intro-overline">HELLO, I'M RAY PAN.</p><h3>{t("我相信，好的網站不只是能運作，")}{locale==='en'?' ':''}{t("更要讓人願意使用。")}</h3><p>{t("擁有超過十年的前端開發與網頁設計經驗，曾參與大型跨境電商、金融服務及不同產業的網站製作。熟悉從需求溝通、視覺實作到長期維護的完整過程。")}</p><p>{t("現在持續學習 AI 應用與自動化技術，以既有前端專長為基礎，探索更有效率的產品開發方式。")}</p><div className="resume-principles">{["以使用者為中心","設計與工程並重","持續學習與進化"].map((v,i)=><div key={v}><b>0{i+1}</b><span>{t(v)}</span></div>)}</div></div>
   </div>
  </div></section>
  <section className="section expertise-section resume-expertise shell" id="expertise"><div className="resume-shell">
   <header className="resume-heading resume-heading-row"><div><p className="eyebrow"><span className="num">03</span> / MY TOOLKIT</p><h2>{l('專業技能','Technical skills')}<span className="green-dot">.</span></h2></div><p className="resume-tagline">Tools are good. <em>Thinking is better.</em></p></header>
   <div className="resume-skill-grid">{[
    {label:'DEVELOPMENT',title:'前端工程',description:'從響應式版面、功能實作到跨瀏覽器相容與維運。',tags:skills.filter(s=>!['WordPress','Figma'].includes(s))},
    {label:'DESIGN',title:'網頁設計',description:'兼顧資訊架構、視覺傳達及實際使用體驗。',tags:skills.filter(s=>['WordPress','Figma'].includes(s))},
    {label:'NEXT CHAPTER',title:'AI 應用',description:'整合 AI 輔助開發與自動化思維，持續延伸專業能力。',tags:['Next.js','TypeScript','Supabase','AI-Assisted Workflow']}
   ].map((group,i)=><article className="resume-skill-card" key={group.label}><p className="resume-skill-label">0{i+1} / {group.label}</p><h3>{t(group.title)}</h3><p className="resume-skill-description">{t(group.description)}</p><div className="resume-skill-tags">{group.tags.map(s=><span key={s}>{s}</span>)}</div></article>)}</div>
  </div></section>
  <section className="section journey-section resume-journey" id="experience"><div className="shell resume-shell">
   <header className="resume-heading resume-heading-row"><div><p className="eyebrow"><span className="num">04</span> / EXPERIENCE</p><h2>{l('工作經歷','Work experience')}<span className="green-dot">.</span></h2></div><p className="resume-tagline">Where I've <em>made an impact.</em></p></header>
   <div className="resume-timeline">{experiences.map((job,i)=><article className="resume-job" key={job.company}><div className="resume-job-time"><span className="resume-job-index" aria-hidden="true">0{i+1}</span><div><p>{t(job.period)}</p><span className="resume-tenure">{t(job.tenure)}</span></div></div><div className="resume-job-body"><p className="resume-job-role">{t(job.role)}</p><h3>{t(job.company).replace(/\n/g,' ')}</h3>{job.department&&<p className="resume-job-dept">{job.department}</p>}<p className="resume-job-description">{t(job.description)}</p></div></article>)}</div>
  </div></section>
  <section className="section contact-section compact-contact" id="contact">
   <div className="shell resume-shell">
    <div className="contact-layout">
     <header className="resume-heading contact-intro"><p className="eyebrow"><span className="num">05</span> / CONNECT</p><h2>{l('與我聯繫','Get in touch')}<span className="green-dot">.</span></h2><p className="resume-tagline">Let's make <em>it happen.</em></p><p className="contact-intro-copy">{t("有合作想法、工作機會，或只是想交流？")}<br/>{t("歡迎填寫表單或透過社群與我聯繫。")}</p></header>
     <div className="contact-form-panel"><ContactForm/></div>
     <div className="contact-social-panel"><h3>{l('社群與專業連結','Social & professional links')}</h3><div className="social-links">{[
      {name:'LinkedIn',href:'https://www.linkedin.com/in/laypan0310/',zh:'職涯與專業交流',en:'Professional network'},
      {name:'GitHub',href:'https://github.com/laypan',zh:'程式碼與開發作品',en:'Code & projects'},
      {name:'Instagram',href:'https://www.instagram.com/laypan0310/',zh:'生活與創作',en:'Life & creativity'},
      {name:'Facebook',href:'https://www.facebook.com/laypan.tw',zh:'社群交流',en:'Social network'}
     ].map(s=><a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name+' — '+l('在新分頁開啟','Opens in a new tab')}><div><strong>{s.name}</strong><small>{l(s.zh,s.en)}</small></div><span aria-hidden="true">↗</span></a>)}</div></div>
    </div>
    <footer className="footer-bottom"><span className="footer-mark">RP<span>_</span></span><span className="contact-copyright">© {new Date().getFullYear()} RAY PAN. BUILT BEYOND THE CODE.</span><a href="#top">{l('回到頂部','BACK TO TOP')} ↑</a></footer>
   </div>
  </section>
 </main>
}
