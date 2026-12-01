'use client'
import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { SiteHeader } from '@/components/site-header'
import { CaseGallery } from '@/components/case-gallery'
import { projects, categoryLabels } from '@/lib/portfolio-data'

export function CaseContent({id}:{id:string}){
 const {t,locale}=useLanguage()
 const l=(zh:string,en:string)=>locale==='en'?en:zh
 const i=projects.findIndex(p=>p.id===id)
 const p=projects[i]
 const next=projects[(i+1)%projects.length]
 const prev=projects[(i-1+projects.length)%projects.length]
 const gallery=Array.from(new Set([p.image,...(p.gallery||[])]))
 const title=t(p.title)
 return <main className="portfolio-site case-study">
  <SiteHeader/>
  <div className="case-reader shell">
   <nav className="case-breadcrumb" aria-label={l('麵包屑','Breadcrumb')}><Link href="/#projects">{l('作品集','Selected work')}</Link><span aria-hidden="true">/</span><span>{title}</span></nav>
   <header className="case-reader-hero">
    <div className="case-reader-heading"><p className="eyebrow"><span className="num">{String(i+1).padStart(2,'0')}</span> / CASE STUDY</p><h1>{title}</h1><p className="case-reader-lead">{t(p.description)}</p>
    <div className="case-reader-actions"><a href="#case-overview" className="button-primary">{l('專案介紹','Project overview')} <span aria-hidden="true">↓</span></a>{p.link&&<a href={p.link} target="_blank" rel="noopener noreferrer" className="case-external">{l('前往專案網站','Visit website')} <span aria-hidden="true">↗</span></a>}</div></div>
    <aside className="case-facts" aria-label={l('專案資訊','Project details')}><dl><div><dt>{l('專案角色','Role')}</dt><dd>{t(p.role||'Frontend / Web Design')}</dd></div><div><dt>{l('作品分類','Category')}</dt><dd>{t(categoryLabels[p.category])}</dd></div>{p.year&&<div><dt>{l('年份','Year')}</dt><dd>{p.year}</dd></div>}<div><dt>{l('使用技術','Technologies')}</dt><dd className="case-reader-tags">{p.tech.map(s=><span key={s}>{s}</span>)}</dd></div></dl></aside>
   </header>
   <figure className="case-reader-cover"><img src={p.image} alt={title} fetchPriority="high"/><figcaption>{l('專案主畫面','Project preview')} <a href="#case-gallery">{l('查看所有截圖','View all screenshots')} ↘</a></figcaption></figure>
   <div className="case-reader-layout">
    <aside className="case-toc"><nav aria-label={l('本頁目錄','On this page')}><p>{l('本頁目錄','ON THIS PAGE')}</p><a href="#case-overview"><span>01</span>{l('專案概述','Overview')}</a><a href="#case-highlights"><span>02</span>{l('開發重點','Highlights')}</a><a href="#case-gallery"><span>03</span>{l('作品展示','Gallery')}</a></nav></aside>
    <div className="case-reader-body">
     <section id="case-overview" className="case-reader-section"><p className="eyebrow"><span className="num">01</span> / OVERVIEW</p><h2>{l('專案概述','Project overview')}</h2><p className="case-reader-prose">{t(p.overview||p.description)}</p></section>
     <section id="case-highlights" className="case-reader-section"><p className="eyebrow"><span className="num">02</span> / HIGHLIGHTS</p><h2>{l('開發重點','Development highlights')}</h2><ol className="case-reader-highlights">{(p.highlights||[]).map((h,index)=><li key={h}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><p>{t(h)}</p></li>)}</ol></section>
     <section id="case-gallery" className="case-reader-section"><p className="eyebrow"><span className="num">03</span> / VISUAL GALLERY</p><h2>{l('作品畫面展示','Project gallery')}</h2><p className="case-gallery-help">{l('點擊截圖可放大，長版畫面可上下捲動。','Select a screenshot to enlarge it. Scroll to explore long pages.')}</p><CaseGallery images={gallery} title={title}/></section>
    </div>
   </div>
   <nav className="case-reader-pagination" aria-label={l('其他作品','More projects')}><Link href={'/portfolio/'+prev.id}><small>← {l('上一個作品','Previous project')}</small><strong>{t(prev.title)}</strong></Link><Link href={'/portfolio/'+next.id}><small>{l('下一個作品','Next project')} →</small><strong>{t(next.title)}</strong></Link></nav>
   <footer className="case-reader-footer"><Link href="/#projects">← {l('返回所有作品','All projects')}</Link><span>© {new Date().getFullYear()} RAY PAN</span></footer>
  </div>
 </main>
}
