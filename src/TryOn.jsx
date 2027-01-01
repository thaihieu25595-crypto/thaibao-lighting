// Trang thử đèn trong phòng kiểu IKEA: khách chụp hoặc chọn ảnh phòng nhà mình, đặt mẫu đèn lên, kéo, phóng to thu nhỏ.
// Ảnh phòng của khách chỉ xử lý ngay trên máy khách (không gửi lên máy chủ).
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, fmt, productPath, ZALO_URL, HOTLINE_DISPLAY, PAGE_PATHS } from "./data.js";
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
  // kind: ceil (treo, ốp trần), wall (gắn tường), table (đèn bàn), floor (đèn đứng)
  { id: 1243, img: "den-chum-dc8175t30-v2", d: 1.5, kind: "ceil" },
  { id: 2331, img: "den-chum-dc308t8", d: 0.78, kind: "ceil" },
  { id: 2278, img: "den-chum-pha-le-tpl07t800", d: 0.8, kind: "ceil" },
  { id: 133, img: "den-op-tran-otpl40406v1000", d: 1.0, kind: "ceil" },
  { id: 132, img: "den-op-tran-otpl3509t600", d: 0.6, kind: "ceil" },
  { id: 147, img: "den-op-tran-otpl40398t600", d: 0.6, kind: "ceil" },
  { id: 1408, img: "den-op-tran-ot1099t4-vang", d: 0.65, kind: "ceil" },
  { id: 2383, img: "den-gan-tuong-dong-vdc6036t3", d: 0.34, kind: "wall" },
  { id: 1691, img: "den-dung-dd12", d: 0.25, kind: "floor" },
  { id: 1230, img: "den-chum-pha-le-tpl17-v2", d: 0.8, kind: "ceil" },
  { id: 1265, img: "den-tha-thong-tang-tpl039t18-v2", d: 0.6, kind: "ceil" },
  { id: 1245, img: "den-chum-dc8860t20", d: 1.0, kind: "ceil" },
  { id: 2288, img: "den-chum-pha-le-dc1057t32", d: 1.4, kind: "ceil" },
  { id: 1231, img: "den-chum-pha-le-tpl2199t5-v2", d: 0.8, kind: "ceil" },
  { id: 2369, img: "den-chum-dong-dcd8121t16-2", d: 0.8, kind: "ceil" },
  { id: 2271, img: "den-chum-pha-le-tpl2001n1200", d: 1.2, kind: "ceil" },
  { id: 2377, img: "den-gan-tuong-dong-vdc0527t2", d: 0.33, kind: "wall" },
  { id: 2398, img: "den-gan-tuong-dong-vd07", d: 0.19, kind: "wall" },
  { id: 1523, img: "den-op-tran-kem-quat-otq8310vang", d: 1.0, kind: "ceil" },
  { id: 1409, img: "den-op-tran-ot1099t3-vang", d: 0.56, kind: "ceil" },
  { id: 1607, img: "den-tha-ttk56", d: 0.72, kind: "ceil" },
  { id: 221, img: "den-tha-ttk75", d: 0.6, kind: "ceil" },
  { id: 231, img: "den-tha-thd52", d: 0.4, kind: "ceil" },
  { id: 1819, img: "den-gan-tuong-vdc02", d: 0.15, kind: "wall" },
  { id: 1809, img: "den-gan-tuong-vpl41", d: 0.13, kind: "wall" },
  { id: 1656, img: "den-ban-db43", d: 0.35, kind: "table" },
  { id: 1711, img: "den-ban-db32", d: 0.35, kind: "table" },
  { id: 1721, img: "den-ban-db8119t4", d: 0.45, kind: "table" },
  { id: 1724, img: "den-dung-dd17", d: 0.55, kind: "floor" },
  { id: 1583, img: "den-tha-ttk116t8vang", d: 0.9, kind: "ceil" },
  { id: 1609, img: "den-tha-ttk17t6", d: 0.7, kind: "ceil" },
  { id: 1606, img: "den-tha-ttkhera45tron", d: 0.9, kind: "ceil" },
  { id: 1574, img: "den-tha-ttk114t4", d: 0.75, kind: "ceil" },
  { id: 1592, img: "den-tha-ttk9001t6", d: 0.75, kind: "ceil" },
  { id: 335, img: "den-tha-tcf74", d: 0.38, kind: "ceil" },
  { id: 313, img: "den-tha-tcf27a", d: 0.4, kind: "ceil" },
  { id: 316, img: "den-tha-tcf50t220", d: 0.22, kind: "ceil" },
  { id: 1610, img: "den-tha-ttk18t5", d: 0.8, kind: "ceil" },
  { id: 2326, img: "den-chum-dc268t8", d: 0.78, kind: "ceil" },
  { id: 146, img: "den-op-tran-otpl40400cn", d: 0.7, kind: "ceil" },
  { id: 1846, img: "den-gan-tuong-vdn553t2", d: 0.25, kind: "wall" },
].map(l => { const p = PRODUCTS.find(x => l.id != null ? x.id === l.id : x.code === l.code); return { kind: "ceil", ...l, p, code: p && p.code, src: "/thu-den/" + l.img + ".webp" }; }).filter(l => l.p);
// 12 mẫu đèn hợp từng phòng; chọn phòng nào thì danh sách đèn hiện theo phòng đó
const ROOM_SETS = Object.fromEntries(Object.entries({"phong-khach": ["DC5281T60", 1243, 2331, 2278, "DC6651T8", "DCD2301T10", 133, 132, 147, 1408, 2383, 1691], "sanh": ["DC231T35", 1230, 1265, 1245, 2288, 1231, 2369, 2271, "DC5281T60", "TPL8088", 2377, 2398], "phong-ngu": ["TTK90T6", 1523, 1409, 1607, 221, 231, 1819, 1809, 1656, 1711, 1721, 1724], "phong-an": ["TTK64T12", "TTK108T12", "TTK9051", 1583, 1609, 1606, 1574, 1592, 335, 313, 316, 1610], "phong-tiec": ["DC5281T60", "DC6018T15", "DC231T35", 1243, 2288, 1245, 2326, 2369, "TPL8088", 146, 2377, 1846]}).map(([k, xs]) => [k, xs.map(x => LAMPS.findIndex(l => l.code === x || l.p.id === x)).filter(i => i >= 0)]));
const ROOM_TABS = [["phong-khach", "Phòng khách"], ["sanh", "Sảnh thông tầng"], ["phong-ngu", "Phòng ngủ"], ["phong-an", "Phòng ăn"], ["phong-tiec", "Phòng tiệc"]];
// Vị trí đặt ban đầu theo loại đèn: đèn treo sát trần, đèn tường ngang tường, đèn bàn, đèn đứng thấp hơn
const KIND_Y = { wall: 0.32, table: 0.5, floor: 0.38 };
// Gợi ý công suất theo kinh nghiệm của cửa hàng (anh Rum); cỡ đèn chưa có quy tắc nên mời khách nhắn Zalo
const CALC_TYPES = [["khach", "Phòng khách"], ["thong-tang", "Phòng khách thông tầng, sảnh"], ["ngu", "Phòng ngủ"], ["an", "Phòng ăn, bếp"], ["tiec", "Phòng tiệc, khác"]];
const GROUP_CALC = { "phong-khach": "khach", sanh: "thong-tang", "phong-ngu": "ngu", "phong-an": "an", "phong-tiec": "tiec" };
function calcAdvice(type, area) {
  const a = parseFloat(String(area).replace(",", "."));
  if (!type) return [];
  if (type === "tiec") return ["Phòng tiệc và không gian lớn cần tính theo bản vẽ, anh/chị nhắn Zalo để được tư vấn."];
  if (!(a > 0)) return ["Anh/chị nhập diện tích phòng để xem gợi ý."];
  const W = (lo, hi) => Math.round(a * lo) + " đến " + Math.round(a * hi) + "W";
  if (type === "ngu") return ["Tổng công suất đèn nên khoảng " + W(6, 9) + " (6 đến 9W mỗi m²).", "Phòng ngủ không nên quá sáng, có thể dùng đèn có chỉnh độ sáng."];
  if (type === "an") return ["Tổng công suất đèn nên khoảng " + W(12, 15) + " (12 đến 15W mỗi m²), cần sáng để nấu nướng.", "Đèn thả bàn ăn nên 40 đến 80W mỗi đèn."];
  const open = type === "thong-tang";
  return ["Tổng công suất đèn nên khoảng " + (open ? Math.round(a * 9 + 5) + " đến " + Math.round(a * 12 + 10) + "W" : W(9, 12)) + (open ? " (9 đến 12W mỗi m², cộng thêm 5 đến 10W vì không gian mở)." : " (9 đến 12W mỗi m²)."),
    a <= 20 && !open ? "Đèn chính thường 30 đến 60W." : "Nên dùng đèn chùm 60 đến 120W, thêm đèn âm trần xung quanh hỗ trợ."];
}

