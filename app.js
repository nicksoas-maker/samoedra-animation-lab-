const $=id=>document.getElementById(id);
let scenes=[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 const root=$('scenes');
 if(!scenes.length){root.innerHTML='<div class="empty">Belum ada adegan. Masukkan ide cerita lalu tekan “Buat storyboard”.</div>';return}
 root.innerHTML='';
 scenes.forEach((s,i)=>{
  const el=document.createElement('article');el.className='scene';
  el.innerHTML='<div class="scene-top"><b>ADEGAN '+(i+1)+'</b><button class="secondary" data-del>Hapus</button></div><label>Judul adegan</label><input data-title value="'+esc(s.title)+'"><label>Deskripsi / narasi</label><textarea data-desc rows="3">'+esc(s.description)+'</textarea><label>Prompt visual (panduan gambar)</label><textarea data-prompt rows="2">'+esc(s.prompt||'')+'</textarea><label>Durasi (detik)</label><input data-duration type="number" min="2" max="15" value="'+(s.duration||4)+'">';
  root.appendChild(el);
  el.querySelector('[data-title]').addEventListener('input',e=>s.title=e.target.value);
  el.querySelector('[data-desc]').addEventListener('input',e=>s.description=e.target.value);
  el.querySelector('[data-prompt]').addEventListener('input',e=>s.prompt=e.target.value);
  el.querySelector('[data-duration]').addEventListener('change',e=>s.duration=Math.max(2,Math.min(15,Number(e.target.value)||4)));
  el.querySelector('[data-del]').addEventListener('click',()=>{scenes.splice(i,1);render()});
 });
}
function splitStory(t){
 const chunks=t.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean);
 return (chunks.length?chunks:[t]).slice(0,12).map((x,i)=>({title:'Adegan '+(i+1),description:x,prompt:'Gaya '+$('style').value+', komposisi sinematik vertikal 9:16. Visualisasikan: '+x,duration:4}));
}
$('make').addEventListener('click',()=>{
 const t=$('script').value.trim();if(!t){alert('Tulis ide cerita terlebih dahulu.');return}
 scenes=splitStory(t);$('voiceText').value=t;render();$('scenes').scrollIntoView({behavior:'smooth',block:'start'});
});
$('add').addEventListener('click',()=>{scenes.push({title:'Adegan baru',description:'',prompt:'',duration:4});render()});
function project(){return {app:'SAMOEDRA ANIMATION LAB',version:'0.2',title:$('title').value,style:$('style').value,language:$('language').value,script:$('script').value,scenes,updated:new Date().toISOString()}}
$('save').addEventListener('click',()=>{try{localStorage.setItem('samoedra-project',JSON.stringify(project()));alert('Proyek tersimpan di perangkat ini.')}catch(e){alert('Penyimpanan tidak tersedia di browser ini.')}});
$('download').addEventListener('click',()=>downloadBlob(new Blob([JSON.stringify(project(),null,2)],{type:'application/json'}),'samoedra-project.json'));
function downloadBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$('speak').addEventListener('click',()=>{if(!('speechSynthesis'in window)){alert('Fitur suara tidak didukung browser ini.');return}speechSynthesis.cancel();const text=$('voiceText').value||scenes.map(s=>s.description).join('. ');const u=new SpeechSynthesisUtterance(text);u.lang=$('language').value==='English'?'en-US':'id-ID';speechSynthesis.speak(u)});
$('stop').addEventListener('click',()=>{if('speechSynthesis'in window)speechSynthesis.cancel()});
function wrap(ctx,text,x,y,maxWidth,lineHeight,maxLines=4){let line='',n=0;for(const word of text.split(/\s+/)){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;n++;if(n>=maxLines-1)break}else line=test}if(line)ctx.fillText(line,x,y)}
function drawFrame(ctx,w,h,scene,index,total,elapsed,duration){
 const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#080510');g.addColorStop(.55,'#211039');g.addColorStop(1,'#080510');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(let k=0;k<8;k++){const x=(w*(.12+k*.11)+Math.sin(elapsed*1.4+k)*36);const y=h*.26+Math.cos(elapsed*1.1+k*2)*55;const r=25+18*Math.sin(elapsed*2+k);const glow=ctx.createRadialGradient(x,y,2,x,y,r*2);glow.addColorStop(0,'rgba(178,65,255,.28)');glow.addColorStop(1,'rgba(10,0,20,0)');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*2,0,Math.PI*2);ctx.fill()}
 ctx.textAlign='center';ctx.fillStyle='#d8b4fe';ctx.font='bold 22px system-ui';ctx.fillText('SAMOEDRA ANIMATION LAB',w/2,100);
 ctx.fillStyle='#a855f7';ctx.fillRect(w*.12,h*.22,w*.76,5);
 ctx.fillStyle='#fff';ctx.font='bold 48px system-ui';wrap(ctx,scene.title||('Adegan '+(index+1)),w/2,h*.38,w*.78,58,3);
 ctx.fillStyle='#e7def5';ctx.font='30px system-ui';wrap(ctx,scene.description,w/2,h*.55,w*.78,43,6);
 ctx.fillStyle='rgba(255,255,255,.7)';ctx.font='20px system-ui';ctx.fillText('ADEGAN '+(index+1)+' / '+total,w/2,h*.9);
 ctx.fillStyle='#593079';ctx.fillRect(w*.12,h*.93,w*.76,8);ctx.fillStyle='#d946ef';ctx.fillRect(w*.12,h*.93,w*.76*Math.min(1,elapsed/duration),8);
}
$('renderVideo').addEventListener('click',async()=>{
 if(!scenes.length){alert('Buat storyboard terlebih dahulu.');return}
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){alert('Browser ini belum mendukung ekspor video. Coba Chrome Android terbaru.');return}
 const btn=$('renderVideo');btn.disabled=true;btn.textContent='Sedang merender...';
 try{
  const canvas=document.createElement('canvas');canvas.width=720;canvas.height=1280;const ctx=canvas.getContext('2d');const stream=canvas.captureStream(25);
  const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  if(!mime)throw new Error('Format video tidak didukung browser.');
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000});const chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  const stopped=new Promise((resolve,reject)=>{recorder.onstop=resolve;recorder.onerror=()=>reject(new Error('Gagal merekam video'))});
  recorder.start();
  const total=scenes.reduce((n,s)=>n+Math.max(2,Math.min(15,Number(s.duration)||4)),0);let elapsedAll=0;
  for(let i=0;i<scenes.length;i++){
   const s=scenes[i],dur=Math.max(2,Math.min(15,Number(s.duration)||4)),start=performance.now();
   await new Promise(resolve=>{function tick(now){const t=Math.min(dur,(now-start)/1000);drawFrame(ctx,canvas.width,canvas.height,s,i,scenes.length,t,dur);$('renderProgress').textContent='Merender adegan '+(i+1)+' dari '+scenes.length+' • '+Math.round((elapsedAll+t)/total*100)+'%';if(t<dur)requestAnimationFrame(tick);else{elapsedAll+=dur;resolve()}}requestAnimationFrame(tick)});
  }
  recorder.stop();await stopped;stream.getTracks().forEach(t=>t.stop());
  downloadBlob(new Blob(chunks,{type:mime}),'samoedra-animation.webm');$('renderProgress').textContent='Selesai! Video WebM berhasil diunduh.';
 }catch(e){alert(e.message||'Ekspor gagal.');$('renderProgress').textContent='Ekspor belum berhasil.'}
 finally{btn.disabled=false;btn.textContent='▶ Render & unduh video'}
});
try{const old=JSON.parse(localStorage.getItem('samoedra-project'));if(old){$('title').value=old.title||$('title').value;$('script').value=old.script||'';$('style').value=old.style||$('style').value;$('language').value=old.language||'Indonesia';scenes=old.scenes||[];render()}}catch(e){}
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
