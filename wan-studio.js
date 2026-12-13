const $=id=>document.getElementById(id);
const WORKER_URL="https://samoedra-animation-lab.nicksoas.workers.dev";
const status=(message,kind="info")=>{const el=$("status");el.textContent=message;el.dataset.kind=kind};
const base=()=>String($("server").value||"").trim().replace(/\/+$/,"");
const headers=()=>{const token=$("token").value.trim();return token?{Authorization:"Bearer "+token}:{}};
let previewUrl=null,jobTimer=null,activeVideoUrl=null;
try{$("server").value=localStorage.getItem("samoedra.video.server")||"";$("token").value=localStorage.getItem("samoedra.video.token")||""}catch{}
$("server").addEventListener("change",()=>{try{localStorage.setItem("samoedra.video.server",$("server").value.trim())}catch{}});
$("token").addEventListener("change",()=>{try{localStorage.setItem("samoedra.video.token",$("token").value)}catch{}});
$("photo").addEventListener("change",()=>{
 const file=$("photo").files[0];if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;
 $("photoBox").innerHTML="Pilih gambar";$("result").hidden=true;
 if(file){previewUrl=URL.createObjectURL(file);const img=document.createElement("img");img.src=previewUrl;img.alt="Karakter referensi";$("photoBox").replaceChildren(img);status("Gambar karakter siap. Sekarang tulis cerita animasinya.")}
});
async function preparePrompt(story){
 const response=await fetch(WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"prepare-animation-prompt",prompt:story})});
 const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||"AI pemahaman cerita tidak tersedia.");return data;
}
$("health").addEventListener("click",async()=>{
 if(!base()){status("Masukkan alamat server GPU Wan 2.1 terlebih dahulu.","error");return}
 status("Memeriksa server video...","busy");
 try{const r=await fetch(base()+"/health");const d=await r.json();if(!r.ok)throw new Error("HTTP "+r.status);
 status("Server merespons. Kode Wan: "+(d.wan_repo_exists?"tersedia":"belum terpasang")+"; model: "+(d.model_dir_exists?"tersedia":"belum terpasang")+".","success")}
 catch(e){status("Server video belum bisa dihubungi: "+e.message,"error")}
});
$("generate").addEventListener("click",async()=>{
 const file=$("photo").files[0],story=$("prompt").value.trim();
 if(!file){status("Pilih gambar karakter terlebih dahulu.","error");return}
 if(!story){status("Tulis cerita animasi terlebih dahulu.","error");return}
 if(!base()){status("Server model video belum dihubungkan. Buka Pengaturan Koneksi AI dan masukkan alamat HTTPS server Wan 2.1.","error");return}
 if(file.size>20*1024*1024){status("Ukuran gambar maksimal 20 MB.","error");return}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){status("Gunakan gambar JPG, PNG, atau WebP.","error");return}
 clearTimeout(jobTimer);$("generate").disabled=true;$("result").hidden=true;
 try{
  status("AI sedang memahami cerita dan menyusun instruksi gerakan...","busy");
  const prepared=await preparePrompt(story);
  status("Instruksi video siap. Mengirim karakter dan prompt ke model video "+ "Wan 2.1...","busy");
  const form=new FormData();form.append("image",file);form.append("prompt",prepared.prompt);form.append("size",$("size").value);
  const response=await fetch(base()+"/v1/generate",{method:"POST",headers:headers(),body:form});
  const data=await response.json();if(!response.ok)throw new Error(data.detail||"Server video menolak permintaan (HTTP "+response.status+").");
  status("Model video menerima permintaan. AI sedang membuat animasi...\nID proses: "+data.job_id,"busy");
  await poll(data.job_id);
 }catch(e){status("Belum berhasil membuat video: "+e.message,"error");$("generate").disabled=false}
});
async function poll(id){
 try{
  const response=await fetch(base()+"/v1/jobs/"+encodeURIComponent(id),{headers:headers()});
  const data=await response.json();if(!response.ok)throw new Error(data.detail||"Gagal membaca status proses.");
  status((data.message||"Model sedang memproses video...")+"\nStatus: "+data.status+" · "+(data.progress||0)+"%","busy");
  if(data.status==="completed"){
   const videoResponse=await fetch(base()+"/v1/jobs/"+encodeURIComponent(id)+"/video",{headers:headers()});
   if(!videoResponse.ok)throw new Error("Video selesai tetapi gagal diambil dari server.");
   const blob=await videoResponse.blob();if(activeVideoUrl)URL.revokeObjectURL(activeVideoUrl);activeVideoUrl=URL.createObjectURL(blob);
   $("output").src=activeVideoUrl;$("download").href=activeVideoUrl;$("download").download="samoedra-animation-"+id.slice(0,8)+".mp4";$("result").hidden=false;
   status("Selesai. Video animasi dibuat oleh model AI Wan 2.1.","success");$("generate").disabled=false;return;
  }
  if(data.status==="failed")throw new Error(data.message+(data.error?"\n"+data.error:""));
  jobTimer=setTimeout(()=>poll(id),6000);
 }catch(e){status("Proses video gagal: "+e.message,"error");$("generate").disabled=false}
}