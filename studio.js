const $=id=>document.getElementById(id);
const endpoint=()=>String(window.SAMOEDRA_AI_ENDPOINT||"").trim();
let researchItems=[],storyboard=[],scriptDetails={};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function status(id,msg,type="info"){const e=$(id);e.textContent=msg;e.dataset.type=type}
async function callAI(payload){const url=endpoint();if(!url)throw Error("Endpoint Cloudflare belum dikonfigurasi.");const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw Error(d.error||"Permintaan AI gagal.");return d}
$("healthCheck").addEventListener("click",async()=>{const b=$("healthCheck");b.disabled=true;status("healthStatus","Menguji koneksi OpenAI dan YouTube API...","loading");try{const d=await callAI({action:"health-check"});const g=d.services?.openai,y=d.services?.youtube;const lines=["OpenAI: "+(g?.ok?"TERHUBUNG":"GAGAL")+(g?.model?" ("+g.model+")":""),"YouTube Data API: "+(y?.ok?"TERHUBUNG":"GAGAL")];if(g?.error)lines.push("OpenAI: "+g.error);if(y?.error)lines.push("YouTube: "+y.error);status("healthStatus",lines.join(" • "),d.ok?"success":"error")}catch(e){status("healthStatus","Uji koneksi gagal: "+e.message,"error")}finally{b.disabled=false}});
function queryForResearch(){const term=$("researchTerm").value.trim();return term||$("category").value}
$("research").addEventListener("click",async()=>{const b=$("research");b.disabled=true;researchItems=[];status("researchStatus","Mengumpulkan saran pencarian YouTube dan memeriksa persaingan video...","loading");$("researchResults").innerHTML='<div class="empty">Mengumpulkan video relevan...</div>';try{const d=await callAI({action:"research-opportunities",category:$("category").value,query:queryForResearch(),language:$("researchLang").value});researchItems=d.items||[];const opportunityHtml=(d.opportunities||[]).map(x=>'<article class="result idea"><div class="section-head"><b>'+esc(x.query)+'</b><span class="hint">Skor peluang estimasi '+esc(x.opportunity_score)+'/100</span></div><p>Sinyal minat: '+esc(x.demand_signal)+' • Persaingan: <b>'+esc(x.competition)+'</b></p><p class="note">Sampel hasil: '+Number(x.total_results||0).toLocaleString()+' perkiraan hasil • '+Number(x.channels||0)+' kanal berbeda • Saran muncul '+Number(x.signal_count||0)+' variasi.</p><button class="secondary" data-opportunity="'+esc(x.query)+'">Pilih kata kunci ini</button></article>').join("")||'<div class="empty">Belum ada saran pencarian yang dapat dianalisis.</div>';$("researchResults").innerHTML='<h3>Peluang kata kunci</h3>'+(opportunityHtml||'<div class="empty">Belum ada peluang yang bisa ditampilkan.</div>')+'<p class="note">'+esc(d.disclaimer||"Skor dan persaingan adalah estimasi, bukan data resmi.")+'</p>';if(!researchItems.length){status("researchStatus","Saran kata kunci ditemukan, tetapi sampel video belum tersedia.","warning");return}$("researchResults").innerHTML='<div class="empty">Menganalisis pola topik dan menyusun ide berdasarkan sampel video...</div>';try{const a=await callAI({action:"analyze-youtube",category:$("category").value,query:queryForResearch(),language:$("researchLang").value,videos:researchItems.map(x=>({title:x.title,channelTitle:x.channelTitle,viewCount:x.viewCount,publishedAt:x.publishedAt,description:x.description,url:x.url}))});const ideas=a.ideas||[];const ideaHtml=ideas.map((x,i)=>'<article class="result idea"><div class="section-head"><b>IDE '+(i+1)+': '+esc(x.title)+'</b><span class="hint">Skor ide AI '+esc(x.opportunity_score)+'/100</span></div><p>'+esc(x.angle||"")+'</p><p><b>Hook:</b> '+esc(x.hook||"")+'</p><p class="note">Alasan: '+esc(x.why_it_may_work||"")+'</p><p class="note">Dasar analisis: '+esc((x.evidence_video_titles||[]).join(" • ")||"Pola dari sampel video")+'</p><button class="secondary" data-idea="'+i+'">Pilih ide ini</button></article>').join("");const evidence=researchItems.slice(0,8).map((x,i)=>'<article class="result"><b>'+esc(x.title)+'</b><p>'+esc(x.channelTitle)+' • '+Number(x.viewCount||0).toLocaleString()+' tayangan • '+esc(x.publishedAt?new Date(x.publishedAt).toLocaleDateString():"Tanggal tidak tersedia")+'</p><a target="_blank" rel="noopener" href="'+esc(x.url)+'">Buka video sumber ↗</a></article>').join("");$("researchResults").innerHTML='<h3>Peluang kata kunci</h3>'+opportunityHtml+'<p class="note">'+esc(d.disclaimer||"Skor dan persaingan adalah estimasi, bukan data resmi.")+'</p>'+(ideaHtml?'<h3>Ide Shorts yang disarankan AI</h3>'+ideaHtml:'<div class="empty">AI belum menghasilkan ide. Lihat video sumber di bawah.</div>')+'<h3>Video YouTube sebagai bukti riset</h3>'+evidence;$("researchResults").querySelectorAll("[data-opportunity]").forEach(el=>el.addEventListener("click",()=>{$("topic").value=el.dataset.opportunity;$("goal").value="Buat Shorts berdasarkan peluang kata kunci ini.";$("topic").scrollIntoView({behavior:"smooth",block:"center"})}));$("researchResults").querySelectorAll("[data-idea]").forEach(el=>el.addEventListener("click",()=>{const idea=ideas[Number(el.dataset.idea)];$("topic").value=idea.title;$("goal").value=idea.angle||"Gunakan hook: "+(idea.hook||"");$("language").value=$("researchLang").value==="English"?"English":"Indonesian";$("topic").scrollIntoView({behavior:"smooth",block:"center"})}));status("researchStatus","Riset selesai. Ide dibuat AI berdasarkan video sampel dan bukan data volume pencarian.","success")}catch(analysisError){const evidence=researchItems.map(x=>'<article class="result"><b>'+esc(x.title)+'</b><p>'+esc(x.channelTitle)+' • '+Number(x.viewCount||0).toLocaleString()+' tayangan</p><button class="secondary" data-video="'+researchItems.indexOf(x)+'">Pilih judul video</button> <a target="_blank" rel="noopener" href="'+esc(x.url)+'">Buka video ↗</a></article>').join("");$("researchResults").innerHTML='<div class="empty">Analisis ide AI gagal: '+esc(analysisError.message)+'. Video sumber tetap tersedia.</div>'+evidence;$("researchResults").querySelectorAll("[data-video]").forEach(el=>el.addEventListener("click",()=>{$("topic").value=researchItems[Number(el.dataset.video)].title;$("language").value=$("researchLang").value==="English"?"English":"Indonesian"}));status("researchStatus","Video ditemukan. Analisis ide AI tidak berhasil; judul video tetap bisa dipilih.","warning")}}catch(e){status("researchStatus",e.message,"error");$("researchResults").innerHTML='<div class="empty">'+esc(e.message)+'</div>'}finally{b.disabled=false}});
$("makeScript").addEventListener("click",async()=>{const topic=$("topic").value.trim();if(!topic){status("scriptStatus","Pilih hasil riset atau masukkan topik terlebih dahulu.","warning");return}const b=$("makeScript");b.disabled=true;status("scriptStatus","AI sedang menyusun hook, alur cerita, klimaks, dan penutup...","loading");try{const d=await callAI({action:"generate-short",topic,category:$("category").value,angle:$("goal").value,language:$("language").value,duration:$("duration").value});scriptDetails=d||{};$("script").value=d.script||"";const sources=(d.sources||[]).map(x=>'<li>'+esc(x.name||"Sumber yang disarankan")+(x.url?' — <a target="_blank" rel="noopener" href="'+esc(x.url)+'">Buka sumber ↗</a>':'')+'</li>').join("");$("scriptMeta").innerHTML='<article class="result"><b>'+esc(d.title||topic)+'</b><p><b>Hook:</b> '+esc(d.hook||"")+'</p><p>Perkiraan durasi: '+esc(d.estimated_duration_seconds||"otomatis")+' detik</p>'+(d.verification_note?'<p class="note"><b>Catatan verifikasi:</b> '+esc(d.verification_note)+'</p>':'')+(sources?'<p><b>Sumber yang disarankan (periksa kembali):</b></p><ul>'+sources+'</ul>':'')+'</article>';status("scriptStatus","Naskah berhasil dibuat. Periksa fakta dan sumber sebelum publikasi.","success")}catch(e){status("scriptStatus",e.message,"error")}finally{b.disabled=false}});
$("makeScenes").addEventListener("click",async()=>{const script=$("script").value.trim();if(!script){status("scriptStatus","Buat atau masukkan naskah terlebih dahulu.","warning");return}const b=$("makeScenes");b.disabled=true;try{const d=await callAI({action:"generate-storyboard",script,language:$("language").value,visual_style:$("visualStyle").value,duration:$("duration").value});storyboard=d.scenes||[];$("scenes").innerHTML=storyboard.map((s,i)=>'<article class="scene"><b>ADEGAN '+(i+1)+'</b><p>'+esc(s.narration)+'</p><label>Prompt visual</label><textarea rows="3" data-prompt="'+i+'">'+esc(s.visual_prompt)+'</textarea><p class="note">Durasi: '+esc(s.duration_seconds)+' detik</p></article>').join("");$("scenes").querySelectorAll("[data-prompt]").forEach(el=>el.addEventListener("input",()=>{storyboard[Number(el.dataset.prompt)].visual_prompt=el.value}));const sceneTotal=storyboard.reduce((n,x)=>n+Number(x.duration_seconds||0),0);status("scriptStatus","Storyboard siap: "+storyboard.length+" adegan, total "+sceneTotal+" detik.","success");$("summaryStyle").textContent=$("visualStyle").value;$("summaryLanguage").textContent=$("language").value==="English"?"English":"Bahasa Indonesia"}catch(e){status("scriptStatus",e.message,"error")}finally{b.disabled=false}});
const synth=window.speechSynthesis;
function loadVoices(){if(!synth)return;const voices=synth.getVoices();const lang=$("language").value==="English"?"en":"id";const filtered=voices.filter(v=>v.lang.toLowerCase().startsWith(lang));$("voiceSelect").innerHTML='<option value="">Otomatis ('+(lang==="id"?"Bahasa Indonesia":"English")+')</option>'+filtered.map(v=>'<option value="'+esc(v.name)+'">'+esc(v.name)+' — '+esc(v.lang)+'</option>').join("")}
if(synth){loadVoices();synth.onvoiceschanged=loadVoices}
$("language").addEventListener("change",loadVoices);
function emotionSettings(){const e=$("emotion").value;return e==="dramatic"?{rate:.88,pitch:.94}:e==="curious"?{rate:1.02,pitch:1.12}:e==="mysterious"?{rate:.84,pitch:.9}:e==="warm"?{rate:.94,pitch:1.04}:e==="serious"?{rate:.92,pitch:.88}:{rate:1,pitch:1}}
function speakSegments(){if(!synth){status("voiceStatus","Browser ini tidak mendukung text-to-speech.","error");return}const text=$("script").value.trim();if(!text){status("voiceStatus","Buat naskah terlebih dahulu.","warning");return}synth.cancel();const lang=$("language").value==="English"?"en-US":"id-ID",base=Number($("voiceRate").value),pitch=Number($("voicePitch").value),emotion=emotionSettings(),chosen=synth.getVoices().find(v=>v.name===$("voiceSelect").value);const parts=text.match(/[^.!?…]+[.!?…]*/g)||[text];let index=0;function next(){if(index>=parts.length){status("voiceStatus","Pemutaran narasi selesai.","success");return}const part=parts[index++].trim();if(!part){next();return}const u=new SpeechSynthesisUtterance(part);u.lang=lang;if(chosen)u.voice=chosen;const emphatic=/[!?]/.test(part),pause=/[,;:]$/.test(part);u.rate=Math.max(.65,Math.min(1.4,base*emotion.rate*(emphatic?1.06:pause?.92:1)));u.pitch=Math.max(.7,Math.min(1.4,pitch*emotion.pitch*(emphatic?1.04:1)));u.onend=()=>setTimeout(next,pause?300:/[.!?…]$/.test(part)?450:120);u.onerror=()=>next();synth.speak(u)}status("voiceStatus","Membawakan narasi per kalimat dengan variasi tempo dan jeda...","loading");next()}
$("speak").addEventListener("click",speakSegments);$("stop").addEventListener("click",()=>{if(synth)synth.cancel();status("voiceStatus","Narasi dihentikan.")});
$("visualStyle").addEventListener("change",()=>$("summaryStyle").textContent=$("visualStyle").value);
$("downloadProject").addEventListener("click",()=>{const project={app:"SAMOEDRA AI SHORTS STUDIO",version:"1.1",category:$("category").value,topic:$("topic").value,language:$("language").value,duration:$("duration").value,visual_style:$("visualStyle").value,script:$("script").value,script_details:scriptDetails,storyboard,research:researchItems.map(x=>({title:x.title,channel:x.channelTitle,views:x.viewCount,publishedAt:x.publishedAt,url:x.url})),created_at:new Date().toISOString()};const blob=new Blob([JSON.stringify(project,null,2)],{type:"application/json"});downloadFileBlob(blob,"samoedra-shorts-project.json")});
status("researchStatus","Siap. Pilih kategori untuk memulai riset.","info");


