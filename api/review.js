// Hàm máy chủ trên Vercel: nhận ảnh lắp đặt thực tế từ trang "Ưu đãi ảnh lắp đặt" và gửi về Telegram của cửa hàng.
// Dùng chung TELEGRAM_BOT_TOKEN và TELEGRAM_CHAT_ID với api/order.js.
// Cửa hàng kiểm tra đơn hàng rồi tự nhắn mã ưu đãi cho khách qua Zalo.
// Khi chưa cài hoặc Telegram lỗi: trả { ok: false }, trang báo khách gửi ảnh qua Zalo.

const SHOP_CHAT_ID = "5802719983"; // Id Telegram của cửa hàng (anh Rum), giống api/order.js

const hits = new Map();
const LIMIT = 4, WINDOW_MS = 10 * 60 * 1000;
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

const clean = (v, n) => String(v || "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, n);
const MAX_IMG = 2 * 1024 * 1024;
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

async function sendTo(token, chatId, text, blobs) {
  const m = new FormData();
  m.append("chat_id", chatId);
  m.append("text", text);
  if (!(await tg(token, "sendMessage", m))) return false;
  const g = new FormData();
  g.append("chat_id", chatId);
  if (blobs.length === 1) { // Telegram chỉ nhận nhóm ảnh từ 2 ảnh trở lên
    g.append("photo", blobs[0], "p0.jpg");
    return tg(token, "sendPhoto", g);
  }
  g.append("media", JSON.stringify(blobs.map((_, n) => ({ type: "photo", media: "attach://p" + n }))));
  blobs.forEach((b, n) => g.append("p" + n, b, "p" + n + ".jpg"));
  return tg(token, "sendMediaGroup", g);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, reason: "method" });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chats = String(process.env.TELEGRAM_CHAT_ID || SHOP_CHAT_ID).split(",").map(s => s.trim()).filter(Boolean);
  if (!token || !chats.length) return res.status(200).json({ ok: false, reason: "no-key" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  if (clean(body?.website, 100)) return res.status(200).json({ ok: true }); // ô ẩn chống máy tự gửi

  const name = clean(body?.name, 80);
  const phone = clean(body?.phone, 20).replace(/[\s.-]/g, "");
  const order = clean(body?.order, 30);
  const note = clean(body?.note, 500);
  const share = body?.share === true;
  const blobs = (Array.isArray(body?.photos) ? body.photos : []).slice(0, 3).map(toBlob).filter(Boolean);
  if (!/^(0|\+84)\d{9}$/.test(phone) || !blobs.length) return res.status(400).json({ ok: false, reason: "bad" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return res.status(200).json({ ok: false, reason: "rate" });

  const text = ["📷 ẢNH LẮP ĐẶT THỰC TẾ (xin ưu đãi 5% đơn sau)", "",
    ...(name ? ["Họ tên: " + name] : []), "Điện thoại: " + phone, ...(order ? ["Mã đơn: " + order] : []),
    ...(note ? ["Ghi chú: " + note] : []),
    "Đăng ảnh lên fanpage: " + (share ? "khách đồng ý" : "không"), "",
    "Việc cần làm: kiểm tra đơn hàng của số điện thoại này, rồi nhắn mã ưu đãi cho khách qua Zalo."].join("\n");
  try {
    const results = await Promise.all(chats.map(c => sendTo(token, c, text, blobs)));
    return res.status(200).json({ ok: results.some(Boolean) });
  } catch {
    return res.status(200).json({ ok: false, reason: "telegram" });
  }
}
