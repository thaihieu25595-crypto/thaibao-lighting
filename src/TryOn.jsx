// Trang thử đèn trong phòng (bản thử): cảnh phòng khách, khách chọn mẫu đèn ở cột bên, đèn hiện lên trần
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, fmt, productPath, ZALO_URL, HOTLINE_DISPLAY } from "./data.js";
import { Link } from "./shared.jsx";

// d = đường kính đèn (mét) lấy từ thông số, để đèn hiện đúng tỉ lệ tương đối với phòng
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

const PER_M = 0.26; // phần bề ngang khung cảnh ứng với 1 mét
const sizeText = p => (p.desc.match(/[ØDLW]\s?\d{3,4}(\s?x\s?H\d{3,4})?/) || [""])[0];

export function TryOnPage() {
  const [sel, setSel] = useState(0);
  const [prev, setPrev] = useState(null);
  const [info, setInfo] = useState(false);
  const [night, setNight] = useState(false);
  const stage = useRef(null);
  const askedTilt = useRef(false);
  const lamp = LAMPS[sel];

  // Nghiêng cảnh nhẹ theo chuột hoặc theo độ nghiêng điện thoại
  useEffect(() => {
    const el = stage.current; if (!el) return;
    let raf = 0, tx = 0, ty = 0;
    const set = (x, y) => { tx = Math.max(-1, Math.min(1, x)); ty = Math.max(-1, Math.min(1, y));
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { el.style.setProperty("--tx", tx.toFixed(3)); el.style.setProperty("--ty", ty.toFixed(3)); }); };
    const onMove = e => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); };
    const onLeave = () => set(0, 0);
    let base = null;
    const onTilt = e => { if (e.gamma == null) return; if (!base) base = { b: e.beta, g: e.gamma }; set((e.gamma - base.g) / 20, (e.beta - base.b) / 20); };
    el.addEventListener("pointermove", onMove); el.addEventListener("pointerleave", onLeave);
    window.addEventListener("deviceorientation", onTilt);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); window.removeEventListener("deviceorientation", onTilt); };
  }, []);

  // iPhone cần khách cho phép cảm biến nghiêng, hỏi ở lần bấm đầu tiên
  const askTilt = () => {
    if (askedTilt.current) return; askedTilt.current = true;
    const D = typeof window !== "undefined" && window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === "function") D.requestPermission().catch(() => {});
  };

  const pick = i => { askTilt(); if (i === sel) { setInfo(true); return; } setPrev(sel); setSel(i); setInfo(false); };
  useEffect(() => { if (prev == null) return; const t = setTimeout(() => setPrev(null), 700); return () => clearTimeout(t); }, [prev, sel]);

  const lampStyle = l => ({ width: (l.d * PER_M * 100).toFixed(1) + "%" });

  return (
    <div className="section to-page">
      <style>{tryOnCss}</style>
      <div className="shop-crumb"><Link to="/">Trang chủ</Link><span>/</span><h1>Thử đèn trong phòng</h1></div>
      <div className="to-wrap">
        <div className={"to-stage" + (night ? " to-night" : "")} ref={stage}>
          <div className="to-tilt">
            <div className="to-room"/>
            <div className="to-dim"/>
            <div className="to-glow" key={"g" + sel}/>
            <div className="to-pool" key={"p" + sel}/>
            {prev != null && <img className="to-lamp to-out" src={LAMPS[prev].src} alt="" style={lampStyle(LAMPS[prev])}/>}
            <button className="to-lamp-btn" key={sel} style={lampStyle(lamp)} onClick={() => { askTilt(); setInfo(v => !v); }} aria-label={"Xem thông tin " + lamp.p.name + " " + lamp.code}>
              <img className="to-lamp to-in" src={lamp.src} alt={lamp.p.name + " " + lamp.code}/>
              <span className="to-tag">{lamp.code}</span>
            </button>
          </div>
          <button className="to-switch" onClick={() => setNight(v => !v)}>{night ? "☀ Bật sáng phòng" : "🌙 Xem buổi tối"}</button>
          {!info && <div className="to-hint">Bấm vào đèn để xem giá</div>}
          {info && <div className="to-card">
            <button className="to-x" onClick={() => setInfo(false)} aria-label="Đóng">×</button>
            <div className="to-card-name">{lamp.p.name} <b>{lamp.code}</b></div>
            <div className="to-card-size">{sizeText(lamp.p)}</div>
            <div className="to-card-price">{fmt(lamp.p.price)}{lamp.p.originalPrice > lamp.p.price && <s>{fmt(lamp.p.originalPrice)}</s>}</div>
            <div className="to-card-btns">
              <a className="to-zalo" href={ZALO_URL} target="_blank" rel="noopener noreferrer">Hỏi qua Zalo {HOTLINE_DISPLAY}</a>
              <Link className="to-more" to={productPath(lamp.p)}>Xem chi tiết</Link>
            </div>
          </div>}
        </div>
        <div className="to-side">
          <div className="to-side-title">Chọn mẫu đèn <span>{LAMPS.length} mẫu</span></div>
          <div className="to-list">
            {LAMPS.map((l, i) => (
              <button key={l.code} className={"to-item" + (i === sel ? " on" : "")} onClick={() => pick(i)}>
                <span className="to-thumb"><img src={l.src} alt={l.p.name + " " + l.code} loading="lazy"/></span>
                <span className="to-item-txt"><b>{l.code}</b><small>{l.p.name}</small><em>{fmt(l.p.price)}</em></span>
              </button>
            ))}
          </div>
          <p className="to-note">Đèn được ghép từ ảnh thật của sản phẩm, kích thước theo tỉ lệ tương đối với phòng. Ảnh là ảnh phẳng nên không xoay đèn được. Cần tư vấn mẫu hợp phòng nhà mình, nhắn <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a>.</p>
        </div>
      </div>
    </div>
  );
}

