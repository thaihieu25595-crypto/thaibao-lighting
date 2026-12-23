// Hàm máy chủ trên Vercel: nhận đơn hàng từ trang Đặt hàng và gửi về Telegram của cửa hàng.
// Cần 2 biến môi trường (Vercel > Settings > Environment Variables), không bao giờ gửi xuống trình duyệt:
//   TELEGRAM_BOT_TOKEN  mã bot do @BotFather cấp
//   TELEGRAM_CHAT_ID    số Id Telegram người nhận đơn (nhiều người thì cách nhau dấu phẩy)
// Nếu không có TELEGRAM_CHAT_ID trên Vercel thì dùng SHOP_CHAT_ID ghi sẵn bên dưới.
// Khi chưa cài hoặc Telegram lỗi: trả { ok: false }, trang Đặt hàng tự chuyển sang gửi đơn qua Zalo.

const SHOP_CHAT_ID = "5802719983"; // Id Telegram của cửa hàng (anh Rum)

const hits = new Map();
const LIMIT = 6, WINDOW_MS = 10 * 60 * 1000;
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

const MAX_IMG = 3 * 1024 * 1024;
function toBlob(dataUrl) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ""));
  if (!m) return null;
  const buf = Buffer.from(m[2], "base64");
  if (!buf.length || buf.length > MAX_IMG) return null;
  return new Blob([buf], { type: m[1] });
}

async function tg(token, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", body, signal: AbortSignal.timeout(20000) });
  const data = await r.json().catch(() => ({}));
  return r.ok && data.ok;
}

async function sendTo(token, chatId, text, photos) {
  const m = new FormData();
  m.append("chat_id", chatId);
  m.append("text", text);
  if (!(await tg(token, "sendMessage", m))) return false;
  if (!photos.length) return true;
  if (photos.length === 1) {
    const one = new FormData();
    one.append("chat_id", chatId);
    one.append("photo", photos[0].blob, "p0.jpg");
    if (photos[0].caption) one.append("caption", photos[0].caption);
    return tg(token, "sendPhoto", one);
  }
  const g = new FormData();
  g.append("chat_id", chatId);
  g.append("media", JSON.stringify(photos.map((p, n) => ({ type: "photo", media: "attach://p" + n, ...(p.caption ? { caption: p.caption } : {}) }))));
  photos.forEach((p, n) => g.append("p" + n, p.blob, "p" + n + ".jpg"));
  return tg(token, "sendMediaGroup", g);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, reason: "method" });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chats = String(process.env.TELEGRAM_CHAT_ID || SHOP_CHAT_ID).split(",").map(s => s.trim()).filter(Boolean);
  if (!token || !chats.length) return res.status(200).json({ ok: false, reason: "no-key" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return res.status(200).json({ ok: false, reason: "rate" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const code = String(body?.code || "");
  const text = String(body?.text || "").slice(0, 3500);
  const order = toBlob(body?.orderImg);
  const proof = toBlob(body?.proofImg);
  const cod = body?.pay === "cod";
  // Đơn ship COD không cần ảnh chuyển khoản; đơn đặt cọc vẫn bắt buộc
  if (!/^TB\d{10}$/.test(code) || !text.trim() || (!cod && !proof)) return res.status(400).json({ ok: false, reason: "bad" });

  const msg = (cod ? "🛒 ĐƠN HÀNG MỚI TỪ WEBSITE (SHIP COD)\n\n" : "🛒 ĐƠN HÀNG MỚI TỪ WEBSITE (ĐẶT CỌC)\n\n") + text;
  const photos = [
    ...(order ? [{ blob: order, caption: "Ảnh đơn hàng " + code }] : []),
    ...(proof && !cod ? [{ blob: proof, caption: "Ảnh chuyển khoản cọc đơn " + code }] : []),
  ];
  try {
    const results = await Promise.all(chats.map(c => sendTo(token, c, msg, photos)));
    return res.status(200).json({ ok: results.some(Boolean) });
  } catch {
    return res.status(200).json({ ok: false, reason: "telegram" });
  }
}
