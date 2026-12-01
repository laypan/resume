import type { Metadata } from 'next'
import { CaseContent } from '@/components/case-content'
import { notFound } from 'next/navigation'
import { projects, categoryLabels } from '@/lib/portfolio-data'
import { SiteHeader } from '@/components/site-header'
import { CaseGallery } from '@/components/case-gallery'
export function generateStaticParams(){return projects.map(p=>({id:p.id}))}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
 const {id}=await params
 const p=projects.find(x=>x.id===id)
 if(!p)return {title:'Project Not Found | Ray Pan',robots:{index:false,follow:false}}
 const title=p.title+' | Ray Pan'
 const url='/portfolio/'+p.id
 const image={url:p.image,alt:p.title+' — 專案畫面'}
 return {title,description:p.description,alternates:{canonical:url},openGraph:{title,description:p.description,url,type:'website',locale:'zh_TW',siteName:'Ray Pan Portfolio',images:[image]},twitter:{card:'summary_large_image',title,description:p.description,images:[image]}}
}
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const i=projects.findIndex(p=>p.id===id);if(i<0)notFound();const p=projects[i];const next=projects[(i+1)%projects.length];const gallery=Array.from(new Set([p.image,...(p.gallery||[])]));return <CaseContent id={id}/>}