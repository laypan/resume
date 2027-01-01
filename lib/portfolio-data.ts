export type Experience = {
  company: string
  logo?: string
  logoAlt?: string
  role: string
  department?: string
  period: string
  tenure: string
  description: string
}

export type ProjectCategory = 'rakuten' | 'bibian' | 'corporate' | 'ai'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  description: string
  tech: string[]
  image: string
  imageFit?: 'cover' | 'contain'
  link?: string
  year?: string
  role?: string
  overview?: string
  highlights?: string[]
  gallery?: string[]
}

export const skills: string[] = [
  'HTML',
  'CSS',
  'SCSS',
  'JavaScript',
  'jQuery',
  'RWD',
  'Tailwind CSS',
  'WordPress',
  'Git',
  'Figma',
]

export const experiences: Experience[] = [
  {
    company: '網家跨境股份有限公司（比比昂）',
    logo: '/images/companies/pchome.png',
    logoAlt: 'PChome Logo',
    role: '前端工程師',
    department: 'Web Development',
    period: '2019 年 10 月－2026 年 2 月',
    tenure: '年資 6 年 4 個月',
    description:
      '負責跨境購物網站、商品頁、活動頁及前端功能的開發與維護，參與跨境電商平台的前端建置與長期維運。',
  },
  {
    company: '日商樂天集團\n樂天信用卡公司',
    logo: '/images/companies/rakuten.png',
    logoAlt: 'Rakuten 樂天 Logo',
    role: '網頁設計師',
    department: 'Commerce/Consumer Web Development',
    period: '2016 年 7 月－2019 年 8 月',
    tenure: '年資 3 年 1 個月',
    description:
      '負責網站頁面、信用卡活動頁及行銷頁面的開發與維護，確保各頁面於桌機與手機皆有良好的呈現與使用體驗。',
  },
  {
    company: '凌群不動產',
    logo: '/images/companies/lingqun.png',
    logoAlt: '凌群不動產 Logo',
    role: '平面設計',
    period: '2014 年 3 月－2016 年 6 月',
    tenure: '年資 2 年 3 個月',
    description:
      '負責不動產租賃業務相關文宣、網站及各類視覺設計，協助呈現物件資訊與品牌形象。',
  },
]

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: 'AI 應用開發',
  rakuten: '樂天信用卡時期',
  bibian: '比比昂時期',
  corporate: '企業網站',
}

