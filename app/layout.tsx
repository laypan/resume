import { LanguageProvider } from '@/components/language-provider'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans_TC } from 'next/font/google'
import './globals.css'
const noto = Noto_Sans_TC({subsets:['latin'],weight:['400','500','700','900'],variable:'--font-noto',display:'swap'})
const siteTitle='Ray Pan 潘俊宇 | Beyond the Code.'
const siteDescription='10+ 年前端開發與網頁設計經驗，跨境電商、企業品牌網站及 AI 應用。探索 Ray Pan 的個人作品集與專業經歷。'
export const metadata:Metadata={
 metadataBase:new URL('https://raypan-portfolio.vercel.app'),
 title:{default:siteTitle,template:'%s'},
 description:siteDescription,
 alternates:{canonical:'/'},
 openGraph:{title:siteTitle,description:siteDescription,url:'/',type:'website',locale:'zh_TW',siteName:'Ray Pan Portfolio',images:[{url:'/images/social/portfolio-share-v1.jpg',width:1200,height:630,type:'image/jpeg',alt:'Ray Pan — Beyond the Code. Frontend Development, Web Design and AI Applications'}]},
 twitter:{card:'summary_large_image',title:siteTitle,description:siteDescription,images:[{url:'/images/social/portfolio-share-v1.jpg',alt:'Ray Pan — Beyond the Code.'}]},
 icons:{icon:[{url:'/favicon.ico',sizes:'32x32',type:'image/x-icon'},{url:'/icon.svg',sizes:'any',type:'image/svg+xml'}],apple:[{url:'/rp-apple-touch-icon.png',sizes:'180x180',type:'image/png'}]},
 robots:{index:true,follow:true}
}
export const viewport:Viewport={themeColor:'#0a1111',colorScheme:'dark'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-Hant" className={noto.variable} style={{colorScheme:'dark'}}><body><LanguageProvider>{children}</LanguageProvider>{process.env.NODE_ENV==='production'&&<Analytics/>}</body></html>}