// Browser-based storyboard renderer. Produces a real WebM video from animated
// scene cards; it does not claim to generate photorealistic AI images or MP4.
const imageCache=new Map();function awaitImageCache(src){if(!imageCache.has(src)){const img=new Image();img.src=src;imageCache.set(src,img)}return imageCache.get(src)}
function renderVisualFrame(ctx,w,h,scene,index,total,t,duration){
 const style=$("visualStyle").value.toLowerCase(),p=Math.min(1,t/Math.max(.1,duration)),seed=index*37+11;
 const palettes=style.includes("realistis")?["#17212b","#52616b","#d6a76a"]:style.includes("3d")?["#101b39","#334c79","#8ed8ff"]:style.includes("anime")?["#160e35","#522d75","#ffb5df"]:style.includes("horor")?["#080b12","#252638","#bd6b85"]:style.includes("dokumenter")?["#152a2d","#496c63","#e2c58c"]:["#10182d","#344d70","#75d8ca"];
 const title=scene.title||(( $("language").value==="English"?"Scene ":"Adegan ")+(index+1));
 const caption=scene.narration||scene.description||title;
 const prompt=(scene.visual_prompt||"").toLowerCase();
 const isWater=/laut|air|ocean|sea|river|sungai/.test(prompt+" "+caption.toLowerCase());
 const isSpace=/planet|galaksi|space|bintang|angkasa/.test(prompt+" "+caption.toLowerCase());
 ctx.clearRect(0,0,w,h);ctx.save();
 const generatedImage=scene.imageData?awaitImageCache(scene.imageData):null;
 if(generatedImage&&generatedImage.complete&&generatedImage.naturalWidth){
  const scale=Math.max(w/generatedImage.width,h/generatedImage.height)*(1+p*.06),iw=generatedImage.width*scale,ih=generatedImage.height*scale;
  ctx.drawImage(generatedImage,(w-iw)/2,(h-ih)/2,iw,ih);
 }else{
  const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,palettes[0]);g.addColorStop(.58,palettes[1]);g.addColorStop(1,"#080d18");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const glowX=w*(.5+Math.sin(t*.5+seed)*.12),glowY=h*(.35+Math.cos(t*.4+seed)*.04);
  const glow=ctx.createRadialGradient(glowX,glowY,8,glowX,glowY,w*.55);glow.addColorStop(0,palettes[2]+"66");glow.addColorStop(1,palettes[2]+"00");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  for(let i=0;i<52;i++){const x=(i*139+Math.sin(t*.8+i)*28+seed*13)%w,y=(i*227+Math.cos(t*.6+i)*30)%(h*.7);ctx.globalAlpha=.18+.5*Math.abs(Math.sin(t*1.2+i));ctx.fillStyle=palettes[2];ctx.beginPath();ctx.arc(x,y,2+i%4,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
  if(isWater){for(let i=0;i<12;i++){const y=h*(.48+i*.035)+Math.sin(t*1.4+i)*12;ctx.strokeStyle=palettes[2];ctx.globalAlpha=.28;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=w;x+=20){const yy=y+Math.sin(x*.018+t*1.8+i)*9;if(x===0)ctx.moveTo(x,yy);else ctx.lineTo(x,yy)}ctx.stroke()}ctx.globalAlpha=1}
  else if(isSpace){for(let i=0;i<4;i++){ctx.strokeStyle=palettes[2];ctx.globalAlpha=.25;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(w*.5,h*.42,110+i*48,32+i*15,t*.08+i,0,Math.PI*2);ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle=palettes[2];ctx.beginPath();ctx.arc(w*.5,h*.42,65+Math.sin(t)*4,0,Math.PI*2);ctx.fill()}
  else{
   for(let layer=0;layer<3;layer++){ctx.fillStyle=["#0b1223","#101b30","#17253b"][layer];ctx.beginPath();ctx.moveTo(0,h*.68+layer*65);for(let x=0;x<=w+20;x+=20){const y=h*(.55+layer*.09)+Math.sin(x*.009+seed+layer)*45+Math.cos(x*.017+layer)*22;ctx.lineTo(x,y)}ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill()}
   const cx=w*(.5+Math.sin(t*1.1+index)*.07),cy=h*.68+Math.sin(t*2.2)*12,scale=1+p*.08;ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
   ctx.fillStyle=style.includes("2d")?"#111827":"#0a1020";ctx.beginPath();ctx.moveTo(-58,-110);ctx.lineTo(-75,35);ctx.lineTo(-28,65);ctx.lineTo(0,45);ctx.lineTo(28,65);ctx.lineTo(75,35);ctx.lineTo(58,-110);ctx.closePath();ctx.fill();
   ctx.fillStyle="#e6b9a5";ctx.beginPath();ctx.arc(0,-145,38,0,Math.PI*2);ctx.fill();ctx.fillStyle=palettes[2];ctx.fillRect(-28,-153,18,6);ctx.fillRect(10,-153,18,6);
   ctx.strokeStyle=palettes[2];ctx.lineWidth=12;ctx.lineCap="round";const swing=Math.sin(t*4+index)*24;ctx.beginPath();ctx.moveTo(-38,-85);ctx.lineTo(-72-swing,-8);ctx.moveTo(38,-85);ctx.lineTo(72+swing,-8);ctx.stroke();ctx.restore();
  }
 }
 // Header and subtitle captions, all rendered into the vertical video.
 ctx.fillStyle="rgba(4,9,20,.58)";ctx.fillRect(38,48,w-76,100);ctx.fillStyle=palettes[2];ctx.fillRect(38,48,7,100);
 ctx.textAlign="left";ctx.fillStyle="#fff";ctx.font="700 25px system-ui";ctx.fillText(($("language").value==="English"?"SHORTS STORY":"CERITA SHORTS"),64,91);
 ctx.fillStyle="#d9e7f5";ctx.font="500 20px system-ui";ctx.fillText((index+1)+" / "+total,64,124);
 ctx.fillStyle="rgba(3,8,18,.82)";ctx.beginPath();ctx.roundRect(38,h*.79,w-76,h*.15,20);ctx.fill();
 ctx.textAlign="center";ctx.fillStyle="#fff";ctx.font="700 27px system-ui";
 const words=String(caption).split(/\s+/);let line="",lines=[],maxW=w-120;
 for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=word}else line=test}
 if(line)lines.push(line);const shown=lines.slice(0,3),lineH=36,startY=h*.845-(shown.length-1)*lineH/2;
 shown.forEach((x,i)=>ctx.fillText(x,startY? w/2:w/2,startY+i*lineH));
 ctx.fillStyle="rgba(255,255,255,.22)";ctx.fillRect(38,h*.96,w-76,6);ctx.fillStyle=palettes[2];ctx.fillRect(38,h*.96,(w-76)*p,6);
 ctx.restore();
}
async function preloadSceneImages(){const jobs=storyboard.filter(s=>s.imageData).map(s=>new Promise((resolve,reject)=>{const img=awaitImageCache(s.imageData);if(img.complete&&img.naturalWidth)return resolve();img.onload=()=>resolve();img.onerror=()=>reject(Error("Salah satu gambar AI gagal dimuat."))}));await Promise.all(jobs)}
function downloadFileBlob(blob,name){
 const bridge=window.SamoedraAndroid;
 if(bridge&&typeof bridge.startSaveFile==="function"&&typeof bridge.appendSaveFileChunk==="function"&&typeof bridge.finishSaveFile==="function"&&typeof FileReader!=="undefined"){
  const reader=new FileReader();
  reader.onload=()=>{try{const data=String(reader.result||"").split(",")[1]||"";bridge.startSaveFile(name,blob.type||"application/octet-stream");const chunkSize=256*1024;for(let i=0;i<data.length;i+=chunkSize)bridge.appendSaveFileChunk(data.slice(i,i+chunkSize));bridge.finishSaveFile()}catch(error){status("renderStatus","Gagal menyimpan file ke Android: "+error.message,"error")}};
  reader.onerror=()=>status("renderStatus","Gagal membaca file hasil produksi.","error");
  reader.readAsDataURL(blob);return;
 }
 const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
$("renderVideo").addEventListener("click",async()=>{
 if(!storyboard.length){status("renderStatus","Buat storyboard terlebih dahulu.","warning");return}
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){status("renderStatus","Browser ini belum mendukung perekaman video. Gunakan Chrome versi terbaru.","error");return}
 const button=$("renderVideo");button.disabled=true;status("renderStatus","Menyiapkan video "+($("videoFormat")?.value||"9:16")+" dari storyboard...","loading");
 try{
  status("renderStatus","Memuat seluruh gambar adegan dan menyiapkan audio...","loading");await preloadSceneImages();const canvas=document.createElement("canvas");const format=$("videoFormat")?.value||"9:16";const dimensions=format==="16:9"?[1920,1080]:format==="1:1"?[1080,1080]:[1080,1920];canvas.width=dimensions[0];canvas.height=dimensions[1];
  const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas tidak tersedia.");
  const stream=canvas.captureStream(25);let audioContext=null,audioSource=null,audioDestination=null;if(generatedVoiceBuffer){audioContext=new AudioContext();await audioContext.resume();audioDestination=audioContext.createMediaStreamDestination();audioSource=audioContext.createBufferSource();audioSource.buffer=generatedVoiceBuffer;audioSource.connect(audioDestination);audioDestination.stream.getAudioTracks().forEach(track=>stream.addTrack(track))}const mime=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(x=>MediaRecorder.isTypeSupported(x));
  if(!mime)throw Error("Format WebM tidak didukung browser ini.");
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000}),chunks=[];
  recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const stopped=new Promise((resolve,reject)=>{recorder.onstop=resolve;recorder.onerror=()=>reject(Error("Perekaman video gagal."))});
  let durations=storyboard.map(s=>Math.max(2,Number(s.duration_seconds)||5));let total=durations.reduce((a,b)=>a+b,0);if(generatedVoiceBuffer&&generatedVoiceBuffer.duration>0&&total>0){const target=generatedVoiceBuffer.duration;const factor=target/total;durations=durations.map((v,i)=>i===durations.length-1?Math.max(.1,target-durations.slice(0,-1).reduce((a,b)=>a+b,0)):v*factor);total=durations.reduce((a,b)=>a+b,0);}
  let elapsed=0;recorder.start(250);if(audioSource)audioSource.start();
  for(let i=0;i<storyboard.length;i++){
   const scene=storyboard[i],duration=durations[i],start=performance.now();
   await new Promise(resolve=>{const frame=now=>{const t=Math.min(duration,(now-start)/1000);renderVisualFrame(ctx,canvas.width,canvas.height,scene,i,storyboard.length,t,duration);const pct=Math.round((elapsed+t)/total*100);$("renderProgress").textContent="Merender adegan "+(i+1)+" dari "+storyboard.length+" • "+pct+"%";if(t<duration)requestAnimationFrame(frame);else{elapsed+=duration;resolve()}};requestAnimationFrame(frame)});
  }
  recorder.stop();await stopped;stream.getTracks().forEach(track=>track.stop());if(audioContext)await audioContext.close();
  const blob=new Blob(chunks,{type:mime});if(!blob.size)throw Error("File video kosong.");
  const videoUrl=URL.createObjectURL(blob);$("videoPreview").src=videoUrl;$("videoPreviewWrap").hidden=false;
  const isMp4=mime.startsWith("video/mp4");downloadFileBlob(blob,isMp4?"samoedra-video.mp4":"samoedra-video.webm");
  status("renderStatus","Video berhasil dibuat dengan audio voice-over. Format: "+(isMp4?"MP4":"WebM (browser ini belum mendukung ekspor MP4 langsung)")+".","success");
  $("renderProgress").textContent="Selesai • "+Math.round(total)+" detik • "+canvas.width+" × "+canvas.height+" • "+format+" • "+(isMp4?"MP4":"WebM");
 }catch(e){status("renderStatus","Render gagal: "+e.message,"error");$("renderProgress").textContent="Render belum selesai."}
 finally{button.disabled=false}
});

