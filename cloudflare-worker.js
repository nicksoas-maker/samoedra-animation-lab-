const cors={ "Access-Control-Allow-Origin":"*", "Access-Control-Allow-Methods":"POST, OPTIONS", "Access-Control-Allow-Headers":"Content-Type" };
export default {
 async fetch(request,env){
  if(request.method==="OPTIONS")return new Response(null,{headers:cors});
  if(request.method!=="POST")return new Response(JSON.stringify({error:"POST only"}),{status:405,headers:{...cors,"Content-Type":"application/json"}});
  if(!env.GEMINI_API_KEY)return new Response(JSON.stringify({error:"GEMINI_API_KEY secret belum dipasang"}),{status:503,headers:{...cors,"Content-Type":"application/json"}});
  try{
   const input=await request.json();
   if(input.action!=="generate-story")return new Response(JSON.stringify({error:"Unknown action"}),{status:400,headers:{...cors,"Content-Type":"application/json"}});
   const lang=input.language==="Both"?"Write all story content in Indonesian and English. For each scene include both languages in the description, clearly separated.": "Write all story content in "+(input.language||"Indonesian")+".";
   const prompt="You are a professional anime short-film writer. Create an original anime short story for a 30-second vertical 9:16 animation. Genre: "+(input.genre||"Fantasy")+". Visual style: "+(input.visual_style||"cinematic anime")+". "+lang+" Return ONLY valid JSON with this schema: { title:string, logline:string, script:string, scenes:[{title:string,description:string,visual_prompt:string,duration_seconds:number}] }. Create 5 or 6 scenes whose duration_seconds sum to exactly 30. Give a strong hook in first 3 seconds, clear emotional arc, and satisfying ending. Visual prompts must describe cinematic anime framing, consistent character appearance, lighting, camera angle, and action. Keep dialogue concise. User optional title: "+(input.title||"AI chooses a compelling title")+". User premise or theme: "+(input.premise||"Invent an original compelling premise")+". Build the story around this premise. Do not include markdown fences.";
   const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(env.GEMINI_API_KEY),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",temperature:0.9}})});
   const raw=await response.json();
   if(!response.ok)throw new Error(raw.error?.message||"Gemini request failed");
   const output=raw.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("");
   if(!output)throw new Error("AI returned an empty response");
   const data=JSON.parse(output);
   if(!Array.isArray(data.scenes)||!data.scenes.length)throw new Error("Invalid scene data");
   return new Response(JSON.stringify(data),{headers:{...cors,"Content-Type":"application/json","Cache-Control":"no-store"}});
  }catch(error){return new Response(JSON.stringify({error:error.message||"AI error"}),{status:502,headers:{...cors,"Content-Type":"application/json"}})}
 }
};
