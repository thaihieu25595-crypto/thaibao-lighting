// Hàm máy chủ trên Vercel: nhận câu hỏi từ khung chat, hỏi Gemini, trả câu trả lời.
// Khóa API nằm trong biến môi trường GEMINI_API_KEY (Vercel > Settings > Environment Variables),
// không bao giờ gửi xuống trình duyệt.
// Khi chưa có khóa, hết lượt miễn phí hoặc Gemini lỗi: trả { fallback: true },
// khung chat tự trả lời theo dữ liệu web và mời khách nhắn Zalo.
import { buildSystemPrompt } from "../src/chatData.js";

const DEFAULT_MODEL = "gemini-3.1-flash-lite";
const BACKUP_MODEL = "gemini-flash-latest";
const MAX_TURNS = 10;
const MAX_CHARS = 500;

// Giới hạn đơn giản theo IP để một người không dùng hết lượt miễn phí trong ngày
const hits = new Map();
const LIMIT = 20, WINDOW_MS = 10 * 60 * 1000;
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

async function ask(model, key, contents, systemPrompt) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.3, maxOutputTokens: 2048 },
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) return { status: r.status };
  const data = await r.json();
  const text = (data.candidates?.[0]?.content?.parts || [])
    .filter(p => !p.thought).map(p => p.text || "").join("").trim();
  return { status: 200, text };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "method" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(200).json({ fallback: true, reason: "no-key" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return res.status(200).json({ fallback: true, reason: "rate" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const messages = Array.isArray(body?.messages) ? body.messages.slice(-MAX_TURNS) : [];
  const contents = messages
    .filter(m => m && typeof m.text === "string" && m.text.trim())
    .map(m => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text.slice(0, MAX_CHARS) }] }));
  while (contents.length && contents[0].role !== "user") contents.shift();
  if (!contents.length || contents[contents.length - 1].role !== "user")
    return res.status(400).json({ error: "messages" });

  try {
    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
    // Chọn sản phẩm theo 3 câu gần nhất của khách, câu mới nhất đứng đầu
    const query = contents.filter(c => c.role === "user").slice(-3).reverse().map(c => c.parts[0].text).join(" \n ");
    const systemPrompt = buildSystemPrompt(query);
    let out = await ask(model, key, contents, systemPrompt);
    if (out.status === 404 && model !== BACKUP_MODEL) out = await ask(BACKUP_MODEL, key, contents, systemPrompt);
    if (out.status === 429 || out.status >= 500) { await new Promise(r => setTimeout(r, 1500)); out = await ask(model, key, contents, systemPrompt); }
    if (out.status !== 200 || !out.text) {
      console.warn("gemini", out.status);
      return res.status(200).json({ fallback: true, reason: out.status === 429 ? "quota" : "error" });
    }
    const reply = out.text.replace(/\*\*|__|^#+\s*/gm, "").replace(/^\s*\*\s+/gm, "- ");
    return res.status(200).json({ reply });
  } catch (e) {
    console.warn("gemini", e?.name);
    return res.status(200).json({ fallback: true, reason: "error" });
  }
}
