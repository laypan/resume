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
}
export const practiceProjects: PracticeProject[] = [
 {id:'tarot',title:'星語塔羅 2.0',titleEn:'Star Tarot 2.0',description:'塔羅牌抽牌、正逆位與中文解牌的互動網頁練習。',descriptionEn:'An interactive tarot prototype with card draws, upright and reversed cards, and Chinese interpretations.',tech:['HTML','CSS','JavaScript','Tarot API'],focus:'API / INTERACTION',status:'原型 · API 待驗證',statusEn:'Prototype · API unverified'},
 {id:'horoscope',title:'星星物語 2.0',titleEn:'Star Stories 2.0',description:'一週星座運勢介面，練習外部 API 請求與中文資料呈現。',descriptionEn:'A weekly horoscope interface exploring external API requests and Chinese-language content.',tech:['HTML','CSS','JavaScript','FreeHoroscopeAPI'],focus:'API / DATA',status:'原型 · API 待驗證',statusEn:'Prototype · API unverified'},
 {id:'reunion',title:'除夕團圓大作戰',titleEn:'Lunar New Year Reunion Game',description:'以年菜選擇為主題，練習原生 JavaScript 互動與遊戲流程。',descriptionEn:'A Lunar New Year menu-selection game exploring vanilla JavaScript interactions and game flow.',tech:['HTML','CSS','JavaScript'],focus:'GAME / INTERACTION',status:'原型 · 尚未公開',statusEn:'Prototype · Not published'},
 {id:'drink-order',title:'飲料點餐系統',titleEn:'Drink Ordering System',description:'飲品選擇與訂單流程原型，探索 Google Apps Script 與試算表串接。',descriptionEn:'A drink selection and ordering prototype exploring Google Apps Script and spreadsheet integration.',tech:['HTML','JavaScript','Apps Script','Google Sheets'],focus:'AUTOMATION / DATA',status:'原型 · 串接待驗證',statusEn:'Prototype · Integration unverified'}
]