const tryOnCss = `
.to-page{max-width:1240px}
.to-wrap{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:18px;align-items:start}
.to-stage{--tx:0;--ty:0;position:relative;aspect-ratio:1080/1350;max-height:84vh;width:100%;margin:0 auto;border-radius:14px;overflow:hidden;background:#1d1a16;perspective:900px;box-shadow:0 10px 40px rgba(0,0,0,.25);touch-action:pan-y}
.to-tilt{position:absolute;inset:-3%;transform:rotateY(calc(var(--tx)*3deg)) rotateX(calc(var(--ty)*-2.5deg));transform-style:preserve-3d;transition:transform .25s ease-out}
.to-room{position:absolute;inset:0;background:url(/thu-den/phong-khach.jpg) center top/100% auto no-repeat;transform:translate3d(calc(var(--tx)*-6px),calc(var(--ty)*-5px),0) scale(1.02);transition:filter .6s}
.to-dim{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 20%,rgba(0,0,0,0) 30%,rgba(0,0,0,.35));pointer-events:none;transition:background .6s}
.to-night .to-room{filter:brightness(.42) saturate(.85)}
.to-night .to-dim{background:radial-gradient(70% 55% at 50% 24%,rgba(0,0,0,0),rgba(0,0,0,.55))}
.to-glow{position:absolute;left:50%;top:22%;width:90%;height:48%;transform:translate(calc(-50% + var(--tx)*10px),calc(-50% + var(--ty)*8px));background:radial-gradient(closest-side,rgba(255,214,150,.55),rgba(255,196,120,.18) 55%,rgba(255,190,110,0));mix-blend-mode:screen;opacity:0;animation:toGlow 1.2s .35s ease forwards;pointer-events:none}
.to-night .to-glow{background:radial-gradient(closest-side,rgba(255,206,140,.8),rgba(255,190,110,.28) 55%,rgba(255,190,110,0))}
.to-pool{position:absolute;left:50%;top:79%;width:62%;height:16%;transform:translate(calc(-50% + var(--tx)*4px),-50%);background:radial-gradient(closest-side,rgba(255,210,150,.35),rgba(255,210,150,0));mix-blend-mode:screen;opacity:0;animation:toGlow 1.4s .5s ease forwards;pointer-events:none}
.to-night .to-pool{background:radial-gradient(closest-side,rgba(255,200,130,.5),rgba(255,200,130,0))}
.to-lamp-btn{position:absolute;left:50%;top:9.6%;padding:0;border:0;background:none;cursor:pointer;transform:translate3d(calc(-50% + var(--tx)*16px),calc(var(--ty)*12px),40px);transition:transform .25s ease-out}
.to-lamp{display:block;width:100%;height:auto;max-height:60vh;object-fit:contain;object-position:top;transform-origin:50% 0;filter:drop-shadow(0 16px 14px rgba(0,0,0,.35)) drop-shadow(0 0 12px rgba(255,220,160,.35))}
.to-night .to-lamp{filter:drop-shadow(0 0 18px rgba(255,214,150,.7)) brightness(1.08)}
.to-in{animation:toDrop .75s cubic-bezier(.2,.8,.25,1.15) both,toSwing 2.6s .75s ease-in-out}
img.to-out{position:absolute;left:50%;top:9.6%;transform:translateX(-50%);animation:toUp .45s ease-in forwards;pointer-events:none}
.to-tag{position:absolute;left:50%;top:calc(100% + 6px);transform:translateX(-50%);background:rgba(20,16,10,.7);color:#f5d9a0;font-size:12px;font-weight:600;padding:3px 9px;border-radius:20px;white-space:nowrap;letter-spacing:.3px;backdrop-filter:blur(4px)}
@keyframes toDrop{from{opacity:0;transform:translateY(-38px) scale(.94)}to{opacity:1;transform:none}}
@keyframes toSwing{0%,100%{transform:rotate(0)}25%{transform:rotate(.9deg)}60%{transform:rotate(-.6deg)}}
@keyframes toUp{to{opacity:0;transform:translate(-50%,-30px) scale(.96)}}
@keyframes toGlow{to{opacity:1}}
.to-switch{position:absolute;top:12px;right:12px;border:0;border-radius:20px;padding:7px 13px;font-size:13px;background:rgba(20,16,10,.65);color:#fff;cursor:pointer;backdrop-filter:blur(6px)}
.to-hint{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(20,16,10,.6);color:#fff;font-size:13px;padding:6px 14px;border-radius:20px;pointer-events:none;white-space:nowrap}
.to-card{position:absolute;left:12px;right:12px;bottom:12px;background:rgba(255,252,246,.94);backdrop-filter:blur(10px);border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.3);animation:toCard .3s ease both}
@keyframes toCard{from{opacity:0;transform:translateY(16px)}}
.to-x{position:absolute;right:8px;top:4px;border:0;background:none;font-size:24px;line-height:1;color:#666;cursor:pointer;padding:4px 8px}
.to-card-name{font-size:15px;padding-right:26px}
.to-card-size{font-size:13px;color:#777;margin-top:2px}
.to-card-price{font-size:20px;font-weight:700;color:#b8860b;margin:6px 0 10px}
.to-card-price s{font-size:13px;color:#999;font-weight:400;margin-left:8px}
.to-card-btns{display:flex;gap:8px}
.to-card-btns a{flex:1;text-align:center;padding:10px 8px;border-radius:9px;font-size:14px;font-weight:600;text-decoration:none}
.to-zalo{background:#0068ff;color:#fff}
.to-more{background:#fff;color:#333;border:1px solid #ddd}
.to-side-title{font-weight:700;font-size:16px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:baseline}
.to-side-title span{font-weight:400;font-size:13px;color:var(--muted,#888)}
.to-list{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-height:calc(84vh - 120px);overflow-y:auto;padding:2px}
.to-item{display:flex;flex-direction:column;gap:6px;border:2px solid transparent;border-radius:12px;background:#f7f4ef;padding:6px;cursor:pointer;text-align:left;transition:border-color .2s,transform .2s}
.to-item:hover{transform:translateY(-2px)}
.to-item.on{border-color:#c9a14a;background:#fff8e8}
.to-thumb{display:block;aspect-ratio:1;border-radius:8px;background:radial-gradient(circle at 50% 40%,#4a4034,#1d1a16);padding:8px}
.to-thumb img{width:100%;height:100%;object-fit:contain}
.to-item-txt{display:flex;flex-direction:column;line-height:1.3}
.to-item-txt b{font-size:13px}
.to-item-txt small{font-size:12px;color:#777}
.to-item-txt em{font-style:normal;font-size:13px;color:#b8860b;font-weight:600}
.to-note{font-size:12.5px;color:#777;line-height:1.5;margin-top:12px}
@media (max-width:820px){
  .to-wrap{grid-template-columns:1fr;gap:10px}
  .to-stage{max-height:none;border-radius:10px}
  .to-list{display:flex;overflow-x:auto;overflow-y:hidden;max-height:none;scroll-snap-type:x mandatory;gap:8px;padding-bottom:6px;-webkit-overflow-scrolling:touch}
  .to-item{flex:0 0 108px;scroll-snap-align:start;padding:5px}
  .to-side-title{margin:4px 2px 6px}
}
@media (prefers-reduced-motion:reduce){.to-in,.to-out,.to-glow,.to-pool{animation-duration:.01s}.to-tilt,.to-room,.to-lamp-btn{transition:none}}
`;
