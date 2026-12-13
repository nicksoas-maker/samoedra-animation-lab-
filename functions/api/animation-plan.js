const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const reply = (data, status=200) => new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export async function onRequestOptions() { return new Response(null, { headers: cors }); }

export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) return reply({ error: "Workers AI belum diaktifkan. Aktifkan binding AI pada Cloudflare Pages > Settings > Functions > Workers AI." }, 503);
    const body = await request.json();
    const prompt = String(body.prompt || "").trim().slice(0, 5000);
    if (!prompt) return reply({ error: "Prompt cerita masih kosong." }, 400);
    const system = "Kamu adalah sutradara animasi 2D. Ubah cerita pengguna menjadi rencana adegan animasi. Balas HANYA JSON valid tanpa markdown dengan bentuk: {\"scenes\":[{\"text\":\"deskripsi adegan singkat\",\"action\":\"walk|run|jump|sit|look|wave|talk|crawl|swim|climb|dodge|fall|fly|idle\",\"objects\":[\"tree\",\"snake\",\"mountain\",\"rock\",\"house\",\"cloud\",\"water\",\"sun\"],\"background\":\"field|nature|night\",\"duration\":4,\"direction\":\"right|left\"}]}. Buat 1 sampai 8 adegan sesuai urutan cerita. Pertahankan semua kejadian penting. Objek hanya yang disebut atau jelas diperlukan dalam cerita. Gunakan Bahasa Indonesia pada text. Pilih gerakan paling sesuai; jangan membuat gerakan yang tidak diminta. Durasi 3 sampai 7 detik. Jangan menambahkan karakter utama baru.";
    let result, model;
    const candidates = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct-fast", "@cf/qwen/qwen2.5-7b-instruct"];
    let lastError;
    for (const candidate of candidates) {
      try {
        result = await env.AI.run(candidate, {
          messages: [
            { role: "system", content: system },
            { role: "user", content: prompt }
          ],
          temperature: 0.25,
          max_tokens: 1600
        });
        model = candidate;
        break;
      } catch (error) { lastError = error; }
    }
    if (!result) throw lastError || new Error("Model Workers AI tidak tersedia.");
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt }
      ],
      temperature: 0.25,
      max_tokens: 1600
    });
    let raw = String(result?.response || result?.output_text || "");
    raw = raw.replace(/^\uFEFF/, "").replace(/^\`\`\`(?:json)?\s*/i, "").replace(/\s*\`\`\`$/, "").trim();
    const start = raw.indexOf("{"), end = raw.lastIndexOf("}");
    if (start < 0 || end <= start) throw new Error("AI tidak mengembalikan rencana JSON yang valid.");
    const parsed = JSON.parse(raw.slice(start, end + 1));
    const allowedActions = new Set(["walk","run","jump","sit","look","wave","talk","crawl","swim","climb","dodge","fall","fly","idle"]);
    const allowedObjects = new Set(["tree","snake","mountain","rock","house","cloud","water","sun","bird","flower","car","fence","bridge","tent"]);
    const scenes = (Array.isArray(parsed.scenes) ? parsed.scenes : []).slice(0,8).map(s => ({
      text: String(s.text || "Adegan").slice(0,180),
      action: allowedActions.has(s.action) ? s.action : "idle",
      objects: Array.isArray(s.objects) ? s.objects.filter(x => allowedObjects.has(x)) : [],
      background: ["field","nature","night"].includes(s.background) ? s.background : "field",
      duration: Math.max(3, Math.min(7, Number(s.duration) || 4)),
      direction: s.direction === "left" ? -1 : 1
    }));
    if (!scenes.length) throw new Error("AI belum menghasilkan adegan.");
    return reply({ ok: true, provider: "Cloudflare Workers AI", model, scenes });
  } catch (error) {
    return reply({ error: error.message || "AI gagal memproses prompt." }, 502);
  }
}