export const projects: Project[] = [
  {
    "id": "lyngua",
    "title": "Lyngua 一對一線上英語",
    "category": "ai",
    "description": "從課程費用、教師介紹到預約試聽，讓家長與學員找到適合的英語課。",
    "tech": [
      "Next.js",
      "TypeScript",
      "RWD",
      "AI-assisted development"
    ],
    "image": "/images/projects/lyngua-desktop.jpg",
    "link": "https://lyngua.shop/",
    "overview": "學員可以從學習情境認識課程，查看每堂費用，再決定先認識教師或直接預約試聽。",
    "highlights": [
      "用課堂情境示範師生如何練習對話。",
      "手機首頁優先呈現價格與免費試聽入口。"
    ],
    "gallery": [
      "/images/projects/lyngua-mobile.jpg"
    ]
  },
  {
    "id": "precision",
    "title": "鈞準檢驗科技",
    "category": "ai",
    "description": "以光學量測設備為主視覺，串起檢測服務、產品資訊與技術諮詢。",
    "tech": [
      "Web Design",
      "RWD",
      "AI-assisted development"
    ],
    "image": "/images/projects/precision-desktop.jpg",
    "link": "https://precision0520.com/",
    "overview": "採購人員能從首頁的設備與量測情境進入服務介紹，再依需求查找產品或聯絡團隊。",
    "highlights": [
      "以深色背景與高對比文字凸顯量測重點。",
      "在手機版保留電話與 LINE 諮詢入口。"
    ],
    "gallery": [
      "/images/projects/precision-mobile.jpg"
    ]
  },
  {
    "id": "linkrich-new",
    "title": "凌群不動產｜官網改版",
    "category": "ai",
    "description": "把房東委託與房客找屋分成兩條路徑，讓訪客依身分找到服務。",
    "tech": [
      "HTML",
      "CSS",
      "RWD",
      "AI-assisted development"
    ],
    "image": "/images/projects/linkrich-new-desktop.jpg",
    "link": "https://www.linkrich.com.tw/",
    "overview": "社會住宅包租代管涉及不同使用者。新版首頁讓房東直接了解委託流程，也讓租客快速開始找屋。",
    "highlights": [
      "並列房東與房客的主要操作。",
      "將常用服務整理成手機上容易點選的捷徑。"
    ],
    "gallery": [
      "/images/projects/linkrich-new-mobile.jpg"
    ]
  },
  {
    "id": "skyblue-new",
    "title": "台南藍天驛站｜官網改版",
    "category": "ai",
    "description": "從安平民宿實景、房型比較到 LINE 訂房，讓旅客用手機就能規劃住宿。",
    "tech": [
      "HTML",
      "CSS",
      "RWD",
      "AI-assisted development"
    ],
    "image": "/images/projects/skyblue-new-desktop.jpg",
    "link": "https://skyblue.tw/",
    "overview": "旅客先透過照片認識民宿，再依房型與入住需求挑選房間。頁面提供電話和 LINE 兩種訂房方式。",
    "highlights": [
      "用實景照片與房型卡片呈現住宿空間。",
      "集中停車、入住須知與訂房資訊。"
    ],
    "gallery": [
      "/images/projects/skyblue-new-mobile.jpg"
    ]
  },
  {
    "id": "raypan-portfolio",
    "title": "Ray Pan 個人作品集網站",
    "category": "ai",
    "description": "整合職涯經歷、專案案例與個人練習，用中英文介面呈現前端與 AI 應用成果。",
    "tech": [
      "Next.js",
      "TypeScript",
      "RWD",
      "AI-assisted development"
    ],
    "image": "/images/projects/raypan-portfolio-desktop.jpg",
    "link": "https://raypan-portfolio.vercel.app/",
    "overview": "訪客可依時期篩選作品，進入案例內頁查看截圖與開發重點，也能操作 Personal Lab 並透過表單聯絡。",
    "highlights": [
      "中英文切換與作品分類篩選，件數隨資料自動計算。",
      "案例內頁提供截圖畫廊與放大瀏覽，聯絡表單串接伺服器端點。"
    ],
    "gallery": [
      "/images/projects/raypan-portfolio-mobile.jpg"
    ]
  }
,
  {
    id: 'bibian-01',
    title: '比比昂入口網站',
    category: 'bibian',
    description:
      '整合日本代購、拍賣與二手市場服務的跨境購物入口網站，提供活動資訊、商品分類與平台導流。',
    tech: ['JavaScript', 'jQuery', 'RWD'],
    image: '/images/projects/bibian-home.png',
    link: 'https://www.bibian.co.jp/',
    role: '前端工程師',
    overview:
      '比比昂入口網站整合跨境商城、拍賣、代購與二手市場等服務，透過清楚的分類導覽、活動版位與商品專區，協助使用者快速進入所需的日本購物服務。',
    highlights: [
      '規劃並維護首頁資訊架構與前端版面。',
      '完成桌機與手機版響應式介面及行動版選單。',
      '整合行銷活動橫幅、公告、熱門商品與特輯專區。',
      '建立 Rakuten Rakuma、JDirectItems Auction、mercari 等跨境服務的入口與導流動線。',
    ],
    gallery: [
      '/images/projects/bibian-home.png',
      '/images/projects/bibian-mobile-home.png',
      '/images/projects/bibian-mobile-menu.png',
      '/images/projects/bibian-rakuma.png',
      '/images/projects/bibian-auction.png',
      '/images/projects/bibian-mercari.png',
    ],
  },
  {
    id: 'bibian-02',
    title: '比比昂藥妝',
    category: 'bibian',
    description:
      '以手機購物體驗為核心的日本藥妝與生活用品商城，整合商品分類、限時下殺、熱門排行與品牌推薦。',
    tech: ['HTML', 'SCSS', 'JavaScript', 'RWD'],
    image: '/images/projects/bibian-drugstore-cover.png',
    link: 'https://drug.bibian.co.jp/',
    role: '前端工程師',
    overview:
      '比比昂藥妝提供日本醫藥品、保健品、食品、美妝與生活用品等跨境購物服務。介面以行動裝置操作為優先，讓使用者能透過分類、搜尋、排行榜與促銷專區快速探索商品。',
    highlights: [
      '建置行動優先的首頁、分類導覽與商品列表介面。',
      '整合限時促銷倒數、熱銷排行及品牌推薦模組。',
      '設計固定底部導覽，提升手機購物流程的操作效率。',
    ],
    gallery: [
      '/images/projects/bibian-drugstore-home.png',
      '/images/projects/bibian-drugstore-categories.png',
      '/images/projects/bibian-drugstore-ranking.png',
      '/images/projects/bibian-drugstore-features.png',
      '/images/projects/bibian-drugstore-brands.png',
      '/images/projects/bibian-drugstore-products.png',
      '/images/projects/bibian-drugstore-flash-sale.png',
    ],
  },
  {
    id: 'bibian-03',
    title: '比比昂日本拍賣入口',
    category: 'bibian',
    description:
      '串接日本 JDirectItems Auction 的拍賣服務入口，整合商品搜尋、分類瀏覽、主題活動與競標功能導覽。',
    tech: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'RWD'],
    image: '/images/projects/bibian-auction-home.png',
    link: 'https://www.bibian.co.jp/auction.php',
    role: '前端工程師',
    overview:
      '比比昂日本拍賣入口協助台灣使用者瀏覽並參與日本拍賣。首頁整合關鍵字搜尋、商品分類、熱門主題、優惠活動與競標狀態入口，降低跨境拍賣的使用門檻。',
    highlights: [
      '建置拍賣首頁版面、分類導覽與商品搜尋介面。',
      '完成桌機與手機版響應式介面、內容專區及固定導覽。',
      '整合主題活動、優惠訊息、新手教學與內容文章入口。',
      '建置商品詳情、賣家資訊、追蹤與出價等競標操作介面。',
    ],
    gallery: [
      '/images/projects/bibian-auction-home.png',
      '/images/projects/bibian-auction-categories.png',
      '/images/projects/bibian-auction-mobile-home.png',
      '/images/projects/bibian-auction-mobile-content.png',
      '/images/projects/bibian-auction-mobile-detail.png',
      '/images/projects/bibian-auction-mobile-seller.png',
    ],
  },
  {
    id: 'bibian-buy-now',
    title: '比比昂 隨選即買 頻道',
    category: 'bibian',
    description:
      '串接日本當地商家購物車的跨境購物服務，讓使用者免抽籤、免競標，直接購買日本商品並配送回台。',
    tech: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'RWD'],
    image: '/images/projects/bibian-buy-now-cover.png',
    link: 'https://www.bibian.co.jp/bbcstore/',
    role: '前端工程師',
    overview:
      '「隨選即買」串接日本當地 200 家以上商家的購物車，讓台灣使用者可直接購買日本商品。頁面整合服務說明、操作入口、合作地區視覺與促銷活動版位。',
    highlights: [
      '建置服務入口頁與跨境購物流程導引。',
      '呈現合作商家、服務地區與操作方式等關鍵資訊。',
      '整合促銷活動主視覺與購物導流入口。',
    ],
    gallery: [
      '/images/projects/bibian-buy-now.png',
      '/images/projects/bibian-buy-now-featured-shops.png',
      '/images/projects/bibian-buy-now-popular-shops.png',
      '/images/projects/bibian-buy-now-mobile-featured.png',
      '/images/projects/bibian-buy-now-mobile-content.png',
    ],
  },
  {
    id: 'ching-feng-machinery',
    title: '慶峰機械有限公司',
    category: 'corporate',
    description:
      '專業瓦楞輪製造商企業形象網站，整合產品技術、品牌優勢、服務內容與公司資訊。',
    tech: ['HTML', 'CSS', 'JavaScript', 'RWD'],
    image: '/images/projects/ching-feng-machinery-cover.png',
    link: 'http://www.cfmm.com.tw/',
    role: '網頁設計／前端製作',
    overview:
      '慶峰機械有限公司企業網站以大型產品影像與品牌內容呈現瓦楞輪製造的專業技術，並整合產品、服務、企業優勢、公司介紹及聯絡資訊，建立清楚且具產業識別度的官方網站。',
    highlights: [
      '規劃企業形象首頁與品牌資訊架構。',
      '以大型產品影像呈現設備、製程與高精密檢驗技術。',
      '整合產品、服務、公司介紹及聯絡資訊導覽。',
      '支援繁體中文等多語系網站入口。',
    ],
    gallery: [
      '/images/projects/ching-feng-machinery.png',
      '/images/projects/ching-feng-products.png',
      '/images/projects/ching-feng-product-detail.png',
      '/images/projects/ching-feng-about.png',
      '/images/projects/ching-feng-service.png',
    ],
  },
  {
    id: 'ahsien-house',
    title: '阿賢房仲個人品牌網站',
    category: 'corporate',
    description:
      '以雙北房市為核心的房仲個人品牌網站，整合精選物件、建案介紹、影音內容與買房知識。',
    tech: ['HTML', 'CSS', 'JavaScript', 'RWD'],
    image: '/images/projects/ahsien-house.png',
    link: 'https://www.ahsienhouse.tw/',
    role: '網頁設計／前端製作',
    overview:
      '阿賢房仲個人品牌網站以清楚親切的視覺建立專業形象，聚焦雙北房市服務，並整合物件瀏覽、建案介紹、影音專區、買房教室及 LINE 諮詢等內容，協助訪客快速取得房市資訊並建立聯繫。',
    highlights: [
      '規劃房仲個人品牌首頁與內容導覽架構。',
      '整合精選物件、建案介紹及房市影音內容入口。',
      '建立買房知識、區域分析與低總價等內容分類。',
      '設計 LINE 諮詢與電話聯絡等明確行動入口。',
    ],
    gallery: [
      '/images/projects/ahsien-house.png',
      '/images/projects/ahsien-house-properties.png',
      '/images/projects/ahsien-house-videos.png',
      '/images/projects/ahsien-house-articles.png',
      '/images/projects/ahsien-house-contact.png',
    ],
  },
  {
    id: 'ez-loan',
    title: '簡便貸',
    category: 'corporate',
    description:
      '整合信貸、房貸與車貸資訊的貸款諮詢網站，提供免費初步評估及清楚的服務導覽。',
    tech: ['HTML', 'CSS', 'JavaScript', 'RWD'],
    image: '/images/projects/ez-loan.png',
    link: 'https://ez171780.com.tw/',
    role: '網頁設計／前端製作',
    overview:
      '簡便貸以清楚、專業且易於理解的介面，協助使用者認識信貸、房貸與車貸等服務。首頁整合服務特色、免費初步評估表單與 LINE 即時諮詢入口，讓訪客能快速提出需求並取得後續協助。',
    highlights: [
      '規劃貸款服務首頁與資訊導覽架構。',
      '整合姓名、稱謂、電話及貸款需求的初步評估表單。',
      '建立 LINE 即時諮詢與服務項目的明確行動入口。',
      '以響應式版面支援不同裝置的瀏覽與表單操作。',
    ],
    gallery: [
      '/images/projects/ez-loan.png',
      '/images/projects/ez-loan-about.png',
      '/images/projects/ez-loan-cases.png',
      '/images/projects/ez-loan-news.png',
      '/images/projects/ez-loan-contact.png',
    ],
  },
  {
    id: 'linkrich-real-estate',
    title: '凌群不動產（舊版）',
    category: 'corporate',
    description:
      '以社會住宅包租代管為核心的不動產服務網站，整合物件資訊、服務據點與線上諮詢入口。',
    tech: ['HTML', 'CSS', 'JavaScript', 'RWD'],
    image: '/images/projects/linkrich-real-estate.png',
    role: '網頁設計／前端製作',
    overview:
      '凌群不動產網站聚焦政府認證的社會住宅包租代管服務，透過清楚的品牌主張、服務說明與物件資訊，協助房東與房客理解合作流程，並提供服務據點及 LINE 聯絡等諮詢入口。',
    highlights: [
      '規劃不動產租賃服務首頁與品牌資訊架構。',
      '呈現社會住宅包租代管的服務特色與專業優勢。',
      '整合物件資訊、服務據點及公司介紹等導覽內容。',
      '建立立即諮詢與 LINE 聯絡等行動入口。',
    ],
    gallery: ['/images/projects/linkrich-real-estate.png'],
  },
  {
    id: 'skyblue-inn',
    title: '台南藍天驛站（舊版）',
    category: 'corporate',
    description:
      '結合台南在地旅遊氛圍的民宿形象網站，提供房型介紹、聯絡資訊與線上訂房導流。',
    tech: ['HTML', 'CSS', 'JavaScript', 'RWD'],
    image: '/images/projects/skyblue-inn.png',
    role: '網頁設計／前端製作',
    overview:
      '台南藍天驛站網站以鮮明的海洋主題與民宿實景建立品牌印象，介紹安平民宿的地理位置與周邊景點，並整合房型資訊、聯絡方式及線上訂房入口，協助旅客快速了解住宿特色與完成預訂。',
    highlights: [
      '規劃民宿形象首頁與主要導覽架構。',
      '以海洋主題視覺呈現品牌特色與住宿氛圍。',
      '整合房型介紹、聯絡資訊及周邊景點說明。',
      '建立醒目的預訂房間入口，縮短旅客訂房流程。',
    ],
    gallery: [
      '/images/projects/skyblue-inn.png',
      '/images/projects/skyblue-inn-home-full.png',
      '/images/projects/skyblue-inn-room.png',
    ],
  },

]

export const navItems = [
  { id: 'home', label: '首頁' },
  { id: 'about', label: '關於我' },
  { id: 'experience', label: '工作經歷' },
  { id: 'portfolio', label: '作品集' },
]
