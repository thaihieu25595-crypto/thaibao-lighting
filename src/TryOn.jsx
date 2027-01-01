// Trang thử đèn trong phòng kiểu IKEA: khách chụp hoặc chọn ảnh phòng nhà mình, đặt mẫu đèn lên, kéo, phóng to thu nhỏ.
// Ảnh phòng của khách chỉ xử lý ngay trên máy khách (không gửi lên máy chủ).
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, fmt, productPath, ZALO_URL, HOTLINE_DISPLAY } from "./data.js";
import { Link, baseName } from "./shared.jsx";

// d = đường kính đèn (mét) theo thông số, dùng để đặt cỡ ban đầu cho hợp lý
const LAMPS = [
  { code: "DC5281T60", img: "dc5281t60", d: 1.8 },
  { code: "DC231T35", img: "dc231t35", d: 1.4 },
  { code: "TPL8088", img: "tpl8088", d: 0.8 },
  { code: "DCD2301T10", img: "dcd2301t10", d: 0.85 },
  { code: "DC6018T15", img: "dc6018t15", d: 0.93 },
  { code: "DC6651T8", img: "dc6651t8", d: 0.85 },
  { code: "TTK108T12", img: "ttk108t12", d: 0.9 },
  { code: "TTK90T6", img: "ttk90t6", d: 0.9 },
  { code: "TTK9051", img: "ttk9051", d: 0.9 },
  { code: "TTK64T12", img: "ttk64t12", d: 0.9 },
].map(l => ({ ...l, p: PRODUCTS.find(p => p.code === l.code), src: "/thu-den/" + l.img + ".webp" })).filter(l => l.p);

const SAMPLE = { src: "/thu-den/phong-khach.jpg", w: 1080, h: 1530, x: 0.5, y: 0.086, perM: 0.338 };
const MIN_W = 0.08, MAX_W = 1.2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sizeText = p => (p.desc.match(/[ØDLW]\s?\d{3,4}(\s?x\s?H\d{3,4})?/) || [""])[0];
const loadImg = src => new Promise((ok, no) => { const i = new Image(); if (!src.startsWith("blob:")) i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = no; i.src = src; });
let nextId = 1;
const startW = (l, own) => own ? clamp(l.d * 0.3, 0.25, 0.6) : l.d * SAMPLE.perM;

