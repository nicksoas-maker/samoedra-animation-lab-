const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};
const json = (data, status=200) => new Response(JSON.stringify(data), {
  status,
  headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Gunakan metode POST." }, 405);
    if (!env.GEMINI_API_KEY) return json({ error: "Secret GEMINI_API_KEY belum dipasang di Cloudflare Worker." }, 503);

    try {
      const input = await request.json();
      const action = input.action || "generate-story";
      const language = input.language === "English"
        ? "Write in clear English."
        : input.language === "Both"
          ? "Write every narration and scene description in Indonesian, followed by its English translation."
          : "Tulis seluruh narasi dan deskripsi dalam Bahasa Indonesia yang alami.";

      let prompt;
      if (action === "generate-fact") {
        const category = input.category || "Fakta menarik campuran";
        prompt = `You are a careful science and general-knowledge fact-checking short-video writer.
Create a vertical 9:16 short video script with an EXACT total duration of 39 seconds.
Topic/category: ${category}.
${language}
Return ONLY valid JSON matching this schema:
{
 "title": "short compelling title",
 "hook": "spoken opening hook for the first 0-3 seconds",
 "script": "complete narration",
 "fact_check_note": "short note about what should be verified before publishing",
 "sources": [{"name":"reliable institution or publication","url":"https://..."}],
 "scenes": [
  {"title":"scene title","description":"spoken narration for this scene","visual_prompt":"detailed vertical cinematic visual prompt; no text in image","duration_seconds":number,"time_range":"00-04"}
 ]
}
Create 6 scenes. Their duration_seconds MUST sum to exactly 39. Timing should cover 00-03, 03-09, 09-17, 17-25, 25-34, 34-39 (adjust durations to sum exactly 39).
Use a surprising but genuinely factual hook, explain the fact clearly, build curiosity, and end with a memorable takeaway or question. Keep the complete narration natural and suitable for approximately 39 seconds when read at a brisk but understandable pace. Do not fabricate statistics, quotations, studies, or source URLs. Prefer primary sources and reputable institutions (universities, museums, government science agencies, peer-reviewed journals). If you cannot confidently provide a direct source URL, provide the institution/publication name and use an empty URL rather than inventing one. Clearly distinguish established facts from estimates or hypotheses. No misinformation, conspiracy framing, or fake "did you know" claims.
User's optional topic: ${input.topic || "Choose one especially surprising, well-established fact"}.
Do not include markdown fences.`;
      } else if (action === "generate-story") {
        const lang = input.language === "English"
          ? "Write EVERY user-facing story field (title, logline, script, scene titles, scene descriptions, and visual prompts) in English only. Do not include Indonesian words, translations, bilingual pairs, or mixed-language sentences."
          : "Tulis SEMUA bagian cerita yang ditampilkan kepada pengguna (judul, logline, naskah, judul adegan, deskripsi adegan, dan prompt visual) hanya dalam Bahasa Indonesia. Jangan sertakan kata-kata bahasa Inggris, terjemahan, pasangan dwibahasa, atau kalimat campuran. Gunakan istilah serapan hanya jika lazim dalam Bahasa Indonesia."
        prompt = `You are a professional anime short-film writer. Create an original anime short story for a 30-second vertical 9:16 animation. Genre: ${input.genre || "Fantasy"}. Visual style: ${input.visual_style || "cinematic anime"}. ${lang} Return ONLY valid JSON with this schema: { "title":string, "logline":string, "script":string, "scenes":[{"title":string,"description":string,"visual_prompt":string,"duration_seconds":number}] }. Create 5 or 6 scenes whose duration_seconds sum to exactly 30. Give a strong hook in first 3 seconds, clear emotional arc, and satisfying ending. Plan visible character choreography across the storyboard: opening reaction/look-around; purposeful movement or running; a leap, dodge, or other clear physical action; a confrontation/action beat suited to the genre; and a readable emotional finale. Every visual_prompt must explicitly name the character's physical action and body movement (not just mood or camera framing), while preserving the same character design, clothing, hair, and colors across scenes. Also describe cinematic anime framing, lighting, camera angle, and environment. Keep dialogue concise. User optional title: ${input.title || "AI chooses a compelling title"}. User premise or theme: ${input.premise || "Invent an original compelling premise"}. Build the story around this premise. Do not include markdown fences.`;
      } else {
        return json({ error: "Aksi tidak dikenal." }, 400);
      }

      const model = env.GEMINI_MODEL || "gemini-2.5-flash";
      const url = "https://generativelanguage.googleapis.com/v1beta/models/" +
        encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(env.GEMINI_API_KEY);
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: action === "generate-fact" ? 0.45 : 0.85 }
        })
      });
      const raw = await response.json();
      if (!response.ok) {
        const message = raw.error?.message || "Permintaan ke Gemini gagal.";
        return json({ error: message }, response.status === 429 ? 429 : 502);
      }
      const output = raw.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("");
      if (!output) return json({ error: "Gemini tidak mengembalikan teks. Coba lagi." }, 502);
      const data = JSON.parse(output);
      if (!Array.isArray(data.scenes) || !data.scenes.length) return json({ error: "Format storyboard dari Gemini tidak valid." }, 502);
      if (action === "generate-fact") {
        const total = data.scenes.reduce((sum, scene) => sum + Number(scene.duration_seconds || 0), 0);
        if (Math.round(total) !== 39) return json({ error: "Durasi storyboard bukan 39 detik. Tekan Generate lagi." }, 502);
        if (!Array.isArray(data.sources)) data.sources = [];
      }
      return json(data);
    } catch (error) {
      return json({ error: error.message || "Terjadi kesalahan pada layanan AI." }, 502);
    }
  }
};
