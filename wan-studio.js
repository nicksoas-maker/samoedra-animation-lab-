const $=id=>document.getElementById(id);
const status=(message,kind="info")=>{const el=$("status");el.textContent=message;el.dataset.kind=kind};
const base=()=>String($("server").value||"").trim().replace(/\/+$/,"");
const headers=()=>{const token=$("token").value.trim();return token?{Authorization:"Bearer "+token}:{}};
let previewUrl=null,jobTimer=null;
$("photo").addEventListener("change",()=>{const file=$("photo").files[0];if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;$("photoPreview").hidden=!file;if(file){previewUrl=URL.createObjectURL(file);$("photoPreview").src=previewUrl;$("result").hidden=true;status("Foto siap. Isi prompt gerakan lalu buat video.")}});
$("health").addEventListener("click",async()=>{if(!base()){status("Masukkan alamat server HTTPS terlebih dahulu.","error");return}status("Memeriksa server...","busy");try{const r=await fetch(base()+"/health");if(!r.ok)throw new Error("HTTP "+r.status);const d=await r.json();status("Server merespons. Wan repo: "+(d.wan_repo_exists?"tersedia":"belum ada")+"; folder model: "+(d.model_dir_exists?"tersedia":"belum ada")+".","success")}catch(e){status("Tidak dapat menghubungi server: "+e.message,"error")}});
$("generate").addEventListener("click",async()=>{
 const file=$("photo").files[0],prompt=$("prompt").value.trim();
 if(!base()){status("Alamat server GPU wajib diisi. Server Wan belum otomatis tersedia.","error");return}
 if(!file){status("Pilih foto terlebih dahulu.","error");return}
 if(!prompt){status("Tulis gerakan yang ingin dibuat.","error");return}
 if(file.size>20*1024*1024){status("Ukuran foto maksimal 20 MB.","error");return}
 clearTimeout(jobTimer);$("generate").disabled=true;$("result").hidden=true;
 try{
  status("Mengunggah foto ke server GPU...","busy");
  const form=new FormData();form.append("image",file);form.append("prompt",prompt);form.append("size",$("size").value);
  const r=await fetch(base()+"/v1/generate",{method:"POST",headers:headers(),body:form});
  const d=await r.json();if(!r.ok)throw new Error(d.detail||"HTTP "+r.status);
  status("Permintaan diterima. ID: "+d.job_id+"\nMenunggu proses Wan 2.1...","busy");
  await poll(d.job_id);
 }catch(e){status("Gagal: "+e.message,"error");$("generate").disabled=false}
});
async function poll(id){
 try{
  const r=await fetch(base()+"/v1/jobs/"+encodeURIComponent(id),{headers:headers()});
  const d=await r.json();if(!r.ok)throw new Error(d.detail||"HTTP "+r.status);
  status((d.message||"Memproses...")+"\nStatus: "+d.status+" · "+(d.progress||0)+"%","busy");
  if(d.status==="completed"){
   const url=base()+"/v1/jobs/"+encodeURIComponent(id)+"/video";
   const videoResponse=await fetch(url,{headers:headers()});if(!videoResponse.ok)throw new Error("Video selesai tetapi gagal diunduh.");
   const blob=await videoResponse.blob();const objectUrl=URL.createObjectURL(blob);
   $("output").src=objectUrl;$("download").href=objectUrl;$("download").download="samoedra-wan21-"+id.slice(0,8)+".mp4";$("result").hidden=false;
   status("Berhasil! Video MP4 selesai dibuat oleh Wan 2.1.","success");$("generate").disabled=false;return;
  }
  if(d.status==="failed")throw new Error(d.message+(d.error?"\n"+d.error:""));
  jobTimer=setTimeout(()=>poll(id),6000);
 }catch(e){status("Proses gagal: "+e.message,"error");$("generate").disabled=false}
}