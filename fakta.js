const $ = id => document.getElementById(id);
const endpoint = () => String(window.SAMOEDRA_AI_ENDPOINT || "").trim().replace(/\/$/, "");
function status(message, type="info") { $("factStatus").textContent = message; $("factStatus").dataset.type = type; }
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function renderResult(data) {
  $("factTitle").textContent = data.title || "Fakta menarik";
  $("factHook").textContent = data.hook || "";
  $("factScript").value = data.script || (data.scenes || []).map(s => s.description).join("\n\n");
  const total = (data.scenes || []).reduce((sum, s) => sum + Number(s.duration_seconds || 0), 0);
  $("durationLabel").textContent = Math.round(total) + " detik";
  const root = $("sceneList"); root.innerHTML = "";
  (data.scenes || []).forEach((scene, index) => {
    const card = document.createElement("article"); card.className = "scene";
    const time = scene.time_range || (index + 1);
    card.innerHTML = '<div class="scene-top"><b>ADEGAN ' + (index + 1) + ' • ' + escapeHtml(time) + '</b><span class="hint">' + Number(scene.duration_seconds || 0) + ' dtk</span></div><p>' + escapeHtml(scene.description || "") + '</p><label>Prompt visual AI</label><textarea rows="3" readonly>' + escapeHtml(scene.visual_prompt || "") + '</textarea>';
    root.appendChild(card);
  });
  const sources = $("sourceList"); sources.innerHTML = "";
  (data.sources || []).forEach(source => {
    const li = document.createElement("li");
    if (source.url && /^https:\/\//i.test(source.url)) {
      const a = document.createElement("a"); a.href = source.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = source.name || source.url; li.appendChild(a);
    } else li.textContent = source.name || "Sumber tidak dicantumkan";
    sources.appendChild(li);
  });
  if (!sources.children.length) sources.innerHTML = "<li>Sumber spesifik tidak diberikan AI; lakukan verifikasi mandiri.</li>";
  $("factCheckNote").textContent = data.fact_check_note || "Periksa sumber sebelum menerbitkan. AI dapat membuat kesalahan.";
}
$("generateFact").addEventListener("click", async () => {
  const url = endpoint();
  if (!url) { status("Belum tersambung: alamat Cloudflare Worker belum diisi di ai-config.js.", "error"); return; }
  const button = $("generateFact"); button.disabled = true; button.textContent = "Menghubungi Gemini...";
  status("Gemini sedang menyusun fakta, narasi, dan 6 adegan...", "loading");
  try {
    const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      action: "generate-fact", category: $("category").value, topic: $("topic").value.trim(), language: $("language").value, duration_seconds: 39
    }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || ("Server merespons " + response.status));
    if (!Array.isArray(data.scenes) || !data.scenes.length) throw new Error("Hasil AI tidak memiliki storyboard.");
    const total = data.scenes.reduce((sum, s) => sum + Number(s.duration_seconds || 0), 0);
    if (Math.round(total) !== 39) throw new Error("Durasi hasil bukan 39 detik. Silakan coba lagi.");
    renderResult(data); status("Berhasil! Gemini membuat naskah dan storyboard 39 detik.", "success");
  } catch (error) { status("Gagal: " + error.message, "error"); }
  finally { button.disabled = false; button.textContent = "✦ GENERATE FAKTA 39 DETIK"; }
});
$("speakFact").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) { status("Text-to-speech tidak didukung browser ini.", "error"); return; }
  speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance($("factScript").value);
  utterance.lang = $("language").value === "English" ? "en-US" : "id-ID"; speechSynthesis.speak(utterance);
});
$("copyFact").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("factScript").value); status("Naskah berhasil disalin.", "success"); }
  catch { $("factScript").select(); status("Pilih teks lalu salin secara manual.", "warning"); }
});
if (endpoint()) status("Alamat Worker terdeteksi. Tekan Generate untuk menguji Gemini.", "success");
else status("Belum tersambung: Worker belum dideploy atau URL belum diisi.", "warning");
