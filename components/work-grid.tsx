'use client'
import {useLanguage} from '@/components/language-provider'
import {useState} from 'react'
import Link from 'next/link'
import {projects,categoryLabels,type ProjectCategory} from '@/lib/portfolio-data'
export function WorkGrid(){
 const {t,locale}=useLanguage()
 const l=(zh:string,en:string)=>locale==='en'?en:zh
 const [active,setActive]=useState<ProjectCategory|'all'>('all')
 const groups=[{id:'bibian' as const,title:l('比比昂時期作品','Bibian projects'),label:'CROSS-BORDER E-COMMERCE',description:l('跨境電商平台、購物頻道與日本拍賣服務。','Cross-border shopping platforms, shopping channels and Japanese auction services.')},{id:'corporate' as const,title:l('企業與品牌網站','Corporate & brand websites'),label:'BRAND & WEB',description:l('企業形象、個人品牌與各產業網站。','Corporate identity, personal brands and industry websites.')}]
 const filters=[{id:'all' as const,label:l('全部作品','All work')},...groups.map(g=>({id:g.id,label:g.title}))]
 const visible=groups.filter(g=>active==='all'||active===g.id)
 const count=projects.filter(p=>active==='all'||p.category===active).length
 return <><div className="work-filters" aria-label={l('篩選作品','Filter projects')}>{filters.map(f=><button type="button" key={f.id} className={active===f.id?'active':''} aria-pressed={active===f.id} onClick={()=>setActive(f.id)}>{f.label}</button>)}<span className="result-count" aria-live="polite">{l('顯示','SHOWING')} {String(count).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span></div>
 <div className="work-groups">{visible.map(g=>{const items=projects.filter(p=>p.category===g.id);return <section key={g.id} className={'work-group work-group-'+g.id} aria-labelledby={'work-heading-'+g.id}><header className="work-group-header"><div><p className="work-group-label">{g.label}</p><h3 id={'work-heading-'+g.id}>{g.title}</h3><p className="work-group-description">{g.description}</p></div><div className="work-group-meta">{g.id==='bibian'&&<span>2019.10 — 2026.02</span>}<strong>{items.length} {l('件作品','PROJECTS')}</strong></div></header><div className="project-grid">{items.map((project,index)=><Link href={'/portfolio/'+project.id} className="project-card" key={project.id}><div className="project-visual"><img src={project.image} loading="lazy" alt={t(project.title)} className={project.imageFit==='contain'?'contain':''}/><span className="project-hover">{l('查看作品','VIEW CASE STUDY')} ↗</span><span className="visual-corner">↗</span></div><div className="project-info"><div className="project-topline"><span>{t(categoryLabels[project.category])}</span><span>{String(index+1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</span></div><h3>{t(project.title)}<span>↗</span></h3><p>{t(project.description)}</p>{project.role&&<div className="project-role">{l('專案角色 / ','Role / ')}{t(project.role)}</div>}<div className="project-tech">{project.tech.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-cta">{l('查看作品','VIEW CASE STUDY')} <span aria-hidden="true">↗</span></div></div></Link>)}</div></section>})}</div></>
}