export function TryOnPage() {
  const [room, setRoom] = useState(SAMPLE);          // ảnh nền: phòng mẫu hoặc ảnh của khách
  const [placed, setPlaced] = useState(() => [{ id: nextId++, li: 0, x: SAMPLE.x, y: SAMPLE.y, w: startW(LAMPS[0], false) }]);
  const [selId, setSelId] = useState(placed[0].id);
  const [info, setInfo] = useState(false);
  const [night, setNight] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const stage = useRef(null);
  const ptrs = useRef(new Map());
  const gest = useRef(null);
  const camIn = useRef(null), fileIn = useRef(null);
  const own = room !== SAMPLE;
  const sel = placed.find(p => p.id === selId) || null;
  const selLamp = sel ? LAMPS[sel.li] : LAMPS[0];

  useEffect(() => () => { if (room.url) URL.revokeObjectURL(room.url); }, [room]);

  const onFile = async e => {
    const f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    const url = URL.createObjectURL(f);
    try {
      const im = await loadImg(url);
      setRoom({ src: url, url, w: im.naturalWidth, h: im.naturalHeight });
      setPlaced(ps => { const list = ps.length ? ps : [{ id: nextId++, li: 0 }];
        return list.map((p, i) => ({ ...p, x: list.length > 1 ? 0.3 + 0.4 * i / (list.length - 1) : 0.5, y: 0.05, w: startW(LAMPS[p.li], true) })); });
      setInfo(false); setMsg("Kéo đèn tới đúng chỗ trên trần. Chụm hai ngón tay trên đèn hoặc kéo thanh kích thước để chỉnh to nhỏ.");
    } catch { URL.revokeObjectURL(url); setMsg("Không mở được ảnh này, anh/chị thử ảnh khác nhé."); }
  };

  const useSample = () => { setRoom(SAMPLE); setPlaced(ps => ps.slice(0, 1).map(p => ({ ...p, x: SAMPLE.x, y: SAMPLE.y, w: startW(LAMPS[p.li], false) }))); setMsg(""); };

  // Chọn mẫu ở danh sách: thay mẫu của đèn đang chọn, giữ nguyên chỗ đặt; chưa có đèn nào thì thêm mới
  const pick = li => {
    setInfo(false);
    if (!sel) { add(li); return; }
    const ratio = sel.w / startW(LAMPS[sel.li], own);
    setPlaced(ps => ps.map(p => p.id === sel.id ? { ...p, li, w: clamp(startW(LAMPS[li], own) * ratio, MIN_W, MAX_W), k: (p.k || 0) + 1 } : p));
  };
  const add = li => {
    const id = nextId++, n = placed.length;
    const x = own ? clamp(0.5 + (n % 2 ? 0.22 : -0.22) * Math.ceil(n / 2), 0.15, 0.85) : SAMPLE.x;
    setPlaced(ps => [...ps, { id, li, x, y: own ? 0.05 : SAMPLE.y, w: startW(LAMPS[li], own) }]);
    setSelId(id); setInfo(false);
  };
  const remove = () => { if (!sel) return; setPlaced(ps => ps.filter(p => p.id !== sel.id)); setSelId(null); setInfo(false); };
  const resize = w => sel && setPlaced(ps => ps.map(p => p.id === sel.id ? { ...p, w } : p));

  // Kéo đèn bằng một ngón, chụm hai ngón để phóng to thu nhỏ
  const pt = e => ({ x: e.clientX, y: e.clientY });
  const dist = () => { const [a, b] = [...ptrs.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
  const lampDown = (e, p) => {
    e.stopPropagation();
    try { stage.current.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ }
    ptrs.current.set(e.pointerId, pt(e));
    if (ptrs.current.size === 2 && gest.current) { gest.current = { t: "pinch", id: gest.current.id, d0: dist(), w0: placed.find(q => q.id === gest.current.id)?.w || p.w }; return; }
    setSelId(p.id);
    gest.current = { t: "drag", id: p.id, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, moved: false };
  };
  const stageDown = e => {
    if (gest.current && ptrs.current.size === 1) {
      try { stage.current.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ }
      ptrs.current.set(e.pointerId, pt(e));
      const g = gest.current; gest.current = { t: "pinch", id: g.id, d0: dist(), w0: placed.find(q => q.id === g.id)?.w || 0.3 };
      return;
    }
    setSelId(null); setInfo(false);
  };
  const stageMove = e => {
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.set(e.pointerId, pt(e));
    const g = gest.current; if (!g) return;
    const r = stage.current.getBoundingClientRect();
    if (g.t === "drag") {
      const dx = (e.clientX - g.sx) / r.width, dy = (e.clientY - g.sy) / r.height;
      if (Math.abs(e.clientX - g.sx) + Math.abs(e.clientY - g.sy) > 6) g.moved = true;
      if (g.moved) setPlaced(ps => ps.map(p => p.id === g.id ? { ...p, x: clamp(g.ox + dx, 0, 1), y: clamp(g.oy + dy, -0.05, 0.95) } : p));
    } else if (g.t === "pinch" && ptrs.current.size === 2) {
      const w = clamp(g.w0 * dist() / g.d0, MIN_W, MAX_W);
      setPlaced(ps => ps.map(p => p.id === g.id ? { ...p, w } : p));
    }
  };
  const stageUp = e => {
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.delete(e.pointerId);
    const g = gest.current;
    if (g && g.t === "drag" && !g.moved && e.type === "pointerup") setInfo(v => !v);
    if (ptrs.current.size === 0) gest.current = null;
    else if (g && g.t === "pinch") gest.current = { t: "done", id: g.id };
  };

  // Ghép ảnh phòng và đèn thành 1 ảnh để khách lưu hoặc gửi Zalo cho cửa hàng
  const makeImage = async () => {
    const bg = await loadImg(room.src);
    const W = Math.min(1600, room.w), H = Math.round(W * room.h / room.w), band = Math.round(W * 0.07);
    const c = document.createElement("canvas"); c.width = W; c.height = H + band;
    const g = c.getContext("2d");
    g.drawImage(bg, 0, 0, W, H);
    if (night) { g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 0, W, H); }
    for (const p of placed) {
      const im = await loadImg(LAMPS[p.li].src);
      const lw = p.w * W, lh = lw * im.naturalHeight / im.naturalWidth, lx = p.x * W - lw / 2, ly = p.y * H;
      g.save(); g.globalCompositeOperation = "screen";
      const cx = p.x * W, cy = ly + lh * 0.45, rad = lw * (night ? 1.1 : 0.8);
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rad);
      gr.addColorStop(0, night ? "rgba(255,206,140,.75)" : "rgba(255,214,150,.45)"); gr.addColorStop(1, "rgba(255,190,110,0)");
      g.fillStyle = gr; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); g.restore();
      g.drawImage(im, lx, ly, lw, lh);
    }
    g.fillStyle = "#1d1a16"; g.fillRect(0, H, W, band);
    g.fillStyle = "#f5d9a0"; g.font = `600 ${Math.round(band * 0.34)}px sans-serif`; g.textBaseline = "middle";
    g.fillText("Thái Bảo Lighting · Zalo " + HOTLINE_DISPLAY + " · " + [...new Set(placed.map(p => LAMPS[p.li].code))].join(", "), band * 0.35, H + band / 2);
    return new Promise(ok => c.toBlob(b => ok(b), "image/jpeg", 0.88));
  };
  const saveImage = async () => {
    if (busy || !placed.length) return; setBusy(true); setMsg("");
    try {
      const blob = await makeImage();
      const file = new File([blob], "thu-den-thai-bao.jpg", { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], text: "Em muốn hỏi mẫu đèn " + [...new Set(placed.map(p => LAMPS[p.li].code))].join(", ") }); }
        catch { /* khách bấm huỷ */ }
      } else {
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        setMsg("Đã lưu ảnh. Anh/chị gửi ảnh này qua Zalo " + HOTLINE_DISPLAY + " để cửa hàng tư vấn.");
      }
    } catch (err) { console.error(err); setMsg("Chưa tạo được ảnh, anh/chị thử lại nhé."); }
    setBusy(false);
  };

  const stageStyle = { aspectRatio: room.w + " / " + room.h, width: `min(100%, calc(72vh * ${(room.w / room.h).toFixed(4)}))` };

  return (
    <div className="section to-page">
      <style>{tryOnCss}</style>
      <div className="shop-crumb"><Link to="/">Trang chủ</Link><span>/</span><h1>Thử đèn trong phòng nhà bạn</h1></div>
      <div className="to-upload">
        <button className="to-btn to-main" onClick={() => camIn.current.click()}>📷 Chụp ảnh phòng</button>
        <button className="to-btn" onClick={() => fileIn.current.click()}>🖼 Chọn ảnh có sẵn</button>
        {own && <button className="to-btn to-ghost" onClick={useSample}>Dùng phòng mẫu</button>}
        <input ref={camIn} type="file" accept="image/*" capture="environment" hidden onChange={onFile}/>
        <input ref={fileIn} type="file" accept="image/*" hidden onChange={onFile}/>
      </div>
      <p className="to-lead">{own ? "Đang dùng ảnh phòng của bạn." : "Chụp trần phòng khách, phòng ăn hay sảnh nhà bạn, rồi chọn mẫu đèn để xem treo lên có hợp không."} Ảnh chỉ mở trên máy bạn, không gửi lên máy chủ.</p>
      <div className="to-wrap">
        <div>
          <div className={"to-stage" + (night ? " to-night" : "")} ref={stage} style={stageStyle}
            onPointerDown={stageDown} onPointerMove={stageMove} onPointerUp={stageUp} onPointerCancel={stageUp}>
            <img className="to-room" src={room.src} alt={own ? "Ảnh phòng của bạn" : "Phòng khách mẫu"} draggable="false"/>
            <div className="to-dim"/>
            {placed.map(p => {
              const l = LAMPS[p.li];
              return (
                <div key={p.id} className={"to-lamp" + (p.id === selId ? " on" : "")} style={{ left: p.x * 100 + "%", top: p.y * 100 + "%", width: p.w * 100 + "%" }}
                  onPointerDown={e => lampDown(e, p)}>
                  <span className="to-glow"/>
                  <img key={p.k || 0} src={l.src} alt={baseName(l.p) + " " + l.code} draggable="false"/>
                  {p.id === selId && <span className="to-tag">{l.code}</span>}
                </div>
              );
            })}
            <button className="to-switch" onPointerDown={e => e.stopPropagation()} onClick={() => setNight(v => !v)}>{night ? "☀ Ban ngày" : "🌙 Buổi tối"}</button>
            {info && sel && <div className="to-card" onPointerDown={e => e.stopPropagation()}>
              <button className="to-x" onClick={() => setInfo(false)} aria-label="Đóng">×</button>
              <div className="to-card-name">{baseName(selLamp.p)} <b>{selLamp.code}</b></div>
              <div className="to-card-size">{sizeText(selLamp.p)}</div>
              <div className="to-card-price">{fmt(selLamp.p.price)}{selLamp.p.originalPrice > selLamp.p.price && <s>{fmt(selLamp.p.originalPrice)}</s>}</div>
              <div className="to-card-btns">
                <a className="to-zalo" href={ZALO_URL} target="_blank" rel="noopener noreferrer">Hỏi qua Zalo</a>
                <Link className="to-more" to={productPath(selLamp.p)}>Xem chi tiết</Link>
              </div>
            </div>}
          </div>
          <div className="to-tools">
            {sel ? <>
              <label className="to-size">Kích thước<input type="range" min={MIN_W} max={MAX_W} step="0.01" value={sel.w} onChange={e => resize(+e.target.value)}/></label>
              <button className="to-btn to-ghost" onClick={remove}>Bỏ đèn này</button>
            </> : <span className="to-tip">{placed.length ? "Chạm vào đèn để chọn, kéo để di chuyển." : "Chọn một mẫu đèn bên dưới để đặt vào phòng."}</span>}
            <button className="to-btn to-ghost" onClick={() => add(sel ? sel.li : 0)}>+ Thêm 1 đèn</button>
            <button className="to-btn to-main" onClick={saveImage} disabled={busy || !placed.length}>{busy ? "Đang tạo ảnh…" : "Lưu ảnh, gửi Zalo"}</button>
          </div>
          {msg && <p className="to-msg">{msg}</p>}
        </div>
        <div className="to-side">
          <div className="to-side-title">Chọn mẫu đèn <span>{LAMPS.length} mẫu</span></div>
          <div className="to-list">
            {LAMPS.map((l, i) => (
              <button key={l.code} className={"to-item" + (sel && sel.li === i ? " on" : "")} onClick={() => pick(i)}>
                <span className="to-thumb"><img src={l.src} alt={baseName(l.p) + " " + l.code} loading="lazy"/></span>
                <span className="to-item-txt"><b>{l.code}</b><small>{baseName(l.p)}</small><em>{fmt(l.p.price)}</em></span>
              </button>
            ))}
          </div>
          <p className="to-note">Đèn được ghép từ ảnh thật của sản phẩm nên không xoay được. Cỡ đèn trên ảnh phòng của bạn là tương đối, cần đúng kích thước cho trần nhà mình, nhắn <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a> để cửa hàng tư vấn.</p>
        </div>
      </div>
    </div>
  );
}

