import { CaseContent } from '@/components/case-content'
import { notFound } from 'next/navigation'
import { projects, categoryLabels } from '@/lib/portfolio-data'
import { SiteHeader } from '@/components/site-header'
import { CaseGallery } from '@/components/case-gallery'
export function generateStaticParams(){return projects.map(p=>({id:p.id}))}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;const p=projects.find(x=>x.id===id);return {title:p?p.title+' | Ray Pan':'Project Not Found | Ray Pan',description:p?.description}}
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const i=projects.findIndex(p=>p.id===id);if(i<0)notFound();const p=projects[i];const next=projects[(i+1)%projects.length];const gallery=Array.from(new Set([p.image,...(p.gallery||[])]));return <CaseContent id={id}/>}