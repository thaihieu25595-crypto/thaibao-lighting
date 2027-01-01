// Hàm máy chủ trên Vercel: nhận tin nhắn từ ô "Gửi tin nhắn" ở trang Liên hệ và gửi về Telegram của cửa hàng.
// Dùng chung TELEGRAM_BOT_TOKEN và TELEGRAM_CHAT_ID với api/order.js.
// Khi chưa cài hoặc Telegram lỗi: trả { ok: false }, trang Liên hệ báo khách nhắn qua Zalo.

const SHOP_CHAT_ID = "5802719983"; // Id Telegram của cửa hàng (anh Rum), giống api/order.js

const hits = new Map();
const LIMIT = 5, WINDOW_MS = 10 * 60 * 1000;
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

// Ảnh ghép từ trang thử đèn (data URL JPEG), tối đa khoảng 3 MB
function toBlob(dataUrl) {
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ""));
  if (!m || m[1].length > 4_000_000) return null;
  return new Blob([Buffer.from(m[1], "base64")], { type: "image/jpeg" });
}

const clean = (v, n) => String(v || "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, n);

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
  const email = clean(body?.email, 120);
  const message = clean(body?.message, 1500);
  if (name.length < 2 || !/^(0|\+84)\d{9}$/.test(phone) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    return res.status(400).json({ ok: false, reason: "bad" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return res.status(200).json({ ok: false, reason: "rate" });

  const kind = body?.kind;
  const heading = kind === "tryon" ? "💡 YÊU CẦU BÁO GIÁ TỪ TRANG THỬ ĐÈN" : kind === "quote" ? "🏗 YÊU CẦU BÁO GIÁ CÔNG TRÌNH" : kind === "partner" ? "🤝 ĐĂNG KÝ HỢP TÁC (KTS, NHÀ THẦU)" : "💬 TIN NHẮN TỪ TRANG LIÊN HỆ";
  const text = [heading, "", "Họ tên: " + name, "Điện thoại: " + phone,
    ...(email ? ["Email: " + email] : []), "", "Nội dung:", message || "(khách không ghi nội dung, cần gọi lại tư vấn)"].join("\n");
  const photo = kind === "tryon" ? toBlob(body?.img) : null;
  try {
    const results = await Promise.all(chats.map(async c => {
      const f = new FormData();
      f.append("chat_id", c);
      f.append("text", text);
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", body: f, signal: AbortSignal.timeout(15000) });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.ok && photo) {
        const p = new FormData();
        p.append("chat_id", c);
        p.append("photo", photo, "thu-den.jpg");
        p.append("caption", ("Ảnh phòng khách đặt đèn · " + name + " · " + phone).slice(0, 1000));
        await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: "POST", body: p, signal: AbortSignal.timeout(20000) }).catch(() => null);
      }
      return r.ok && data.ok;
    }));
    return res.status(200).json({ ok: results.some(Boolean) });
  } catch {
    return res.status(200).json({ ok: false, reason: "telegram" });
  }
}