const tryOnCss = `
.to-page{max-width:1240px}
.to-upload{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 6px}
.to-lead{font-size:13.5px;color:#666;margin:0 0 12px;line-height:1.5}
.to-btn{border:1px solid #d9cfbd;background:#fff;color:#2a2418;border-radius:10px;padding:10px 14px;font-size:14px;font-weight:600;cursor:pointer;min-height:44px}
.to-btn:disabled{opacity:.6}
.to-main{background:#b8860b;border-color:#b8860b;color:#fff}
.to-ghost{background:#f7f4ef}
.to-wrap{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:18px;align-items:start}
.to-wrap>*{min-width:0}
.to-stage{position:relative;margin:0 auto;border-radius:14px;overflow:hidden;background:#1d1a16;box-shadow:0 10px 40px rgba(0,0,0,.25);touch-action:pan-y;-webkit-user-select:none;user-select:none}
.to-room{position:absolute;left:0;top:0;width:100%;height:100%;display:block;object-fit:fill;pointer-events:none}
.to-dim{position:absolute;inset:0;background:rgba(0,0,0,0);pointer-events:none;transition:background .5s}
.to-night .to-dim{background:rgba(0,0,0,.55)}
.to-lamp{position:absolute;transform:translateX(-50%);touch-action:none;cursor:grab}
.to-lamp img{position:relative;display:block;width:100%;height:auto;max-width:none;pointer-events:none;filter:drop-shadow(0 14px 12px rgba(0,0,0,.35));animation:toDrop .6s cubic-bezier(.2,.8,.25,1.15) both}
.to-night .to-lamp img{filter:drop-shadow(0 0 16px rgba(255,214,150,.75)) brightness(1.08)}
.to-lamp.on{outline:1.5px dashed rgba(255,230,180,.9);outline-offset:4px;border-radius:6px}
.to-glow{position:absolute;left:-40%;top:-20%;width:180%;height:150%;background:radial-gradient(closest-side,rgba(255,214,150,.45),rgba(255,196,120,.15) 55%,rgba(255,190,110,0));mix-blend-mode:screen;pointer-events:none}
.to-night .to-glow{background:radial-gradient(closest-side,rgba(255,206,140,.75),rgba(255,190,110,.25) 55%,rgba(255,190,110,0))}
.to-tag{position:absolute;left:50%;top:calc(100% + 6px);transform:translateX(-50%);background:rgba(20,16,10,.72);color:#f5d9a0;font-size:12px;font-weight:600;padding:3px 9px;border-radius:20px;white-space:nowrap;pointer-events:none}
@keyframes toDrop{from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:none}}
.to-switch{position:absolute;top:10px;right:10px;border:0;border-radius:20px;padding:7px 13px;font-size:13px;background:rgba(20,16,10,.65);color:#fff;cursor:pointer;z-index:3}
.to-card{position:absolute;left:10px;right:10px;bottom:10px;z-index:4;background:rgba(255,252,246,.96);border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.3);color:#222;animation:toCard .3s ease both}
@keyframes toCard{from{opacity:0;transform:translateY(16px)}}
.to-x{position:absolute;right:6px;top:4px;border:0;background:none;font-size:26px;line-height:1;color:#666;cursor:pointer;padding:4px 10px}
.to-card-name{font-size:15px;padding-right:28px}
.to-card-size{font-size:13px;color:#777;margin-top:2px}
.to-card-price{font-size:20px;font-weight:700;color:#b8860b;margin:6px 0 10px}
.to-card-price s{font-size:13px;color:#999;font-weight:400;margin-left:8px}
.to-card-btns{display:flex;gap:8px}
.to-card-btns a{flex:1;text-align:center;padding:11px 8px;border-radius:9px;font-size:14px;font-weight:600;text-decoration:none}
.to-zalo{background:#0068ff;color:#fff}
.to-more{background:#fff;color:#333;border:1px solid #ddd}
.to-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}
.to-size{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;flex:1 1 200px}
.to-size input{flex:1;accent-color:#b8860b;height:32px}
.to-tip{font-size:13.5px;color:#777;flex:1 1 200px}
.to-msg{font-size:13.5px;color:#7a5a10;background:#fff8e8;border-radius:8px;padding:8px 12px;margin:8px 0 0}
.to-side-title{font-weight:700;font-size:16px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:baseline}
.to-side-title span{font-weight:400;font-size:13px;color:#888}
.to-list{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-height:calc(84vh - 120px);overflow-y:auto;padding:2px}
.to-item{display:flex;flex-direction:column;gap:6px;border:2px solid transparent;border-radius:12px;background:#f7f4ef;padding:6px;cursor:pointer;text-align:left;color:#222}
.to-item.on{border-color:#c9a14a;background:#fff8e8}
.to-thumb{display:block;position:relative;aspect-ratio:1;border-radius:8px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#4a4034,#1d1a16)}
.to-thumb img{position:absolute;left:8px;top:8px;width:calc(100% - 16px);height:calc(100% - 16px);object-fit:contain;display:block}
.to-item-txt{display:flex;flex-direction:column;line-height:1.3}
.to-item-txt b{font-size:13px}
.to-item-txt small{font-size:12px;color:#777}
.to-item-txt em{font-style:normal;font-size:13px;color:#b8860b;font-weight:600}
.to-note{font-size:12.5px;color:#777;line-height:1.5;margin-top:12px}
@media (max-width:820px){
  .to-wrap{grid-template-columns:minmax(0,1fr);gap:12px}
  .to-stage{border-radius:10px}
  .to-list{display:flex;overflow-x:auto;overflow-y:hidden;max-height:none;scroll-snap-type:x mandatory;gap:8px;padding-bottom:6px;-webkit-overflow-scrolling:touch}
  .to-item{flex:0 0 108px;width:108px;scroll-snap-align:start;padding:5px}
  .to-btn{flex:1 1 auto}
}
@media (prefers-reduced-motion:reduce){.to-lamp img,.to-card{animation:none}}
`;
