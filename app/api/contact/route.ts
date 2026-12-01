import { NextResponse } from 'next/server'
export const runtime='nodejs'
const purposes=['工作邀約','專案委託','商業合作','技術交流','其他']
const fail=(message:string,status=400)=>NextResponse.json({success:false,message},{status})
export async function POST(req:Request){
 try{
 const origin=req.headers.get('origin');if(origin&&origin!==new URL(req.url).origin)return fail('不允許的來源',403)
 const raw=await req.text();if(raw.length>20000)return fail('訊息過長',413)
 const d=JSON.parse(raw);if(!d||typeof d!=='object'||Array.isArray(d))return fail('資料格式錯誤')
 const clean=(v:unknown)=>typeof v==='string'?v.trim():''
 const name=clean(d.name),email=clean(d.email),company=clean(d.company),purpose=clean(d.purpose),message=clean(d.message)
 if(d.website||!name||!message||!purposes.includes(purpose)||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||name.length>100||email.length>254||company.length>200||message.length>3000)return fail('請確認必填欄位及電子郵件格式')
 const url=process.env.GAS_CONTACT_URL,secret=process.env.CONTACT_SECRET
 if(!url||!secret)return fail('聯絡服務暫未設定，請透過社群聯繫',503)
 const upstream=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,company,purpose,message,website:'',secret}),redirect:'follow',cache:'no-store',signal:AbortSignal.timeout(20000)})
 const result=await upstream.json()
 if(!upstream.ok||result.success!==true){console.error('Contact GAS rejected submission');return fail('訊息未能儲存，請稍後再試或透過社群聯繫',502)}
 return NextResponse.json({success:true})
 }catch(e){console.error('Contact request failed',e instanceof Error?e.name:'unknown');return fail('訊息未能儲存，請稍後再試或透過社群聯繫',502)}
}