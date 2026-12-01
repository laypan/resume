'use client'
import {useState,useEffect,useRef} from 'react'
import {useLanguage} from '@/components/language-provider'
export function CaseGallery({images,title}:{images:string[];title:string}){
 const {locale}=useLanguage()
 const l=(zh:string,en:string)=>locale==='en'?en:zh
 const [active,setActive]=useState<number|null>(null)
 const [shapes,setShapes]=useState<Record<string,boolean>>({})
 const [fit,setFit]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const viewport=useRef<HTMLDivElement>(null)
 const opener=useRef<HTMLButtonElement|null>(null)
 const isOpen=active!==null
 useEffect(()=>{const d=dialog.current;if(!d||!isOpen)return;d.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{d.close();document.body.style.overflow=previous;opener.current?.focus()}},[isOpen])
 useEffect(()=>{viewport.current?.scrollTo(0,0)},[active,fit])
 function move(step:number){setActive(v=>v===null?null:(v+step+images.length)%images.length)}
 return <><div className="case-image-grid">{images.map((src,i)=><button key={src} type="button" className={shapes[src]?'is-portrait':''} onClick={e=>{opener.current=e.currentTarget;setFit(false);setActive(i)}} aria-label={l('放大截圖 ','Enlarge screenshot ')+(i+1)}><div className="case-image-preview"><img src={src} loading="lazy" alt={title+' — '+l('截圖 ','Screenshot ')+(i+1)} onLoad={e=>{const img=e.currentTarget;const tall=img.naturalHeight>img.naturalWidth*1.2;setShapes(v=>v[src]===tall?v:{...v,[src]:tall})}}/></div><span className="case-image-caption"><b>{String(i+1).padStart(2,'0')}</b><span>{l('專案截圖','Screenshot')}</span><span aria-hidden="true">↗</span></span></button>)}</div>
 <dialog ref={dialog} className="case-image-dialog" aria-label={title+' — '+l('圖片展示','Image viewer')} onCancel={e=>{e.preventDefault();setActive(null)}} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}}}>
 {active!==null&&<><div className="case-image-toolbar"><span>{active+1} / {images.length}</span><div><button type="button" aria-pressed={fit} onClick={()=>setFit(v=>!v)}>{fit?l('閱讀尺寸','Reading size'):l('完整畫面','Fit screen')}</button><button type="button" onClick={()=>setActive(null)} autoFocus>{l('關閉','Close')} ✕</button></div></div><div ref={viewport} className={'case-image-viewport'+(fit?' fit':'')}><img src={images[active]} alt={title+' — '+l('截圖 ','Screenshot ')+(active+1)}/></div><div className="case-image-controls"><button type="button" onClick={()=>move(-1)} disabled={images.length<2}>← {l('上一張','Previous')}</button><button type="button" onClick={()=>move(1)} disabled={images.length<2}>{l('下一張','Next')} →</button></div></>}
 </dialog></>
}