const SAMPLE = { src: "/thu-den/phong-khach.jpg", w: 1080, h: 1530, x: 0.5, y: 0.086, perM: 0.338, sample: true, name: "Phòng khách mẫu" };
// Phòng mẫu gắn sản phẩm: mỗi phòng đặt sẵn đèn, khách bấm vào đèn để mở trang sản phẩm
const SCENES = [
  { key: "phong-khach", name: "Phòng khách", src: "/thu-den/phong-khach.jpg", w: 1080, h: 1530, lamps: [{ code: "DC5281T60", x: 0.5, y: 0.086, w: 0.61 }] },
  { key: "sanh", name: "Sảnh thông tầng", src: "/thu-den/sanh-thong-tang.jpg", w: 1080, h: 1531, lamps: [{ code: "DC231T35", x: 0.52, y: 0.12, w: 0.44 }] },
  { key: "phong-ngu", name: "Phòng ngủ", src: "/thu-den/phong-ngu.jpg", w: 702, h: 992, lamps: [{ code: "TTK90T6", x: 0.496, y: 0.105, w: 0.38 }] },
  { key: "phong-an", name: "Phòng ăn", src: "/thu-den/phong-an.jpg", w: 1080, h: 1531, lamps: [{ code: "TTK64T12", x: 0.485, y: 0, w: 0.46 }] },
  { key: "phong-tiec", name: "Phòng tiệc", src: "/thu-den/phong-tiec.jpg", w: 702, h: 992, lamps: [{ code: "DC5281T60", x: 0.3, y: 0.02, w: 0.4 }, { code: "DC6018T15", x: 0.72, y: 0.03, w: 0.34 }] },
].map(sc => ({ ...sc, lamps: sc.lamps.map(l => ({ ...l, li: LAMPS.findIndex(x => x.code === l.code) })).filter(l => l.li >= 0) }));
const MIN_W = 0.08, MAX_W = 1.2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sizeText = p => (p.desc.match(/[ØDLW]\s?\d{3,4}(\s?x\s?H\d{3,4})?/) || [""])[0];
const loadImg = src => new Promise((ok, no) => { const i = new Image(); if (!src.startsWith("blob:")) i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = no; i.src = src; });
let nextId = 1;
const startW = (l, r) => r.sample ? l.d * (r.perM || SAMPLE.perM) : clamp(l.d * 0.3, 0.25, 0.6);

