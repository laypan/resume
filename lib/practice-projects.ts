// Personal learning prototypes are separate from commercial case studies.
// Add a verified public URL to a record when its demo is ready.
export type PracticeProject = {
 id: string
 title: string
 titleEn: string
 description: string
 descriptionEn: string
 tech: string[]
 focus: string
 status: string
 statusEn: string
 url?: string
 image?: string
}
export const practiceProjects: PracticeProject[] = [
 {id:'tarot',title:'星語塔羅 2.0',titleEn:'Star Tarot 2.0',description:'塔羅牌抽牌、正逆位與中文解牌的互動網頁練習。',descriptionEn:'An interactive tarot prototype with card draws, upright and reversed cards, and Chinese interpretations.',tech:['HTML','CSS','JavaScript','Tarot API'],focus:'API / INTERACTION',status:'互動 Demo · API 可能無法連線',statusEn:'Interactive demo · API may be unavailable',url:'/lab/tarot.html'},
 {id:'horoscope',title:'星星物語 2.0',titleEn:'Star Stories 2.0',description:'一週星座運勢介面，練習外部 API 請求與中文資料呈現。',descriptionEn:'A weekly horoscope interface exploring external API requests and Chinese-language content.',tech:['HTML','CSS','JavaScript','FreeHoroscopeAPI'],focus:'API / DATA',status:'互動 Demo · API 可能無法連線',statusEn:'Interactive demo · API may be unavailable',url:'/lab/horoscope.html'},
 {id:'reunion',title:'除夕團圓大作戰',titleEn:'Lunar New Year Reunion Game',description:'以年菜選擇為主題，練習原生 JavaScript 互動與遊戲流程。',descriptionEn:'A Lunar New Year menu-selection game exploring vanilla JavaScript interactions and game flow.',tech:['HTML','CSS','JavaScript'],focus:'GAME / INTERACTION',status:'可操作遊戲',statusEn:'Playable game',url:'/lab/reunion.html'},
 {id:'drink-order',title:'飲料點餐系統',titleEn:'Drink Ordering System',description:'飲品搜尋、客製化、購物車與結帳；公開版不送出真實訂單。',descriptionEn:'Drink search, customization, cart and checkout; the public demo submits no real orders.',tech:['HTML','CSS','JavaScript'],focus:'AUTOMATION / DATA',status:'示範訂單 · 不送出資料',statusEn:'Demo order · No data submitted',url:'/lab/drink-order.html'}
]
