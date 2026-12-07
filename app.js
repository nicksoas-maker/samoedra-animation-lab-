const $=id=>document.getElementById(id);
let scenes=[];
const CONFIG={genre:"Anime",language:"Both",duration:30,visualStyle:"Automatic"};
const endpoint=()=>String(window.SAMOEDRA_AI_ENDPOINT||"").trim();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setStatus(message,type="info"){const el=$("aiStatus");el.textContent=message;el.dataset.type=type}
function render(){
 const root=$("scenes");
 if(!scenes.length){root.innerHTML='<div class="empty">Belum ada adegan. Tekan “Buat ide + storyboard dengan AI”.</div>';return}
 root.innerHTML="";
 scenes.forEach((s,i)=>{
  const el=document.createElement("article");el.className="scene";
  el.innerHTML='<div class="scene-top"><b>ADEGAN '+(i+1)+'</b><button class="secondary" data-del>Hapus</button></div><label>Judul adegan</label><input data-title value="'+esc(s.title)+'"><label>Deskripsi / narasi</label><textarea data-desc rows="3">'+esc(s.description)+'</textarea><label>Prompt visual</label><textarea data-prompt rows="2">'+esc(s.prompt||"")+'</textarea><label>Durasi (detik)</label><input data-duration type="number" min="1" max="30" value="'+(s.duration||5)+'">';
  root.appendChild(el);
  el.querySelector("[data-title]").addEventListener("input",e=>s.title=e.target.value);
  el.querySelector("[data-desc]").addEventListener("input",e=>s.description=e.target.value);
  el.querySelector("[data-prompt]").addEventListener("input",e=>s.prompt=e.target.value);
  el.querySelector("[data-duration]").addEventListener("change",e=>s.duration=Math.max(1,Math.min(30,Number(e.target.value)||5)));
  el.querySelector("[data-del]").addEventListener("click",()=>{scenes.splice(i,1);normalizeDurations();render()});
 });
}
function normalizeDurations(){
 if(!scenes.length)return;
 const each=30/scenes.length;
 scenes.forEach((s,i)=>s.duration=i===scenes.length-1?30-each*(scenes.length-1):Number(each.toFixed(2)));
}
function generateLocalStory(){
 const heroes=[
  {id:"Raka",role:"a quiet young swordsman",power:"a blue flame sealed in his left hand",idn:"Raka, pendekar muda pendiam",powerIdn:"api biru yang tersegel di tangan kirinya"},
  {id:"Ayu",role:"a fearless village guardian",power:"the ability to hear ancient spirits",idn:"Ayu, penjaga desa pemberani",powerIdn:"kemampuan mendengar roh kuno"},
  {id:"Kiro",role:"a clever street inventor",power:"a tiny mechanical dragon",idn:"Kiro, penemu jalanan yang cerdik",powerIdn:"naga mekanik mungil"}
 ];
 const threats=[
  {en:"a shadow creature steals the town's sunrise",id:"makhluk bayangan mencuri cahaya matahari desa"},
  {en:"a forgotten gate opens above the city",id:"gerbang terlupakan terbuka di atas kota"},
  {en:"a storm of black petals turns people to stone",id:"badai kelopak hitam mengubah warga menjadi batu"}
 ];
 const places=[{en:"the lantern-lit rooftops",id:"atap-atap rumah yang diterangi lentera"},{en:"an abandoned sky temple",id:"kuil langit yang terbengkalai"},{en:"the forest of silver trees",id:"hutan pepohonan perak"}];
 const endings=[{en:"the hero shares the power instead of keeping it",id:"sang tokoh membagikan kekuatannya, bukan menyimpannya sendiri"},{en:"an unexpected friend breaks the curse",id:"seorang teman tak terduga mematahkan kutukan"},{en:"the danger becomes a new guardian of the village",id:"ancaman itu berubah menjadi penjaga baru desa"}];
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const h=pick(heroes),t=pick(threats),p=pick(places),e=pick(endings);
 const title=pick(["The Last Ember","Whispers Above","Dawn of the Hidden Flame","Penjaga Senja"]);
 const pairs=[
  ["A strange silence falls over the world.","Keheningan aneh menyelimuti dunia."],
  [h.id+" discovers that "+t.en+".",h.id+" menemukan bahwa "+t.id+"."],
  ["Guided by a mysterious signal, "+h.id+" rushes toward "+p.en+".","Dipandu sinyal misterius, "+h.id+" bergegas menuju "+p.id+"."],
  ["The enemy reveals its true form. "+h.id+" awakens "+h.power+".","Musuh menunjukkan wujud aslinya. "+h.id+" membangkitkan "+h.powerIdn+"."],
  ["At the final moment, "+e.en+".","Pada saat terakhir, "+e.id+"."]
 ];
 const localScenes=pairs.map((pair,i)=>({title:"Scene "+(i+1)+" / Adegan "+(i+1),description:CONFIG.language==="Both"?pair[0]+"\n"+pair[1]:(CONFIG.language==="English"?pair[0]:pair[1]),visual_prompt:"Anime cinematic vertical 9:16, consistent character "+h.id+" ("+h.role+"), "+(i===0?"wide establishing shot":i===4?"emotional heroic finale":"dynamic medium shot")+", dramatic lighting, detailed anime background, "+pair[0],duration_seconds:6}));
 $("title").value=title+" — "+h.id;
 $("storyIdea").value=CONFIG.language==="Both"?pairs[1][0]+"\n"+pairs[1][1]:CONFIG.language==="English"?pairs[1][0]:pairs[1][1];
 $("script").value=pairs.map(x=>CONFIG.language==="Both"?x.join("\n"):CONFIG.language==="English"?x[0]:x[1]).join("\n\n");
 scenes=localScenes; normalizeDurations(); $("voiceText").value=scenes.map(s=>s.description).join(" ");
 render(); setStatus("Mode GRATIS aktif: cerita dan storyboard dibuat langsung di perangkat, tanpa API key, billing, atau internet. Ini generator template lokal, bukan AI cloud.","success");
 $("scenes").scrollIntoView({behavior:"smooth",block:"start"});
}
async function generateWithAI(){
 const url=endpoint();
 if(!url){generateLocalStory();return}
 const btn=$("generate");btn.disabled=true;btn.textContent="AI sedang membuat cerita...";
 setStatus("Menghubungi AI untuk membuat ide, naskah, karakter, dan storyboard...", "loading");
 try{
  const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"generate-story",genre:CONFIG.genre,language:CONFIG.language,duration_seconds:CONFIG.duration,visual_style:CONFIG.visualStyle,title:$("title").value.trim()})});
  if(!response.ok)throw new Error("Server AI merespons "+response.status);
  const data=await response.json();
  if(!data.title||!Array.isArray(data.scenes)||!data.scenes.length)throw new Error("Format hasil AI tidak sesuai.");
  $("title").value=data.title;
  $("storyIdea").value=data.logline||"";
  $("script").value=data.script||"";
  scenes=data.scenes.slice(0,8).map((s,i)=>({title:s.title||"Adegan "+(i+1),description:s.description||"",prompt:s.visual_prompt||s.prompt||"",duration:Number(s.duration_seconds)||30/Math.min(6,data.scenes.length)}));
  normalizeDurations();$("voiceText").value=scenes.map(s=>s.description).join(" ");
  render();setStatus("Berhasil! AI membuat cerita anime bilingual dan storyboard 30 detik.", "success");
  $("scenes").scrollIntoView({behavior:"smooth",block:"start"});
 }catch(err){setStatus("Gagal membuat cerita AI: "+err.message,"error")}
 finally{btn.disabled=false;btn.textContent="✦ Buat ide + storyboard dengan AI"}
}
$("generate").addEventListener("click",generateWithAI);
$("make").addEventListener("click",()=>{
 const t=$("script").value.trim();if(!t){setStatus("Masukkan cerita atau gunakan tombol AI untuk membuat cerita otomatis.","warning");return}
 const chunks=t.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean).slice(0,8);
 scenes=chunks.map((x,i)=>({title:"Adegan "+(i+1),description:x,prompt:"Anime cinematic vertical 9:16. "+x,duration:30/chunks.length}));
 normalizeDurations();$("voiceText").value=t;render();
});
$("add").addEventListener("click",()=>{scenes.push({title:"Adegan baru",description:"",prompt:"Anime cinematic vertical 9:16",duration:5});normalizeDurations();render()});
function project(){return {app:"SAMOEDRA ANIMATION LAB",version:"0.3",config:CONFIG,title:$("title").value,storyIdea:$("storyIdea").value,script:$("script").value,scenes,updated:new Date().toISOString()}}
$("save").addEventListener("click",()=>{try{localStorage.setItem("samoedra-project",JSON.stringify(project()));setStatus("Proyek tersimpan di perangkat ini.","success")}catch(e){setStatus("Penyimpanan tidak tersedia.","error")}});
$("download").addEventListener("click",()=>downloadBlob(new Blob([JSON.stringify(project(),null,2)],{type:"application/json"}),"samoedra-project.json"));
function downloadBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$("speak").addEventListener("click",()=>{if(!("speechSynthesis"in window)){setStatus("Suara tidak didukung browser ini.","error");return}speechSynthesis.cancel();const text=$("voiceText").value||scenes.map(s=>s.description).join(". ");const u=new SpeechSynthesisUtterance(text);u.lang="id-ID";speechSynthesis.speak(u)});
$("stop").addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel()});
function wrap(ctx,text,x,y,maxWidth,lineHeight,maxLines=4){ctx.textAlign="center";let line="",n=0;for(const word of String(text||"").split(/\s+/)){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;n++;if(n>=maxLines-1)break}else line=test}if(line)ctx.fillText(line,x,y)}
function drawFrame(ctx,w,h,scene,index,total,elapsed,duration){
 const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,"#080510");g.addColorStop(.55,"#211039");g.addColorStop(1,"#080510");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(let k=0;k<12;k++){const x=w*(.08+k*.075)+Math.sin(elapsed*1.4+k)*36,y=h*.25+Math.cos(elapsed*1.1+k*2)*55,r=25+18*Math.sin(elapsed*2+k);const glow=ctx.createRadialGradient(x,y,2,x,y,r*2);glow.addColorStop(0,"rgba(178,65,255,.28)");glow.addColorStop(1,"rgba(10,0,20,0)");ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*2,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle="#d8b4fe";ctx.font="bold 22px system-ui";ctx.textAlign="center";ctx.fillText("SAMOEDRA ANIMATION LAB",w/2,100);
 ctx.fillStyle="#a855f7";ctx.fillRect(w*.12,h*.22,w*.76,5);ctx.fillStyle="#fff";ctx.font="bold 48px system-ui";wrap(ctx,scene.title||("Adegan "+(index+1)),w/2,h*.38,w*.78,58,3);ctx.fillStyle="#e7def5";ctx.font="30px system-ui";wrap(ctx,scene.description,w/2,h*.55,w*.78,43,6);ctx.fillStyle="rgba(255,255,255,.7)";ctx.font="20px system-ui";ctx.fillText("ADEGAN "+(index+1)+" / "+total,w/2,h*.9);ctx.fillStyle="#593079";ctx.fillRect(w*.12,h*.93,w*.76,8);ctx.fillStyle="#d946ef";ctx.fillRect(w*.12,h*.93,w*.76*Math.min(1,elapsed/duration),8)
}
$("renderVideo").addEventListener("click",async()=>{
 if(!scenes.length){setStatus("Buat storyboard terlebih dahulu.","warning");return}
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){setStatus("Browser tidak mendukung ekspor video. Coba Chrome Android terbaru.","error");return}
 const btn=$("renderVideo");btn.disabled=true;btn.textContent="Sedang merender...";
 try{
  const canvas=document.createElement("canvas");canvas.width=720;canvas.height=1280;const ctx=canvas.getContext("2d"),stream=canvas.captureStream(25),mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));if(!mime)throw new Error("Format video tidak didukung browser.");
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000}),chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};const stopped=new Promise((resolve,reject)=>{recorder.onstop=resolve;recorder.onerror=()=>reject(new Error("Gagal merekam video"))});recorder.start();
  let elapsedAll=0,total=30;
  for(let i=0;i<scenes.length;i++){const s=scenes[i],dur=Number(s.duration)||30/scenes.length,start=performance.now();await new Promise(resolve=>{function tick(now){const t=Math.min(dur,(now-start)/1000);drawFrame(ctx,canvas.width,canvas.height,s,i,scenes.length,t,dur);$("renderProgress").textContent="Merender adegan "+(i+1)+" dari "+scenes.length+" • "+Math.round((elapsedAll+t)/total*100)+"%";if(t<dur)requestAnimationFrame(tick);else{elapsedAll+=dur;resolve()}}requestAnimationFrame(tick)})}
  recorder.stop();await stopped;stream.getTracks().forEach(t=>t.stop());downloadBlob(new Blob(chunks,{type:mime}),"samoedra-animation.webm");$("renderProgress").textContent="Selesai. Video WebM 30 detik berhasil diunduh.";
 }catch(e){setStatus("Ekspor gagal: "+(e.message||"kesalahan tidak diketahui"),"error");$("renderProgress").textContent="Ekspor belum berhasil."}
 finally{btn.disabled=false;btn.textContent="▶ Render & unduh video"}
});
try{const old=JSON.parse(localStorage.getItem("samoedra-project"));if(old){$("title").value=old.title||$("title").value;$("script").value=old.script||"";$("storyIdea").value=old.storyIdea||"";scenes=old.scenes||[];render()}}catch(e){}
if(endpoint())setStatus("Endpoint AI terdeteksi. Siap membuat cerita.","success");else setStatus("Mode aplikasi siap. Backend AI belum dikonfigurasi; lihat AI-SETUP.md.","warning");
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
