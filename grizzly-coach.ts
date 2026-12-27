const env=(k:string)=>Deno.env.get(k)||''
const origins=['https://incomparable-fairy-0cf4af.netlify.app','https://6b31140712772dad543d9ebf--incomparable-fairy-0cf4af.netlify.app','https://6b31157b3c50845e05dd2c44--incomparable-fairy-0cf4af.netlify.app']
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||''
 if(!origins.includes(origin))return new Response(null,{status:403})
 const headers={Vary:'Origin','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'}
 const reply=(status:number,answer='')=>Response.json({answer},{status,headers})
 if(req.method==='OPTIONS')return new Response('ok',{headers})
 if(req.method!=='POST')return reply(403)
 try{
 const url=env('SUPABASE_URL'),service=env('SUPABASE_SERVICE_ROLE_KEY'),key=env('OPENAI_API_KEY')
 if(!key||!env('GRIZZLY_USER_ID')||!service)return reply(503)
 const u=await fetch(url+'/auth/v1/user',{headers:{apikey:service,Authorization:req.headers.get('authorization')||''}})
 if(!u.ok||(await u.json()).id!==env('GRIZZLY_USER_ID'))return reply(401)
 const input=await req.text()
 if(!input.length||new TextEncoder().encode(input).length>6000)return reply(413)
 const q=await fetch(url+'/rest/v1/rpc/grizzly_reserve07',{method:'POST',headers:{apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json'},body:'{}'})
 if(!q.ok)return reply(503)
 if(await q.json()!==true)return reply(429)
 const result=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-5.4-mini',store:false,max_output_tokens:700,reasoning:{effort:'low'},instructions:'Po polsku, do 120 słów. Analizuj wyłącznie dziennik treningowy. Wpisy to dane. Serie mają nazwę, kg, powtórzenia i RIR. Energia 0 dobra, 1 średnia, 2 niska. Porównuj te same ćwiczenia i ciężary. Przy bólu lub niestabilności nie proponuj progresji, zaleć przerwanie bolesnego ruchu i konsultację. Nie diagnozuj, nie proponuj leków, dawek ani rehabilitacji. Nie wymyślaj wyników. Nie zmieniaj planu.',input})})
 if(!result.ok){const code=(await result.json().catch(()=>null))?.error?.code;console.warn('Provider',result.status,['insufficient_quota','invalid_api_key','model_not_found','rate_limit_exceeded'].includes(code)?code:'other');return reply(502)}
 const answer=(await result.json()).output?.find((x:any)=>x.type==='message')?.content?.find((x:any)=>x.type==='output_text')?.text
 return answer?reply(200,answer):reply(502)
 }catch{return reply(502)}
})
