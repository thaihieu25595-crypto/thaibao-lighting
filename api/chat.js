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

// Câu bot chưa trả lời được: gửi về Telegram cửa hàng để anh bổ sung câu trả lời vào src/chatFaq.js.
// Dùng chung TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID với api/order.js. Không gửi trùng một câu trong 1 ngày.
const SHOP_CHAT_ID = "5802719983";
const sentGaps = new Map();
const GAP_LIMIT_PER_HOUR = 30;
let gapTimes = [];
async function reportGap(question, answer) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return;
  const key = question.toLowerCase().replace(/\s+/g, " ").trim().slice(0, 200);
  const now = Date.now();
  if (sentGaps.has(key) && now - sentGaps.get(key) < 24 * 3600 * 1000) return;
  gapTimes = gapTimes.filter(t => now - t < 3600 * 1000);
  if (gapTimes.length >= GAP_LIMIT_PER_HOUR) return;
  sentGaps.set(key, now); gapTimes.push(now);
  if (sentGaps.size > 2000) sentGaps.clear();
  const text = ["❓ KHÁCH HỎI, BOT CHƯA TRẢ LỜI ĐỦ", "", "Khách hỏi: " + question.slice(0, 500), "", "Bot đã trả lời: " + answer.slice(0, 800), "",
    "Anh nhắn câu trả lời đúng cho Claude để thêm vào chatbot."].join("\n");
  const chats = String(process.env.TELEGRAM_CHAT_ID || SHOP_CHAT_ID).split(",").map(x => x.trim()).filter(Boolean);
  await Promise.all(chats.map(async c => {
    const f = new FormData(); f.append("chat_id", c); f.append("text", text);
    try { await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", body: f, signal: AbortSignal.timeout(8000) }); } catch { /* bỏ qua */ }
  }));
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
    const gap = /\[\s*CAN_NV\s*\]/i.test(out.text);
    const reply = out.text.replace(/\[\s*CAN_NV\s*\]/gi, "").trim()
      .replace(/\*\*|__|^#+\s*/gm, "").replace(/^\s*\*\s+/gm, "- ");
    if (gap) await reportGap(contents[contents.length - 1].parts[0].text, reply);
    return res.status(200).json({ reply });
  } catch (e) {
    console.warn("gemini", e?.name);
    return res.status(200).json({ fallback: true, reason: "error" });
  }
}
