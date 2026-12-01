import { LanguageProvider } from '@/components/language-provider'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans_TC } from 'next/font/google'
import './globals.css'
const noto = Noto_Sans_TC({subsets:['latin'],weight:['400','500','700','900'],variable:'--font-noto',display:'swap'})
export const metadata:Metadata={metadataBase:new URL('https://raypan-portfolio.vercel.app'),title:{default:'Ray Pan 潘俊宇 | Beyond the Code.',template:'%s'},description:'Ray Pan 潘俊宇的全新個人品牌作品集。10+ 年前端開發與網頁設計經驗，跨境電商、金融服務、企業網站及 AI 應用。',openGraph:{title:'Ray Pan | Beyond the Code.',description:'Frontend Development × Web Design × AI Applications',type:'website',locale:'zh_TW',siteName:'Ray Pan Portfolio'},robots:{index:true,follow:true}}
export const viewport:Viewport={themeColor:'#0a1111',colorScheme:'dark'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-Hant" className={noto.variable} style={{colorScheme:'dark'}}><body><LanguageProvider>{children}</LanguageProvider>{process.env.NODE_ENV==='production'&&<Analytics/>}</body></html>}