export function TryOnPage() {
  const [room, setRoom] = useState(SAMPLE);          // ảnh nền: phòng mẫu hoặc ảnh của khách
  const [placed, setPlaced] = useState(() => [{ id: nextId++, li: 0, x: SAMPLE.x, y: SAMPLE.y, w: startW(LAMPS[0], SAMPLE) }]);
  const [selId, setSelId] = useState(() => placed[0]?.id ?? null);
  const [info, setInfo] = useState(false);
  const [group, setGroup] = useState("phong-khach");  // danh sách đèn theo phòng
  const [night, setNight] = useState(false);
  const [quote, setQuote] = useState(null);   // form gửi báo giá: null | { name, phone, note, state }
  const [calc, setCalc] = useState({ type: "", area: "", h: "" });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const stage = useRef(null);
  const ptrs = useRef(new Map());
  const gest = useRef(null);
  const camIn = useRef(null), fileIn = useRef(null);
  const own = !room.sample;
  const [erasing, setErasing] = useState(false);
  const [brush, setBrush] = useState(0.06);
  const [color, setColor] = useState("#c8c0b4");
  const [picking, setPicking] = useState(false);
  const cv = useRef(null), undo = useRef([]), last = useRef(null);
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
        return list.map((p, i) => ({ ...p, x: list.length > 1 ? 0.3 + 0.4 * i / (list.length - 1) : 0.5, y: 0.05, w: startW(LAMPS[p.li], {}) })); });
      setInfo(false); setMsg("Kéo đèn tới đúng chỗ trên trần. Chụm hai ngón tay trên đèn hoặc kéo thanh kích thước để chỉnh to nhỏ.");
    } catch { URL.revokeObjectURL(url); setMsg("Không mở được ảnh này, anh/chị thử ảnh khác nhé."); }
  };

  const useSample = () => { setRoom(SAMPLE); setPlaced(ps => ps.slice(0, 1).map(p => ({ ...p, x: SAMPLE.x, y: SAMPLE.y, w: startW(LAMPS[p.li], SAMPLE) }))); setMsg(""); };

  // Chọn mẫu ở danh sách: thay mẫu của đèn đang chọn, giữ nguyên chỗ đặt; chưa có đèn nào thì thêm mới
  const pick = li => {
    setInfo(false);
    if (!sel) { add(li); return; }
    // Đổi sang loại đèn khác (vd đèn trần sang đèn tường): đặt lại chỗ và cỡ theo loại mới
    if (LAMPS[li].kind !== LAMPS[sel.li].kind) {
      const y = KIND_Y[LAMPS[li].kind] ?? (own ? 0.05 : room.y);
      const x = LAMPS[li].kind === "ceil" ? (own ? 0.5 : room.x) : (sel.x < 0.5 ? 0.25 : 0.75);
      setPlaced(ps => ps.map(p => p.id === sel.id ? { ...p, li, x, y, w: clamp(startW(LAMPS[li], room), MIN_W, MAX_W), k: (p.k || 0) + 1 } : p));
      return;
    }
    const ratio = sel.w / startW(LAMPS[sel.li], room);
    setPlaced(ps => ps.map(p => p.id === sel.id ? { ...p, li, w: clamp(startW(LAMPS[li], room) * ratio, MIN_W, MAX_W), k: (p.k || 0) + 1 } : p));
  };
  const add = li => {
    const id = nextId++, n = placed.length;
    const x = own || LAMPS[li].kind !== "ceil" ? clamp(0.5 + (n % 2 ? 0.22 : -0.22) * Math.ceil(n / 2), 0.15, 0.85) : room.x;
    const y = KIND_Y[LAMPS[li].kind] ?? (own ? 0.05 : room.y);
    setPlaced(ps => [...ps, { id, li, x, y, w: startW(LAMPS[li], room) }]);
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
  const makeImage = async (maxW = 1600) => {
    const bg = await loadImg(room.src);
    const W = Math.min(maxW, room.w), H = Math.round(W * room.h / room.w), band = Math.round(W * 0.07);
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
      g.fillStyle = gr; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      if (night && LAMPS[p.li].kind === "ceil") {   // vệt sáng hắt xuống dưới đèn khi bật đèn
        const py = Math.min(H * 0.92, ly + lh + lw * 0.9), pr = lw * 1.4;
        const pg = g.createRadialGradient(cx, py, 0, cx, py, pr);
        pg.addColorStop(0, "rgba(255,200,130,.32)"); pg.addColorStop(1, "rgba(255,190,110,0)");
        g.fillStyle = pg; g.fillRect(cx - pr, py - pr, pr * 2, pr * 2);
      }
      g.restore();
      g.drawImage(im, lx, ly, lw, lh);
    }
    g.fillStyle = "#1d1a16"; g.fillRect(0, H, W, band);
    g.fillStyle = "#f5d9a0"; g.font = `600 ${Math.round(band * 0.34)}px sans-serif`; g.textBaseline = "middle";
    g.fillText("Thái Bảo Lighting · Zalo " + HOTLINE_DISPLAY + " · " + [...new Set(placed.map(p => LAMPS[p.li].code))].join(", "), band * 0.35, H + band / 2);
    return new Promise(ok => c.toBlob(b => ok(b), "image/jpeg", 0.88));
  };
  const codesText = () => [...new Set(placed.map(p => LAMPS[p.li].code))].join(", ");
  const calcText = () => {
    const t = CALC_TYPES.find(x => x[0] === calc.type);
    return [t && "Loại phòng: " + t[1], calc.area && "Diện tích: " + calc.area + " m²", calc.h && "Trần cao: " + calc.h + " m"].filter(Boolean).join(", ");
  };
  // Gửi ảnh phòng đã đặt đèn + mã đèn về cửa hàng để nhân viên gọi lại báo giá
  const sendQuote = async e => {
    e.preventDefault();
    if (!quote || quote.state === "sending") return;
    const phone = quote.phone.replace(/[\s.-]/g, "");
    if (quote.name.trim().length < 2 || !/^(0|\+84)\d{9}$/.test(phone)) { setQuote(q => ({ ...q, state: "bad" })); return; }
    setQuote(q => ({ ...q, state: "sending" }));
    try {
      const blob = await makeImage(1200);
      const img = await new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = no; fr.readAsDataURL(blob); });
      const message = ["Mẫu đèn: " + codesText(), "Phòng: " + (own ? "ảnh phòng của khách" : room.name), calcText(), quote.note.trim() && "Khách ghi: " + quote.note.trim()].filter(Boolean).join("\n");
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "tryon", name: quote.name.trim(), phone, message, img, website: quote.website || "" }) });
      const d = await r.json().catch(() => ({}));
      setQuote(q => ({ ...q, state: d.ok ? "done" : "fail" }));
    } catch { setQuote(q => ({ ...q, state: "fail" })); }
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

  // Cọ tẩy đèn cũ: tô màu trần lên chỗ đèn cũ trong ảnh của khách (chạy trên máy khách, miễn phí)
  const startErase = async () => {
    const im = await loadImg(room.src);
    const k = Math.min(1, 1400 / Math.max(room.w, room.h));
    const c = cv.current; c.width = Math.round(room.w * k); c.height = Math.round(room.h * k);
    const g = c.getContext("2d"); g.drawImage(im, 0, 0, c.width, c.height);
    // màu trần mặc định: trung vị của vài ô nhỏ ở phần trên ảnh (tránh dính đèn cũ)
    const cs = [];
    for (const fy of [0.12, 0.2, 0.28]) for (const fx of [0.2, 0.35, 0.65, 0.8]) {
      const d = g.getImageData(Math.round(c.width * fx), Math.round(c.height * fy), 8, 8).data;
      let r = 0, gg = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; }
      cs.push([r / 64 | 0, gg / 64 | 0, b / 64 | 0]);
    }
    cs.sort((x, y) => (x[0] + x[1] + x[2]) - (y[0] + y[1] + y[2]));
    const m = cs[cs.length >> 1]; setColor(`rgb(${m[0]},${m[1]},${m[2]})`);
    undo.current = []; setErasing(true); setInfo(false); setSelId(null); setPicking(false);
    setMsg("Chạm vào chỗ trần trống để lấy đúng màu trần, rồi tô lên đèn cũ. Trần phẳng sẽ đẹp, trần có hoa văn sẽ hơi lộ.");
  };
  const cvPt = e => { const r = cv.current.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * cv.current.width, y: (e.clientY - r.top) / r.height * cv.current.height }; };
  const dab = (g, x, y, rad) => {
    const gr = g.createRadialGradient(x, y, rad * 0.55, x, y, rad);
    gr.addColorStop(0, color); gr.addColorStop(1, color.replace("rgb(", "rgba(").replace(")", ",0)"));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
  };
  const eraseDown = e => {
    e.preventDefault();
    const c = cv.current, g = c.getContext("2d"), p = cvPt(e);
    if (picking) {
      const d = g.getImageData(Math.max(0, p.x - 3 | 0), Math.max(0, p.y - 3 | 0), 6, 6).data;
      let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; }
      setColor(`rgb(${r / n | 0},${gg / n | 0},${b / n | 0})`); setPicking(false); return;
    }
    try { c.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ }
    undo.current.push(g.getImageData(0, 0, c.width, c.height)); if (undo.current.length > 4) undo.current.shift();
    last.current = p; dab(g, p.x, p.y, brush * c.width);
  };
  const eraseMove = e => {
    if (!last.current) return;
    const c = cv.current, g = c.getContext("2d"), p = cvPt(e), a = last.current, rad = brush * c.width;
    const steps = Math.max(1, Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / (rad / 3)));
    for (let i = 1; i <= steps; i++) dab(g, a.x + (p.x - a.x) * i / steps, a.y + (p.y - a.y) * i / steps, rad);
    last.current = p;
  };
  const eraseUp = () => { last.current = null; };
  const undoErase = () => { const d = undo.current.pop(); if (d) cv.current.getContext("2d").putImageData(d, 0, 0); };
  const finishErase = () => {
    const c = cv.current;
    c.toBlob(b => { if (b) { const url = URL.createObjectURL(b); setRoom({ src: url, url, w: c.width, h: c.height }); } setErasing(false); setMsg(""); }, "image/jpeg", 0.92);
  };
  // Mở đúng phòng mẫu đã chọn trong công cụ, cùng các đèn gắn sẵn ở phòng đó
  const tryScene = (sc, smooth = true) => {
    const f = sc.lamps[0];
    setRoom({ src: sc.src, w: sc.w, h: sc.h, sample: true, name: sc.name, x: f.x, y: f.y, perM: f.w / LAMPS[f.li].d });
    setErasing(false); setNight(false); setMsg(""); setGroup(sc.key); setCalc(c => ({ ...c, type: GROUP_CALC[sc.key] || c.type }));
    const list = sc.lamps.map(l => ({ id: nextId++, li: l.li, x: l.x, y: l.y, w: l.w }));
    setPlaced(list); setSelId(list[0].id); setInfo(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  };
  // Từ trang chủ bấm vào phòng nào thì mở sẵn phòng đó (?phong=...)
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("phong");
    const sc = k && SCENES.find(x => x.key === k);
    if (sc) tryScene(sc, false); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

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
      <p className="to-lead">{own ? "Đang dùng ảnh phòng của bạn." : "Chụp trần phòng khách, phòng ăn hay sảnh nhà bạn, rồi chọn mẫu đèn để xem treo lên có hợp không."} Ảnh chỉ mở trên máy bạn, chỉ gửi cho cửa hàng khi bạn bấm Gửi báo giá.</p>
      <div className="to-wrap">
        <div>
          <div className={"to-stage" + (night ? " to-night" : "")} ref={stage} style={stageStyle}
            onPointerDown={erasing ? undefined : stageDown} onPointerMove={erasing ? undefined : stageMove} onPointerUp={erasing ? undefined : stageUp} onPointerCancel={erasing ? undefined : stageUp}>
            <canvas ref={cv} role="img" aria-label="Vùng tô tẩy đèn cũ" className={"to-room to-cv" + (erasing ? " on" : "")} onPointerDown={eraseDown} onPointerMove={eraseMove} onPointerUp={eraseUp} onPointerCancel={eraseUp}/>
            {!erasing && <img className="to-room" src={room.src} alt={own ? "Ảnh phòng của bạn" : room.name} draggable="false"/>}
            <div className="to-dim"/>
            {!erasing && placed.map(p => {
              const l = LAMPS[p.li];
              return (
                <div key={p.id} className={"to-lamp" + (p.id === selId ? " on" : "")} style={{ left: p.x * 100 + "%", top: p.y * 100 + "%", width: p.w * 100 + "%" }}
                  onPointerDown={e => lampDown(e, p)}>
                  <span className="to-glow"/>
                  {l.kind === "ceil" && <span className="to-pool"/>}
                  <img key={p.k || 0} src={l.src} alt={baseName(l.p) + " " + l.code} draggable="false"/>
                  {p.id === selId && <span className="to-tag">{l.code}</span>}
                </div>
              );
            })}
            {!erasing && <button className="to-switch" onPointerDown={e => e.stopPropagation()} onClick={() => setNight(v => !v)}>{night ? "☀ Tắt đèn (ban ngày)" : "💡 Bật đèn (buổi tối)"}</button>}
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
          {erasing ? <div className="to-tools">
            <button className={"to-btn" + (picking ? " to-main" : "")} onClick={() => setPicking(v => !v)}><span className="to-sw" style={{ background: color }}/>{picking ? "Chạm vào trần…" : "Lấy màu trần"}</button>
            <label className="to-size">Cỡ cọ<input type="range" min="0.02" max="0.15" step="0.005" value={brush} onChange={e => setBrush(+e.target.value)}/></label>
            <button className="to-btn to-ghost" onClick={undoErase}>Hoàn tác</button>
            <button className="to-btn to-main" onClick={finishErase}>Xong</button>
          </div> : <div className="to-tools">
            {own && <button className="to-btn to-ghost" onClick={startErase}>🧽 Tẩy đèn cũ</button>}
            {sel ? <>
              <label className="to-size">Kích thước<input type="range" min={MIN_W} max={MAX_W} step="0.01" value={sel.w} onChange={e => resize(+e.target.value)}/></label>
              <button className="to-btn to-ghost" onClick={remove}>Bỏ đèn này</button>
            </> : <span className="to-tip">{placed.length ? "Chạm vào đèn để chọn, kéo để di chuyển." : "Chọn một mẫu đèn bên dưới để đặt vào phòng."}</span>}
            <button className="to-btn to-ghost" onClick={() => add(sel ? sel.li : 0)}>+ Thêm 1 đèn</button>
            <button className="to-btn to-main" onClick={() => setQuote(q => q || { name: "", phone: "", note: "", state: "" })} disabled={!placed.length}>📩 Gửi báo giá</button>
            <button className="to-btn to-ghost" onClick={saveImage} disabled={busy || !placed.length}>{busy ? "Đang tạo ảnh…" : "Lưu ảnh, gửi Zalo"}</button>
          </div>}
          {msg && <p className="to-msg">{msg}</p>}
          {quote && (quote.state === "done"
            ? <div className="to-quote"><b>Đã gửi cho cửa hàng.</b> Nhân viên Thái Bảo sẽ gọi lại báo giá cho anh/chị sớm. Cần gấp, anh/chị nhắn <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a>.</div>
            : <form className="to-quote" onSubmit={sendQuote}>
              <b>Gửi báo giá</b>
              <p>Ảnh phòng đang đặt đèn và mã đèn ({codesText()}) sẽ gửi cho cửa hàng để báo giá. Nhân viên gọi lại cho anh/chị.</p>
              <input placeholder="Họ tên" value={quote.name} onChange={e => setQuote(q => ({ ...q, name: e.target.value, state: "" }))} autoComplete="name"/>
              <input placeholder="Số điện thoại" inputMode="tel" value={quote.phone} onChange={e => setQuote(q => ({ ...q, phone: e.target.value, state: "" }))} autoComplete="tel"/>
              <textarea placeholder="Ghi chú (không bắt buộc)" rows="2" value={quote.note} onChange={e => setQuote(q => ({ ...q, note: e.target.value }))}/>
              <input className="to-hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={quote.website || ""} onChange={e => setQuote(q => ({ ...q, website: e.target.value }))}/>
              {quote.state === "bad" && <p className="to-err">Anh/chị nhập họ tên và số điện thoại 10 số giúp cửa hàng nhé.</p>}
              {quote.state === "fail" && <p className="to-err">Chưa gửi được. Anh/chị bấm Lưu ảnh rồi gửi qua <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a> giúp cửa hàng nhé.</p>}
              <div className="to-tools"><button className="to-btn to-main" disabled={quote.state === "sending"}>{quote.state === "sending" ? "Đang gửi…" : "Gửi cho cửa hàng"}</button><button type="button" className="to-btn to-ghost" onClick={() => setQuote(null)}>Đóng</button></div>
            </form>)}
        </div>
        <div className="to-side">
          <div className="to-side-title">Chọn mẫu đèn <span>{(ROOM_SETS[group] || []).length} mẫu</span></div>
          <div className="to-tabs">
            {ROOM_TABS.map(([k, n]) => <button key={k} className={"to-tab" + (k === group ? " on" : "")} onClick={() => setGroup(k)}>{n}</button>)}
          </div>
          <div className="to-list">
            {(ROOM_SETS[group] || []).map(i => { const l = LAMPS[i]; return (
              <button key={l.code} className={"to-item" + (sel && sel.li === i ? " on" : "")} onClick={() => pick(i)}>
                <span className="to-thumb"><img src={l.src} alt={baseName(l.p) + " " + l.code} loading="lazy"/></span>
                <span className="to-item-txt"><b>{l.code}</b><small>{baseName(l.p)}</small><em>{fmt(l.p.price)}</em></span>
              </button>); })}
          </div>
          <p className="to-ask">Nếu không có mẫu đèn thử anh/chị thích ở đây, hãy nhắn Zalo để nhân viên hỗ trợ. <a className="to-btn to-main" href={ZALO_URL} target="_blank" rel="noopener noreferrer">Nhắn Zalo {HOTLINE_DISPLAY}</a></p>
          <div className="to-calc">
            <b>Gợi ý công suất đèn</b>
            <div className="to-calc-row">
              <select value={calc.type || GROUP_CALC[group]} onChange={e => setCalc(c => ({ ...c, type: e.target.value }))} aria-label="Loại phòng">
                {CALC_TYPES.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
              </select>
              <input inputMode="decimal" placeholder="Diện tích m²" value={calc.area} onChange={e => setCalc(c => ({ ...c, area: e.target.value, type: c.type || GROUP_CALC[group] }))}/>
              <input inputMode="decimal" placeholder="Trần cao m" value={calc.h} onChange={e => setCalc(c => ({ ...c, h: e.target.value, type: c.type || GROUP_CALC[group] }))}/>
            </div>
            <ul>{calcAdvice(calc.type || GROUP_CALC[group], calc.area).map(t => <li key={t}>{t}</li>)}</ul>
            <p>Cỡ đèn và độ thả theo chiều cao trần, anh/chị nhắn <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a> để được tư vấn đúng. Bấm Gửi báo giá, số liệu này gửi kèm cho cửa hàng.</p>
          </div>
          <p className="to-note">Đèn được ghép từ ảnh thật của sản phẩm nên không xoay được. Cỡ đèn trên ảnh phòng của bạn là tương đối, cần đúng kích thước cho trần nhà mình, nhắn <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a> để cửa hàng tư vấn.</p>
        </div>
      </div>
      <h2 className="to-h2">Phòng mẫu Thái Bảo</h2>
      <p className="to-lead">Bấm vào đèn trong ảnh để xem sản phẩm, hoặc thử ngay mẫu đó trong phòng nhà bạn.</p>
      <div className="to-scenes">
        {SCENES.map(sc => (
          <div key={sc.key} className="to-scene">
            <div className={"to-scene-img" + (sc.lamps.length > 1 ? " to-multi" : "")} style={{ aspectRatio: sc.w + " / " + sc.h }}>
              <img className="to-room" src={sc.src} alt={sc.name} loading="lazy"/>
              {sc.lamps.map(l => { const L = LAMPS[l.li]; return (
                <div key={l.code} className="to-slamp" style={{ left: l.x * 100 + "%", top: l.y * 100 + "%", width: l.w * 100 + "%" }}>
                  <span className="to-glow"/>
                  <img src={L.src} alt={baseName(L.p) + " " + L.code} loading="lazy"/>
                  <Link className="to-hot" to={productPath(L.p)} aria-label={"Xem " + baseName(L.p) + " " + L.code}><i/><b>{L.code}</b><em>{fmt(L.p.price)}</em></Link>
                </div>); })}
            </div>
            <div className="to-scene-bar"><b>{sc.name}</b>
              <button className="to-btn to-ghost" onClick={() => tryScene(sc)}>Mở phòng này để thử đèn</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Khối trên trang chủ (thay chỗ combo): 3 phòng mẫu, bấm vào là mở trang thử đèn
export function TryOnBlock() {
  return (
    <div className="section">
      <style>{tryOnCss}</style>
      <div className="section-header"><h2 className="section-title">Thử đèn trong phòng nhà bạn</h2></div>
      <p className="to-lead">Chụp ảnh phòng nhà mình, chọn mẫu đèn chùm, đèn thả và xem treo lên trần có hợp không, trước khi đặt mua. Ảnh chỉ mở trên máy bạn.</p>
      <div className="to-scenes to-home">
        {SCENES.map(sc => (
          <Link key={sc.key} to={PAGE_PATHS.tryon + "?phong=" + sc.key} className="to-scene">
            <div className={"to-scene-img" + (sc.lamps.length > 1 ? " to-multi" : "")} style={{ aspectRatio: sc.w + " / " + sc.h }}>
              <img className="to-room" src={sc.src} alt={sc.name} loading="lazy"/>
              {sc.lamps.map(l => { const L = LAMPS[l.li]; return (
                <div key={l.code} className="to-slamp" style={{ left: l.x * 100 + "%", top: l.y * 100 + "%", width: l.w * 100 + "%" }}>
                  <span className="to-glow"/><img src={L.src} alt={baseName(L.p) + " " + L.code} loading="lazy"/>
                </div>); })}
            </div>
            <div className="to-scene-bar"><b>{sc.name}</b><span className="to-btn to-main">Thử ngay</span></div>
          </Link>
        ))}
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
.to-tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px;padding-bottom:2px}
.to-tab{flex:0 0 auto;border:1px solid #d9cfbd;background:#fff;color:#2a2418;border-radius:18px;padding:6px 12px;font-size:13px;cursor:pointer;white-space:nowrap}
.to-tab.on{background:#2a2418;border-color:#2a2418;color:#f5d9a0;font-weight:600}
.to-pool{position:absolute;left:-60%;top:100%;width:220%;height:160%;background:radial-gradient(closest-side,rgba(255,200,130,.38),rgba(255,190,110,0));mix-blend-mode:screen;pointer-events:none;opacity:0;transition:opacity .5s}
.to-night .to-pool{opacity:1}
.to-quote{margin-top:10px;padding:12px;border:1px solid #eadfc8;background:#fbf6ec;border-radius:10px;font-size:14px;line-height:1.5}
.to-quote p{margin:4px 0 8px;color:#555}
.to-quote input,.to-quote textarea,.to-calc input,.to-calc select{width:100%;box-sizing:border-box;border:1px solid #d9cfbd;border-radius:8px;padding:9px 10px;font-size:15px;margin-bottom:8px;background:#fff;font-family:inherit}
.to-hp{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;opacity:0}
.to-err{color:#a33!important}
.to-calc{margin-top:12px;padding:10px 12px;border:1px solid #eadfc8;border-radius:10px;font-size:14px;line-height:1.5}
.to-calc-row{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr);gap:6px;margin-top:8px}
.to-calc ul{margin:2px 0 6px;padding-left:18px}
.to-calc p{font-size:12.5px;color:#777;margin:0}
.to-ask{font-size:14px;line-height:1.5;margin-top:12px;padding:10px 12px;background:#fbf6ec;border:1px solid #eadfc8;border-radius:10px}
.to-ask .to-btn{display:inline-block;margin-top:8px;text-decoration:none;min-height:0}
.to-cv{display:none;touch-action:none;pointer-events:auto}
.to-cv.on{display:block;cursor:crosshair}
.to-sw{display:inline-block;width:18px;height:18px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #bbb;vertical-align:-4px;margin-right:6px}
.to-h2{font-size:22px;margin:34px 0 4px}
.to-scenes{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.to-scene{background:#f7f4ef;border-radius:14px;overflow:hidden;display:block;text-decoration:none;color:#222}
.to-home .to-scene-bar .to-btn{min-height:0;padding:8px 14px}
.to-scene-img{position:relative;overflow:hidden;background:#1d1a16}
.to-slamp{position:absolute;transform:translateX(-50%)}
.to-slamp img{position:relative;display:block;width:100%;height:auto;max-width:none;filter:drop-shadow(0 14px 12px rgba(0,0,0,.35))}
.to-hot{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;background:rgba(20,16,10,.78);color:#fff;text-decoration:none;border-radius:22px;padding:6px 12px 6px 8px;font-size:12.5px;white-space:nowrap;z-index:2}
.to-hot i{width:12px;height:12px;border-radius:50%;background:#f5d9a0;box-shadow:0 0 0 0 rgba(245,217,160,.8);animation:toPulse 1.8s infinite}
.to-hot em{font-style:normal;color:#f5d9a0;font-weight:600}
@keyframes toPulse{70%{box-shadow:0 0 0 10px rgba(245,217,160,0)}100%{box-shadow:0 0 0 0 rgba(245,217,160,0)}}
.to-scene-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px}
.to-scene-bar b{font-size:15px}
@media (max-width:1100px){.to-scenes{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:820px){
  .to-scenes{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .to-scene-bar{padding:8px}
  .to-scene-bar b{font-size:14px}
  .to-scene-bar .to-btn{font-size:12.5px;padding:7px 8px;min-height:0}
  .to-hot{font-size:11px;padding:4px 8px 4px 6px}
  .to-multi .to-hot em{display:none}
  .to-home{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px}
  .to-home .to-scene{flex:0 0 72%;scroll-snap-align:start}
  .to-wrap{grid-template-columns:minmax(0,1fr);gap:12px}
  .to-stage{border-radius:10px}
  .to-list{display:flex;overflow-x:auto;overflow-y:hidden;max-height:none;scroll-snap-type:x mandatory;gap:8px;padding-bottom:6px;-webkit-overflow-scrolling:touch}
  .to-item{flex:0 0 108px;width:108px;scroll-snap-align:start;padding:5px}
  .to-btn{flex:1 1 auto}
}
@media (prefers-reduced-motion:reduce){.to-lamp img,.to-card{animation:none}}
`;