let generatedVoiceUrl="",generatedVoiceBuffer=null;
$("generateVisuals").addEventListener("click",async()=>{
 if(!storyboard.length){status("visualStatus","Buat storyboard terlebih dahulu.","warning");return}
 const b=$("generateVisuals");b.disabled=true;
 try{for(let i=0;i<storyboard.length;i++){
  status("visualStatus","Membuat gambar AI adegan "+(i+1)+" dari "+storyboard.length+"...","loading");
  const d=await callAI({action:"generate-image",prompt:storyboard[i].visual_prompt+" Visual style: "+$("visualStyle").value+". Scene: "+storyboard[i].title});
  storyboard[i].imageData="data:"+(d.mime_type||"image/png")+";base64,"+d.image_base64;storyboard[i].imageProvider=d.provider||d.model||"AI";
  const card=$("scenes").querySelectorAll(".scene")[i];if(card){let img=card.querySelector("img.scene-image");if(!img){img=document.createElement("img");img.className="scene-image";img.alt="Visual adegan "+(i+1);card.prepend(img)}img.src=storyboard[i].imageData}
 }const providers=[...new Set(storyboard.map(x=>x.imageProvider).filter(Boolean))];status("visualStatus","Visual semua adegan siap. Sumber: "+providers.join(", ")+". Visual fallback digunakan bila layanan gambar AI tidak tersedia.","success")}
 catch(e){status("visualStatus","Gagal membuat gambar: "+e.message+" Periksa akses model gambar, kuota, dan billing Gemini.","error")}
 finally{b.disabled=false}
});
function audioBase64ToBytes(base64){const binary=atob(base64),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes.buffer;}
$("generateVoice").addEventListener("click",async()=>{
 const text=$("script").value.trim();if(!text){status("aiVoiceStatus","Buat naskah terlebih dahulu.","warning");return}
 const b=$("generateVoice");b.disabled=true;status("aiVoiceStatus",(($("voiceProvider")?.value||"elevenlabs")==="elevenlabs"?"ElevenLabs":"OpenAI")+" sedang membuat voice-over...","loading");
 try{const provider=$("voiceProvider")?.value||"elevenlabs";const emotionLabels={story:"natural, warm storyteller",curious:"curious and intrigued",dramatic:"dramatic and emotionally intense",mysterious:"mysterious, suspenseful and restrained",warm:"warm, friendly and reassuring",serious:"firm, serious and authoritative"};const emotion=emotionLabels[$("emotion")?.value||"story"]||emotionLabels.story;const rate=Number($("voiceRate")?.value||1);const pitch=Number($("voicePitch")?.value||1);const style="Deliver as a "+emotion+". Speaking pace "+(rate<0.95?"slightly slower":rate>1.05?"slightly faster":"natural")+". Vocal pitch "+(pitch<0.95?"slightly lower":pitch>1.05?"slightly higher":"natural")+". Use expressive pauses and clear emphasis. Sound conversational, not like reading a list. Preserve exact wording.";const d=await callAI(provider==="elevenlabs"?{action:"generate-elevenlabs-voice",text,language:$("language").value,voice_id:$("elevenVoiceId")?.value||"",style}:{action:"generate-voice",text,language:$("language").value,voice:"coral",style});
  const audioBytes=audioBase64ToBytes(d.audio_base64);const audioContext=new AudioContext();generatedVoiceBuffer=await audioContext.decodeAudioData(audioBytes.slice(0));await audioContext.close();
  generatedVoiceUrl=URL.createObjectURL(new Blob([audioBytes],{type:d.mime_type||"audio/mpeg"}));let audio=$("aiVoicePreview");if(!audio){audio=document.createElement("audio");audio.id="aiVoicePreview";audio.controls=true;$("aiVoiceStatus").after(audio)}audio.src=generatedVoiceUrl;let dl=$("downloadVoice");if(!dl){dl=document.createElement("a");dl.id="downloadVoice";dl.className="button secondary";dl.textContent="⬇ Unduh audio MP3";dl.style.display="inline-block";dl.style.marginTop="10px";audio.after(dl)}dl.href=generatedVoiceUrl;dl.download="samoedra-voice-over.mp3";dl.style.display="inline-block";
  status("aiVoiceStatus","Voice-over AI siap. Dengarkan atau unduh MP3; audio juga disatukan saat render.","success");
 }catch(e){generatedVoiceBuffer=null;status("aiVoiceStatus","Voice-over AI gagal: "+e.message+" Untuk ElevenLabs, periksa ELEVENLABS_API_KEY, Voice ID, dan kuota akun.","error")}
 finally{b.disabled=false}
});

