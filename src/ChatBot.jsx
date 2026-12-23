import { useState, useRef, useEffect } from "react";
import { HOTLINE, HOTLINE_DISPLAY, ZALO_URL, fmt, productPath } from "./data.js";
import { QUICK_REPLIES, SHOP_AREA, localAnswer, findProducts } from "./chatData.js";

const GREETING = "Chào anh/chị, em là trợ lý của Thái Bảo Lighting. Anh/chị đang tìm đèn cho không gian nào? Em gợi ý mẫu và báo giá liền.";
const start = () => [{ role: "bot", text: GREETING, chips: true }];
const ext = { target: "_blank", rel: "noopener noreferrer" };

// Hỏi AI trên máy chủ; lỗi hoặc hết lượt thì trả lời theo dữ liệu web
async function getAnswer(history, question) {
  try {
    const r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.map(m => ({ role: m.role === "user" ? "user" : "model", text: m.text })) }),
    });
    if (r.ok) {
      const data = await r.json();
      if (data.reply) {
        const zalo = /zalo/i.test(data.reply);
        return { text: data.reply, products: findProducts(data.reply, 4, true), zalo };
      }
    }
  } catch { /* dùng câu trả lời có sẵn */ }
  return localAnswer(question);
}

function Bubble({ m, onNavigate }) {
  return (
    <div className={"cb-row " + (m.role === "user" ? "cb-me" : "cb-bot")}>
      {m.role === "bot" && <div className="cb-ava cb-ava-sm" aria-hidden="true">💡</div>}
      <div className="cb-msg">
        <div className="cb-bubble">{m.text}</div>
        {m.products?.length > 0 && <div className="cb-prods">
          {m.products.map(p => (
            <a key={p.id} className="cb-prod" href={productPath(p)}
              onClick={e => { e.preventDefault(); onNavigate(productPath(p)); }}>
              <img src={p.img} alt="" loading="lazy" />
              <span><b>{p.name}</b><em>{fmt(p.price)}</em></span>
            </a>
          ))}
        </div>}
        {m.link && <a className="cb-act" href={m.link.to} onClick={e => { e.preventDefault(); onNavigate(m.link.to); }}>{m.link.label}</a>}
        {m.zalo && <a className="cb-act cb-act-zalo" href={ZALO_URL} {...ext}>💬 Nhắn Zalo {HOTLINE_DISPLAY}</a>}
      </div>
    </div>
  );
}

export default function ChatBot({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState(start);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs, busy, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const quick = q => {
    setMsgs(prev => [...prev.map(m => ({ ...m, chips: false })), { role: "user", text: q.label }, { role: "bot", ...q.answer() }]);
  };

  const send = async text => {
    const question = text.trim().slice(0, 500);
    if (!question || busy) return;
    setInput("");
    const history = [...msgs.map(m => ({ ...m, chips: false })), { role: "user", text: question }];
    setMsgs(history);
    setBusy(true);
    const ans = await getAnswer(history.slice(-10), question);
    setMsgs(prev => [...prev, { role: "bot", ...ans }]);
    setBusy(false);
    inputRef.current?.focus();
  };

  const go = to => { onNavigate(to); if (window.innerWidth < 640) setOpen(false); };

  return (
    <>
      {!open && <button className="float-btn float-ai" onClick={() => setOpen(true)} aria-label="Mở trợ lý tư vấn" title="Hỏi trợ lý, tư vấn và báo giá ngay">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.6 1.3 4.9 3.4 6.5L4.6 22l4.3-2.3c1 .3 2 .4 3.1.4 5.5 0 10-3.9 10-8.7S17.5 3 12 3zm-4.5 10a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4.5 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4.5 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"/></svg>
        <span className="float-ai-dot" aria-hidden="true"/>
      </button>}

      {open && <div className="cb-panel" role="dialog" aria-label="Trợ lý Thái Bảo Lighting">
        <div className="cb-head">
          <div className="cb-ava" aria-hidden="true">💡</div>
          <div className="cb-title">
            <strong>Trợ lý Thái Bảo</strong>
            <span><i className="cb-online"/>Trả lời liền · Mở cửa 8:00 – 20:00</span>
          </div>
          <button className="cb-icon" onClick={() => { setMsgs(start()); setInput(""); }} aria-label="Bắt đầu lại" title="Bắt đầu lại">↺</button>
          <button className="cb-icon" onClick={() => setOpen(false)} aria-label="Đóng" title="Đóng">✕</button>
        </div>

        <div className="cb-body" ref={bodyRef}>
          <div className="cb-info">Thái Bảo Lighting · {SHOP_AREA}<br/>Mở cửa 8:00 – 20:00 mỗi ngày · Giao hàng toàn quốc</div>
          {msgs.map((m, i) => (
            <div key={i}>
              <Bubble m={m} onNavigate={go} />
              {m.chips && <div className="cb-chips">
                {QUICK_REPLIES.map(q => <button key={q.label} className="cb-chip" onClick={() => quick(q)}>{q.label}</button>)}
              </div>}
            </div>
          ))}
          {busy && <div className="cb-row cb-bot"><div className="cb-ava cb-ava-sm" aria-hidden="true">💡</div><div className="cb-bubble cb-typing"><i/><i/><i/></div></div>}
        </div>

        <div className="cb-foot">
          <div className="cb-staff">Cần nhân viên? <a href={ZALO_URL} {...ext}>Zalo</a> · <a href={"tel:" + HOTLINE}>Gọi {HOTLINE_DISPLAY}</a></div>
          <form className="cb-form" onSubmit={e => { e.preventDefault(); send(input); }}>
            <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} maxLength={500}
              placeholder="Nhập câu hỏi, ví dụ: đèn cho phòng khách 30m²" aria-label="Nhập câu hỏi" />
            <button type="submit" disabled={busy || !input.trim()}>Gửi</button>
          </form>
        </div>
      </div>}
    </>
  );
}
