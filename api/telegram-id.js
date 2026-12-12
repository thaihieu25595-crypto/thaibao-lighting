// Trang trợ giúp cài đặt: mở /api/telegram-id sau khi đã nhắn cho bot, bot sẽ nhắn lại số Id Telegram
// của người đó ngay trong Telegram. Trang web không hiện Id hay tên ai, chỉ báo đã nhắn bao nhiêu tin.
// Cần TELEGRAM_BOT_TOKEN trên Vercel. Có thể xoá file này sau khi đã có TELEGRAM_CHAT_ID.

let last = 0;

function page(res, status, msg) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px/1.5 system-ui,sans-serif;padding:24px;max-width:520px">${msg}</body>`);
}

export default async function handler(req, res) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return page(res, 200, "Chưa có <b>TELEGRAM_BOT_TOKEN</b> trên Vercel. Thêm mã bot vào đó (tick cả Production và Preview) rồi bấm Redeploy, sau đó mở lại trang này.");
  if (Date.now() - last < 15000) return page(res, 429, "Vừa gửi xong, đợi 15 giây rồi tải lại trang.");
  last = Date.now();
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/getUpdates?allowed_updates=%5B%22message%22%5D`, { signal: AbortSignal.timeout(15000) });
    const data = await r.json().catch(() => ({}));
    if (!data.ok) return page(res, 200, "Telegram từ chối mã bot. Kiểm tra lại TELEGRAM_BOT_TOKEN trên Vercel (copy lại từ BotFather, nút API Token).");
    const dayAgo = Date.now() / 1000 - 86400;
    const chats = new Map();
    for (const u of data.result || []) {
      const c = u.message && u.message.chat;
      if (c && c.type === "private" && u.message.date > dayAgo) chats.set(c.id, c);
    }
    if (!chats.size) return page(res, 200, "Bot chưa nhận được tin nhắn nào. Mở bot trong Telegram, bấm <b>Start</b>, nhắn chữ <b>hi</b>, rồi tải lại trang này.");
    let sent = 0;
    for (const id of chats.keys()) {
      const body = new URLSearchParams({ chat_id: String(id), text: `Id Telegram của bạn: ${id}\n\nDán số này vào biến TELEGRAM_CHAT_ID trên Vercel, rồi bấm Redeploy.` });
      const s = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", body, signal: AbortSignal.timeout(15000) });
      if (s.ok) sent++;
    }
    return page(res, 200, `Bot đã nhắn số Id vào Telegram (${sent} tin). Mở Telegram, vào bot để xem.`);
  } catch {
    return page(res, 502, "Không kết nối được Telegram, tải lại trang sau ít phút.");
  }
}