$("downloadClaude")?.addEventListener("click",async()=>{
 const button=$("downloadClaude");button.disabled=true;
 try{
  const format=$("videoFormat")?.value||"9:16";
  let audioAsset=null;
  if(generatedVoiceUrl){
   const response=await fetch(generatedVoiceUrl);const bytes=new Uint8Array(await response.arrayBuffer());let binary="";
   for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
   audioAsset={filename:"samoedra-voice-over.mp3",mime_type:"audio/mpeg",base64:btoa(binary)};
  }
  const scenes=storyboard.map((scene,i)=>({...scene,scene_number:i+1,image_data_url:scene.imageData||null}));
  const project={app:"SAMOEDRA AI SHORTS STUDIO",version:"1.4.0",handoff:"Claude AI video production",workflow:["ChatGPT: riset, ide, naskah, storyboard","ElevenLabs: voice-over MP3","Claude AI: produksi video final"],format,topic:$("topic").value,language:$("language").value,duration:$("duration").value,visual_style:$("visualStyle").value,script:$("script").value,storyboard:scenes,assets:{voice_over:audioAsset,images_included:scenes.filter(s=>s.image_data_url).length,images_total:scenes.length},voice_over:{provider:$("voiceProvider")?.value||"elevenlabs",instruction:"Gunakan audio MP3 terlampir sebagai narasi utama. Jangan membuat ulang atau mengubah kata-kata naskah."},render_instructions:"Buat video bergerak sungguhan, bukan slideshow statis. Animasikan tiap adegan dengan gerakan kamera dan gerakan lingkungan yang relevan; jaga konsistensi karakter; sinkronkan adegan dengan audio narasi; tambahkan subtitle sesuai bahasa naskah, musik latar halus, dan efek suara. Ekspor MP4 sesuai rasio yang dipilih. Jika kemampuan atau aset tidak tersedia, jelaskan keterbatasannya dan jangan mengaku sudah merender video.",handoff_note:audioAsset?"Audio MP3 dan gambar yang sudah dibuat disertakan sebagai data di paket ini.":"Audio belum tersedia. Buat voice-over di tahap ElevenLabs sebelum produksi final.",created_at:new Date().toISOString()};
  const blob=new Blob([JSON.stringify(project,null,2)],{type:"application/json"});
  downloadFileBlob(blob,"samoedra-claude-production-package.json");
  status("renderStatus","Paket Claude siap: "+scenes.filter(s=>s.image_data_url).length+"/"+scenes.length+" gambar dan "+(audioAsset?"audio MP3":"tanpa audio")+". Unggah JSON ini ke Claude bersama instruksi produksi.","success");
 }catch(e){status("renderStatus","Gagal menyiapkan paket Claude: "+e.message,"error")}
 finally{button.disabled=false}
});
