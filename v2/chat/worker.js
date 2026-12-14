const cors = (origin) => ({ "Access-Control-Allow-Origin": origin || "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" });
export default {
 async fetch(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.ALLOWED_ORIGIN || "*";
  if (allowed !== "*" && origin !== allowed) return new Response("Origin not allowed", {status:403});
  const headers = {...cors(allowed === "*" ? "*" : allowed), "Content-Type":"application/json"};
  if (request.method === "OPTIONS") return new Response(null,{headers});
  const url = new URL(request.url);
  if (url.pathname === "/api/health" && request.method === "GET") return new Response(JSON.stringify({ok:true,service:"Samoedra AI"}),{headers});
  if (url.pathname !== "/api/chat" || request.method !== "POST") return new Response(JSON.stringify({error:"Not found"}),{status:404,headers});
  try {
   const body = await request.json();
   const messages = Array.isArray(body.messages) ? body.messages.filter(m=>["user","assistant"].includes(m.role) && typeof m.content==="string").slice(-30) : [];
   if (!messages.length || messages[messages.length-1].role !== "user") return new Response(JSON.stringify({error:"Pesan pengguna tidak valid."}),{status:400,headers});
   let reply;
   if (body.provider === "openai") reply = await openai(env, messages);
   else if (body.provider === "anthropic") reply = await anthropic(env, messages);
   else if (body.provider === "gemini") reply = await gemini(env, messages);
   else return new Response(JSON.stringify({error:"Provider tidak dikenal."}),{status:400,headers});
   return new Response(JSON.stringify({reply}),{headers});
  } catch(e) { return new Response(JSON.stringify({error:e.message || "Kesalahan server AI."}),{status:500,headers}); }
 }
};
async function openai(env,messages){
 if(!env.OPENAI_API_KEY) throw Error("OPENAI_API_KEY belum diatur pada Worker.");
 const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:env.OPENAI_MODEL||"gpt-4o-mini",messages})});
 const d=await r.json();if(!r.ok)throw Error(d.error?.message||"OpenAI API gagal.");return d.choices?.[0]?.message?.content||"";
}
async function anthropic(env,messages){
 if(!env.ANTHROPIC_API_KEY) throw Error("ANTHROPIC_API_KEY belum diatur pada Worker.");
 const system=messages.filter(m=>m.role==="system").map(m=>m.content).join("\n");
 const input=messages.filter(m=>m.role!=="system");
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01","Content-Type":"application/json"},body:JSON.stringify({model:env.ANTHROPIC_MODEL||"claude-3-5-haiku-latest",max_tokens:2048,system,messages:input})});
 const d=await r.json();if(!r.ok)throw Error(d.error?.message||"Anthropic API gagal.");return (d.content||[]).filter(x=>x.type==="text").map(x=>x.text).join("\n");
}
async function gemini(env,messages){
 if(!env.GEMINI_API_KEY) throw Error("GEMINI_API_KEY belum diatur pada Worker.");
 const model=env.GEMINI_MODEL||"gemini-2.0-flash";
 const contents=messages.filter(m=>m.role!=="system").map(m=>({role:m.role==="assistant"?"model":"user",parts:[{text:m.content}]}));
 const system=messages.filter(m=>m.role==="system").map(m=>m.content).join("\n");
 const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent?key="+encodeURIComponent(env.GEMINI_API_KEY),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ ...(system?{systemInstruction:{parts:[{text:system}]}}:{}),contents,generationConfig:{maxOutputTokens:2048}})});
 const d=await r.json();if(!r.ok)throw Error(d.error?.message||"Gemini API gagal.");return (d.candidates?.[0]?.content?.parts||[]).map(x=>x.text||"").join("\n");
 }
