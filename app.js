const $=id=>document.getElementById(id);
let scenes=[];
const CONFIG={genre:"Fantasy",language:"Indonesian",duration:30,visualStyle:"Anime cinematic"};
function readProductionSettings(){CONFIG.genre=$("genre")?.value||"Fantasy";CONFIG.language=$("language")?.value||"Indonesian";}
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
 readProductionSettings();
 const customIdea=$("customIdea")?.value.trim()||"";
 const h=pick(heroes),t=pick(threats),p=pick(places),e=pick(endings);
 const title=CONFIG.language==="English"?pick(["The Last Ember","Whispers Above","Dawn of the Hidden Flame"]):pick(["Bara Terakhir","Bisikan di Langit","Fajar Api Tersembunyi","Penjaga Senja"]);
 const pairs=[
  ["A strange silence falls over the world.","Keheningan aneh menyelimuti dunia."],
  [h.id+" discovers that "+t.en+".",h.id+" menemukan bahwa "+t.id+"."],
  ["Guided by a mysterious signal, "+h.id+" rushes toward "+p.en+".","Dipandu sinyal misterius, "+h.id+" bergegas menuju "+p.id+"."],
  ["The enemy reveals its true form. "+h.id+" awakens "+h.power+".","Musuh menunjukkan wujud aslinya. "+h.id+" membangkitkan "+h.powerIdn+"."],
  ["At the final moment, "+e.en+".","Pada saat terakhir, "+e.id+"."]
 ];
 if(customIdea){pairs[0]=[customIdea,customIdea];pairs[1]=[h.id+" discovers a secret connected to: "+customIdea,h.id+" menemukan rahasia yang berkaitan dengan: "+customIdea];}
 const actionsEn=["looks around as the strange silence falls, cloak and hair moving in the wind","runs fast across the rooftops toward the danger, arms and legs in clear motion","leaps forward and dodges an incoming shadow attack, dynamic full-body movement","raises the glowing weapon and performs a powerful sweeping strike","lands, catches their breath, and looks toward the rising dawn"];
 const actionsId=["menoleh waspada saat keheningan aneh menyelimuti dunia, jubah dan rambut tertiup angin","berlari cepat melintasi atap menuju bahaya, tangan dan kaki bergerak jelas","melompat ke depan dan menghindari serangan bayangan, seluruh tubuh bergerak dinamis","mengangkat senjata bercahaya dan melancarkan tebasan kuat","mendarat, mengatur napas, lalu menatap fajar yang mulai terbit"];
 const localScenes=pairs.map((pair,i)=>({title:(CONFIG.language==="English"?"Scene ":"Adegan ")+(i+1),description:CONFIG.language==="English"?pair[0]:pair[1],prompt:CONFIG.language==="English"?"Cinematic anime vertical 9:16, consistent character "+h.id+" ("+h.role+"), "+actionsEn[i]+", "+(i===0?"wide establishing shot":i===4?"emotional heroic finale":"dynamic full-body action shot")+", dramatic lighting, detailed anime background, "+pair[0]:"Anime sinematik vertikal 9:16, karakter konsisten "+h.id+" ("+h.idn+"), "+actionsId[i]+", "+(i===0?"bidikan pembuka lebar":i===4?"akhir heroik emosional":"bidikan aksi seluruh tubuh yang dinamis")+", pencahayaan dramatis, latar anime detail, "+pair[1],duration_seconds:6}));
 $("title").value=title+" — "+h.id;
 $("storyIdea").value=CONFIG.language==="English"?pairs[1][0]:pairs[1][1];
 $("script").value=pairs.map(x=>CONFIG.language==="English"?x[0]:x[1]).join("\n\n");
 scenes=localScenes; normalizeDurations(); $("voiceText").value=scenes.map(s=>s.description).join(" ");
 render(); setStatus("Mode GRATIS aktif: cerita dan storyboard dibuat langsung di perangkat, tanpa API key, billing, atau internet. Ini generator template lokal, bukan AI cloud.","success");
 $("scenes").scrollIntoView({behavior:"smooth",block:"start"});
}
async function generateWithAI(){
 const url=endpoint();
 if(!url){generateLocalStory();return}
 readProductionSettings();
 const btn=$("generate");btn.disabled=true;btn.textContent="Sedang membuat cerita...";
 setStatus("Menghubungi AI untuk membuat ide, naskah, karakter, dan storyboard...", "loading");
 try{
  const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"generate-story",genre:CONFIG.genre,language:CONFIG.language,duration_seconds:CONFIG.duration,visual_style:CONFIG.visualStyle,title:$("title").value.trim(),premise:$("customIdea").value.trim()})});
  if(!response.ok)throw new Error("Server AI merespons "+response.status);
  const data=await response.json();
  if(!data.title||!Array.isArray(data.scenes)||!data.scenes.length)throw new Error("Format hasil AI tidak sesuai.");
  $("title").value=data.title;
  $("storyIdea").value=data.logline||"";
  $("script").value=data.script||"";
  scenes=data.scenes.slice(0,8).map((s,i)=>({title:s.title||"Adegan "+(i+1),description:s.description||"",prompt:s.visual_prompt||s.prompt||"",duration:Number(s.duration_seconds)||30/Math.min(6,data.scenes.length)}));
  normalizeDurations();$("voiceText").value=scenes.map(s=>s.description).join(" ");
  render();setStatus("Berhasil! AI membuat cerita anime dalam "+(CONFIG.language==="English"?"English":"Bahasa Indonesia")+" saja.", "success");
  $("scenes").scrollIntoView({behavior:"smooth",block:"start"});
 }catch(err){setStatus("Gagal membuat cerita AI: "+err.message,"error")}
 finally{btn.disabled=false;btn.textContent="✦ Buat cerita + storyboard gratis"}
}
$("generate").addEventListener("click",generateWithAI);
$("genre").addEventListener("change",readProductionSettings);
$("language").addEventListener("change",readProductionSettings);
$("make").addEventListener("click",()=>{
 const t=$("script").value.trim();if(!t){setStatus("Masukkan cerita atau gunakan tombol AI untuk membuat cerita otomatis.","warning");return}
 const chunks=t.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean).slice(0,8);
 scenes=chunks.map((x,i)=>({title:(CONFIG.language==="English"?"Scene ":"Adegan ")+(i+1),description:x,prompt:(CONFIG.language==="English"?"Cinematic anime vertical 9:16. ":"Anime sinematik vertikal 9:16. ")+x,duration:30/chunks.length}));
 normalizeDurations();$("voiceText").value=t;render();
});
$("add").addEventListener("click",()=>{scenes.push({title:"Adegan baru",description:"",prompt:"Anime cinematic vertical 9:16",duration:5});normalizeDurations();render()});
function project(){return {app:"SAMOEDRA ANIMATION LAB",version:"0.5",config:CONFIG,title:$("title").value,storyIdea:$("storyIdea").value,script:$("script").value,scenes,updated:new Date().toISOString()}}
$("save").addEventListener("click",()=>{try{localStorage.setItem("samoedra-project",JSON.stringify(project()));setStatus("Proyek tersimpan di perangkat ini.","success")}catch(e){setStatus("Penyimpanan tidak tersedia.","error")}});
$("download").addEventListener("click",()=>downloadBlob(new Blob([JSON.stringify(project(),null,2)],{type:"application/json"}),"samoedra-project.json"));
function downloadBlob(blob,name){
 const bridge=window.SamoedraAndroid;
 if(bridge&&typeof bridge.startSaveFile==="function"&&typeof FileReader!=="undefined"){
  const reader=new FileReader();
  reader.onload=()=>{try{const data=String(reader.result||"").split(",")[1]||"";bridge.startSaveFile(name,blob.type||"application/octet-stream");const chunkSize=256*1024;for(let i=0;i<data.length;i+=chunkSize)bridge.appendSaveFileChunk(data.slice(i,i+chunkSize));bridge.finishSaveFile()}catch(error){setStatus("Gagal mengirim file ke penyimpanan Android: "+error.message,"error")}};
  reader.onerror=()=>setStatus("Gagal membaca file hasil render.","error");
  reader.readAsDataURL(blob);return;
 }
 const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)
}
$("speak").addEventListener("click",()=>{if(!("speechSynthesis"in window)){setStatus("Suara tidak didukung browser ini.","error");return}speechSynthesis.cancel();const text=$("voiceText").value||scenes.map(s=>s.description).join(". ");const u=new SpeechSynthesisUtterance(text);u.lang=(($("language")?.value||"Indonesian")==="English")?"en-US":"id-ID";speechSynthesis.speak(u)});
$("stop").addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel()});
function wrap(ctx,text,x,y,maxWidth,lineHeight,maxLines=4){ctx.textAlign="center";let line="",n=0;for(const word of String(text||"").split(/\s+/)){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;n++;if(n>=maxLines-1)break}else line=test}if(line)ctx.fillText(line,x,y)}
function drawFrame(ctx,w,h,scene,index,total,elapsed,duration){
 const p=Math.max(0,Math.min(1,elapsed/duration)),seed=index*71+13;
 const palettes=[["#101a3c","#44215f","#ff9b70"],["#081b35","#164e63","#67e8f9"],["#25103d","#6b245e","#f9a8d4"],["#101b2b","#34515c","#a7f3d0"],["#201333","#5b2c54","#fbbf24"]];
 const pal=palettes[index%palettes.length],camera=1+p*.045+Math.sin(elapsed*1.4)*.012;
 ctx.save();ctx.translate(w/2,h/2);ctx.scale(camera,camera);ctx.translate(-w/2,-h/2);
 const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,pal[0]);sky.addColorStop(.58,pal[1]);sky.addColorStop(1,"#080713");ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 // distant moon and stars
 const moonX=w*(.72+Math.sin(index+elapsed*.12)*.04),moonY=h*.22;
 const moon=ctx.createRadialGradient(moonX,moonY,4,moonX,moonY,150);moon.addColorStop(0,pal[2]+"cc");moon.addColorStop(1,pal[2]+"00");ctx.fillStyle=moon;ctx.fillRect(moonX-160,moonY-160,320,320);
 ctx.fillStyle="#fff4e8";ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(moonX,moonY,43,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 for(let i=0;i<65;i++){const x=((i*137+seed*19)%w),y=((i*223+seed*31)%Math.floor(h*.58));const tw=.35+.65*Math.abs(Math.sin(elapsed*2+i));ctx.globalAlpha=tw;ctx.fillStyle="#fff";ctx.fillRect(x,y,2+(i%3),2+(i%3))}
 ctx.globalAlpha=1;
 // layered mountains and skyline
 const mountain=(base,amp,color,phase)=>{ctx.beginPath();ctx.moveTo(0,h);for(let x=0;x<=w+20;x+=20){const y=base-Math.abs(Math.sin(x*.006+phase))*amp-Math.abs(Math.cos(x*.012+phase))*amp*.3;ctx.lineTo(x,y)}ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle=color;ctx.fill()};
 mountain(h*.63,115,"#11162d",index*.7);mountain(h*.7,75,"#0b1022",index*.4+2);
 const forest=/forest|hutan|tree|pohon/i.test((scene.prompt||"")+" "+scene.description);
 if(forest){for(let i=0;i<13;i++){const x=i*w/12-15,base=h*.78,hh=150+(i*47%150);ctx.fillStyle=i%2?"#0d3b3b":"#123e4b";ctx.beginPath();ctx.moveTo(x,base-hh);ctx.lineTo(x-55,base-35);ctx.lineTo(x-23,base-48);ctx.lineTo(x-70,base+5);ctx.lineTo(x+70,base+5);ctx.lineTo(x+24,base-48);ctx.lineTo(x+57,base-35);ctx.closePath();ctx.fill();ctx.fillStyle="#8de5d0";ctx.globalAlpha=.5;ctx.fillRect(x-2,base-hh+35,4,20);ctx.globalAlpha=1}}
 else{for(let i=0;i<12;i++){const x=i*w/11-20,bh=100+(i*67%180),bw=50+(i*13%28);ctx.fillStyle=i%2?"#101629":"#151a31";ctx.fillRect(x,h*.78-bh,bw,bh);for(let yy=h*.78-bh+20;yy<h*.78-10;yy+=28)for(let xx=x+10;xx<x+bw-8;xx+=19){ctx.fillStyle=(i+Math.floor(yy))%3?"#f8c978":"#8be9e0";ctx.globalAlpha=.48;ctx.fillRect(xx,yy,6,9)}}ctx.globalAlpha=1}
 // glowing ground and animated speed streaks
 const ground=ctx.createLinearGradient(0,h*.76,0,h);ground.addColorStop(0,"#281b3d");ground.addColorStop(1,"#070812");ctx.fillStyle=ground;ctx.fillRect(0,h*.76,w,h*.24);
 for(let i=0;i<18;i++){const y=h*(.79+(i%8)*.027),x=((i*97+elapsed*(90+i*9))%(w+100))-50;ctx.strokeStyle=pal[2];ctx.globalAlpha=.12+(i%4)*.04;ctx.lineWidth=1+(i%3);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+50+i*3,y-8);ctx.stroke()}ctx.globalAlpha=1;
 // aura behind the hero
 const hx=w*(.5+Math.sin(elapsed*1.6+index)*.055),hy=h*.68+Math.sin(elapsed*3)*8;
 const aura=ctx.createRadialGradient(hx,hy,10,hx,hy,245);aura.addColorStop(0,pal[2]+"66");aura.addColorStop(1,pal[2]+"00");ctx.fillStyle=aura;ctx.fillRect(hx-250,hy-250,500,500);
 // Character action is derived from each scene prompt/narration.
 const actionText=((scene.prompt||"")+" "+(scene.description||"")).toLowerCase();
 const explicitRun=/run|running|lari|berlari|chase|mengejar/.test(actionText);
 const explicitJump=/jump|leap|melompat|terbang|fly/.test(actionText);
 const explicitAttack=/attack|slash|fight|strike|serang|menyerang|tebas|bertarung/.test(actionText);
 const explicitWalk=/walk|walking|jalan|berjalan|approach|mendekat/.test(actionText);
 // Give every storyboard shot a distinct default action when its prompt is only descriptive.
 const hasExplicitAction=explicitRun||explicitJump||explicitAttack||explicitWalk;
 const isRun=explicitRun||(!hasExplicitAction&&(index===1||index===2));
 const isJump=explicitJump||(!hasExplicitAction&&index===2);
 const isAttack=explicitAttack||(!hasExplicitAction&&index===3);
 const isWalk=explicitWalk||(!hasExplicitAction&&index===1);
 const cycle=elapsed*(isRun?10:isWalk?5:3.4);
 const stride=Math.sin(cycle);
 const jumpLift=isJump?Math.abs(Math.sin(elapsed*3.2))*48:0;
 // Anime hero with independently moving legs, arms, cloak and sword.
 ctx.save();ctx.translate(hx,hy-jumpLift);
 const bob=Math.sin(cycle*2)* (isRun?10:5);
 const lean=isRun?.22:isAttack?-.12:Math.sin(p*Math.PI)*.045;
 ctx.rotate(lean);ctx.translate(0,bob);
 // cloak swings with movement
 ctx.fillStyle="#090b19";ctx.beginPath();ctx.moveTo(-35,-105);ctx.quadraticCurveTo(-88,-35- stride*8,-105+stride*13,95);ctx.lineTo(-58,78);ctx.lineTo(0,112);ctx.lineTo(58,78);ctx.lineTo(102-stride*13,95);ctx.quadraticCurveTo(82,-40,35,-105);ctx.closePath();ctx.fill();
 // legs: visible stepping motion
 ctx.lineCap="round";ctx.strokeStyle="#11172d";ctx.lineWidth=25;
 ctx.beginPath();ctx.moveTo(-19,65);ctx.lineTo(-25+stride*(isRun?30:13),116);ctx.lineTo(-37+stride*(isRun?45:18),151);ctx.moveTo(19,65);ctx.lineTo(25-stride*(isRun?30:13),116);ctx.lineTo(38-stride*(isRun?45:18),151);ctx.stroke();
 ctx.strokeStyle="#26345b";ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(-37+stride*(isRun?45:18),151);ctx.lineTo(-13+stride*(isRun?45:18),151);ctx.moveTo(38-stride*(isRun?45:18),151);ctx.lineTo(62-stride*(isRun?45:18),151);ctx.stroke();
 // torso
 ctx.fillStyle="#26345b";ctx.beginPath();ctx.moveTo(-35,-88);ctx.lineTo(0,-65);ctx.lineTo(36,-88);ctx.lineTo(54,68);ctx.lineTo(0,100);ctx.lineTo(-55,68);ctx.closePath();ctx.fill();
 // arms swing while running; attack arm raises for a slash
 const armSwing=stride*(isRun?32:isWalk?18:7);
 ctx.strokeStyle="#f2c7b5";ctx.lineWidth=17;ctx.beginPath();
 ctx.moveTo(-34,-65);ctx.lineTo(-65-armSwing,8+(isAttack?-25:0));
 ctx.moveTo(34,-65);ctx.lineTo(68+armSwing,-4+(isAttack?-38:0));ctx.stroke();
 ctx.strokeStyle=pal[2];ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-37,-66);ctx.lineTo(-78-armSwing,14);ctx.moveTo(36,-66);ctx.lineTo(78+armSwing,6);ctx.stroke();
 // face and blinking eyes
 ctx.fillStyle="#f2c7b5";ctx.beginPath();ctx.ellipse(0,-133,39,48,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#151326";ctx.beginPath();ctx.moveTo(-42,-142);ctx.lineTo(-51,-196);ctx.lineTo(-18,-171);ctx.lineTo(-8,-213);ctx.lineTo(13,-174);ctx.lineTo(39,-205);ctx.lineTo(44,-151);ctx.quadraticCurveTo(15,-174,-42,-142);ctx.fill();
 const blink=Math.sin(elapsed*1.7+index*2)>0.985;
 ctx.fillStyle="#17172c";ctx.fillRect(-26,-137,17,blink?2:6);ctx.fillRect(10,-137,17,blink?2:6);ctx.fillStyle="#8cecff";if(!blink){ctx.fillRect(-22,-135,9,4);ctx.fillRect(14,-135,9,4)}
 ctx.strokeStyle="#a45b65";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-7,-111);ctx.lineTo(7,-111);ctx.stroke();
 // sword follows the arm and swings during attack
 ctx.save();ctx.translate(72+armSwing,-12+(isAttack?-25:0));
 const swordAngle=isAttack?-.55+Math.sin(elapsed*9)*.95:-.55+Math.sin(elapsed*2)*.12;
 ctx.rotate(swordAngle);ctx.strokeStyle="#dffaff";ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(4,-185);ctx.stroke();ctx.strokeStyle=pal[2];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(4,-185);ctx.stroke();ctx.strokeStyle="#e8c77c";ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(18,0);ctx.stroke();ctx.restore();
 // brief slash trail for attack scenes
 if(isAttack){ctx.save();ctx.rotate(-.55+Math.sin(elapsed*9)*.95);ctx.strokeStyle=pal[2];ctx.globalAlpha=.42;ctx.lineWidth=13;ctx.beginPath();ctx.arc(0,-80,155,-1.2,.35);ctx.stroke();ctx.restore()}
 ctx.restore();
 // energy particles, moving toward camera
 for(let i=0;i<36;i++){const x=(i*83+Math.sin(elapsed*2+i)*38+elapsed*(22+i%5)*8)%(w+40)-20,y=(i*149+Math.cos(elapsed*1.7+i)*70+Math.floor(elapsed*35+i*13))%(h*.8);const r=2+(i%4);ctx.fillStyle=i%2?pal[2]:"#dffaff";ctx.globalAlpha=.35+.55*Math.abs(Math.sin(elapsed*3+i));ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 // scene title and readable caption panel
 ctx.fillStyle="rgba(5,7,19,.56)";ctx.fillRect(w*.07,h*.055,w*.86,84);ctx.fillStyle=pal[2];ctx.fillRect(w*.07,h*.055,5,84);
 ctx.textAlign="left";ctx.fillStyle="#fff";ctx.font="800 26px system-ui";const english=CONFIG.language==="English";ctx.fillText(english?"SAMOEDRA • ANIME SHORT":"SAMOEDRA • FILM ANIME PENDEK",w*.105,h*.105);ctx.fillStyle="#e8dcff";ctx.font="600 22px system-ui";ctx.fillText((english?"SCENE ":"ADEGAN ")+(index+1)+" / "+total,w*.105,h*.145);
 ctx.fillStyle="rgba(5,7,19,.84)";ctx.beginPath();ctx.roundRect(w*.07,h*.805,w*.86,h*.12,18);ctx.fill();ctx.fillStyle="#fff";ctx.textAlign="center";ctx.font="600 27px system-ui";wrap(ctx,scene.description||scene.title,w/2,h*.85,w*.76,34,3);
 ctx.fillStyle="rgba(255,255,255,.18)";ctx.fillRect(w*.07,h*.95,w*.86,7);ctx.fillStyle=pal[2];ctx.fillRect(w*.07,h*.95,w*.86*p,7);
 ctx.restore();
}
$("renderVideo").addEventListener("click",async()=>{
 if(!scenes.length){setStatus("Buat storyboard terlebih dahulu.","warning");return}
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){setStatus("Browser tidak mendukung ekspor video. Coba Chrome Android terbaru.","error");return}
 const btn=$("renderVideo");btn.disabled=true;btn.textContent="Sedang merender...";
 try{
  const canvas=document.createElement("canvas");canvas.width=720;canvas.height=1280;const ctx=canvas.getContext("2d"),stream=canvas.captureStream(25),mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));if(!mime)throw new Error("Format video tidak didukung browser.");
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000}),chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};const stopped=new Promise((resolve,reject)=>{recorder.onstop=resolve;recorder.onerror=()=>reject(new Error("Gagal merekam video"))});recorder.start();
  const rawTotal=scenes.reduce((sum,s)=>sum+(Number(s.duration)||1),0)||1;scenes.forEach(s=>s.duration=30*(Number(s.duration)||1)/rawTotal);render();
  let elapsedAll=0,total=30;
  for(let i=0;i<scenes.length;i++){const s=scenes[i],dur=Number(s.duration)||30/scenes.length,start=performance.now();await new Promise(resolve=>{function tick(now){const t=Math.min(dur,(now-start)/1000);drawFrame(ctx,canvas.width,canvas.height,s,i,scenes.length,t,dur);$("renderProgress").textContent="Merender adegan "+(i+1)+" dari "+scenes.length+" • "+Math.round((elapsedAll+t)/total*100)+"%";if(t<dur)requestAnimationFrame(tick);else{elapsedAll+=dur;resolve()}}requestAnimationFrame(tick)})}
  recorder.stop();await stopped;stream.getTracks().forEach(t=>t.stop());downloadBlob(new Blob(chunks,{type:mime}),"samoedra-animation.webm");$("renderProgress").textContent="Selesai. Video WebM 30 detik berhasil diunduh.";
 }catch(e){setStatus("Ekspor gagal: "+(e.message||"kesalahan tidak diketahui"),"error");$("renderProgress").textContent="Ekspor belum berhasil."}
 finally{btn.disabled=false;btn.textContent="▶ Render & unduh video"}
});
try{const old=JSON.parse(localStorage.getItem("samoedra-project"));if(old){$("title").value=old.title||$("title").value;$("script").value=old.script||"";$("storyIdea").value=old.storyIdea||"";scenes=old.scenes||[];render()}}catch(e){}
if(endpoint())setStatus("Endpoint AI terpasang. Koneksi dan API key akan diuji saat kamu menekan tombol Generate.","success");else setStatus("Mode lokal siap: cerita template dan video animasi 2D dapat dibuat tanpa API. AI generatif cloud belum dihubungkan.","warning");
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
