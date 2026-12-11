// Optional private local server. Do not expose this server to the internet.
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const host='127.0.0.1', port=8765, origin=`http://${host}:${port}`, root=new URL('./',import.meta.url);
const assets=new Set(['index.html','app.js','styles.css','manifest.webmanifest','sw.js','icons/logo.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png']);
const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webmanifest:'application/manifest+json',svg:'image/svg+xml',png:'image/png'};
let busy=false,last=0;
const server=http.createServer(async(req,res)=>{const json=(code,body)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};try{
 if(req.headers.host!==`${host}:${port}`)return json(403,{error:'Invalid host'});
 if(req.url==='/api/assistant'&&req.method==='POST'){
  if(req.headers.origin!==origin||!req.headers['content-type']?.startsWith('application/json'))return json(403,{error:'Invalid origin'});
  if(!process.env.OPENAI_API_KEY||!process.env.OPENAI_MODEL)return json(503,{error:'Set OPENAI_API_KEY and OPENAI_MODEL on local server'});
  if(busy||Date.now()-last<3000)return json(429,{error:'Try again later'});
  let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>20000)return json(413,{error:'Too large'})}let message;try{message=JSON.parse(body).message}catch{return json(400,{error:'Invalid JSON'})};if(typeof message!=='string'||!message.trim()||message.length>4000)return json(400,{error:'Invalid message'});
  if(busy||Date.now()-last<3000)return json(429,{error:'Try again later'});busy=true;last=Date.now();try{
   const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL,instructions:'Bạn là trợ lý lập kế hoạch cá nhân bằng tiếng Việt. Chỉ tư vấn, không tuyên bố đã lưu hay thay đổi công việc. Không yêu cầu thông tin nhạy cảm. Trả lời ngắn gọn, khuyến khích nghỉ ngơi hợp lý.',input:message,max_output_tokens:800,store:false}),signal:AbortSignal.timeout(35000)});
   if(!r.ok)return json(502,{error:'AI upstream unavailable'});const j=await r.json();const reply=(j.output||[]).flatMap(x=>x.content||[]).filter(c=>c.type==='output_text').map(c=>c.text).join('\n');return json(200,{reply:reply||'Không có nội dung trả lời.'})
  }finally{busy=false}
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return json(405,{error:'Method not allowed'});const path=new URL(req.url,origin).pathname.slice(1)||'index.html';if(!assets.has(path))return json(404,{error:'Not found'});const bytes=await readFile(fileURLToPath(new URL(path,root)));res.writeHead(200,{'Content-Type':mime[path.split('.').pop()]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:bytes)
}catch{return json(500,{error:'Local server error'})}});server.listen(port,host,()=>console.log(`MY DAILY 365: ${origin}`));
