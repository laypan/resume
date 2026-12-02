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
 {id:'excel-merge',title:'Excel Merge Studio PRO',titleEn:'Excel Merge Studio PRO',description:'多檔 Excel／CSV 合併、資料清洗、分類彙整、品質分析與報表匯出。',descriptionEn:'Multi-file Excel/CSV merging, data cleaning, grouped summaries, quality analysis and report exports.',tech:['JavaScript','SheetJS','File API','Data Automation'],focus:'DATA / AUTOMATION',status:'可操作 Demo · 瀏覽器本機處理',statusEn:'Interactive demo · Browser-side processing',url:'/lab/excel-merge.html',image:'/images/lab/excel-merge.jpg'},
 {id:'tarot',title:'星語塔羅 2.0',titleEn:'Star Tarot 2.0',description:'塔羅牌抽牌、正逆位與中文解牌的互動網頁練習。',descriptionEn:'An interactive tarot prototype with card draws, upright and reversed cards, and Chinese interpretations.',tech:['HTML','CSS','JavaScript','Tarot API'],focus:'API / INTERACTION',status:'互動 Demo · 外部 API',statusEn:'Interactive demo · External API',url:'/lab/tarot.html',image:'/images/lab/tarot.jpg'},
 {id:'horoscope',title:'星星物語 2.0',titleEn:'Star Stories 2.0',description:'星座運勢 API、中文翻譯、原始 JSON 與離線示範。',descriptionEn:'Horoscope API, Chinese translation, raw JSON and an offline sample.',tech:['HTML','CSS','JavaScript','FreeHoroscopeAPI'],focus:'API / DATA',status:'互動 Demo · 外部 API',statusEn:'Interactive demo · External API',url:'/lab/horoscope.html',image:'/images/lab/horoscope.jpg'},
 {id:'reunion',title:'除夕團圓大作戰',titleEn:'Lunar New Year Reunion Game',description:'以年菜選擇為主題，練習原生 JavaScript 互動與遊戲流程。',descriptionEn:'A Lunar New Year menu-selection game exploring vanilla JavaScript interactions and game flow.',tech:['HTML','CSS','JavaScript'],focus:'GAME / INTERACTION',status:'可操作遊戲',statusEn:'Playable game',url:'/lab/reunion.html',image:'/images/lab/reunion.jpg'},
 {id:'drink-order',title:'飲料點餐系統',titleEn:'Drink Ordering System',description:'飲品搜尋、客製化、購物車與結帳；公開版不送出真實訂單。',descriptionEn:'Drink search, customization, cart and checkout; the public demo submits no real orders.',tech:['HTML','CSS','JavaScript'],focus:'AUTOMATION / DATA',status:'示範訂單 · 不送出資料',statusEn:'Demo order · No data submitted',url:'/lab/drink-order.html',image:'/images/lab/drink-order.jpg'}
]
