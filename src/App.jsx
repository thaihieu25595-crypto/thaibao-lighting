import { ProductGallery } from "./ProductGallery.jsx";
import { useState, useRef, useEffect, useContext, useMemo } from "react";
import {
  CATALOGUES_TRANG_TRI, PRODUCTS, LISTING, toListing, NAV_ITEMS, BANNERS, fmt,
  HOTLINE, HOTLINE_DISPLAY, ZALO_URL, FACEBOOK_URL, SITE_URL, CATEGORY_KEYS,
  pathFor, productPath, sizeLabel, resolveRoute, getMeta, PAGE_PATHS, DEPOSIT, depositOf, VOUCHER_PERCENT, STORE, CATEGORY_INTRO,
} from "./data.js";
import { css } from "./styles.js";
import { decorFirst } from "./catalog.js";
import { ComboPage } from "./Combo.jsx";
import { TryOnPage, TryOnBlock } from "./TryOn.jsx";
import { comboToCart, comboCss, COMBO_VOUCHER_KEY } from "./combos.js";
import ChatBot from "./ChatBot.jsx";
import { NavContext, Link, ProductCard, baseName } from "./shared.jsx";
import {
  PromoBar, SpacePicker, SpacePage, HomeTabs, ListingGrid, VideoBlock, BlogTeaser, BlogPage, PostPage,
  VoucherBlock, VoucherPage, SpecTable, StoreAddress, TrustSection, useSeason, FESTIVE_BANNER, tetBanner, Garland, Snow, XmasDefs, Baubles, Sparkles, XmasGreeting, TetStrip, TetLanterns, Petals, usePetals,
} from "./Extras.jsx";

const sideLabel = k => { const l = catLabel(k); return l.charAt(0) + l.slice(1).toLowerCase(); };

// Trang danh mục dạng kệ hàng: tiêu đề, số kết quả, lưới sản phẩm, danh mục bên cạnh, nút xem thêm
function ShopPage({ cat, items, onAdd }) {
  return (
    <div className="section shop">
      <div className="shop-top">
        <div className="shop-crumb"><Link to="/">Trang chủ</Link><span>/</span><h1>{catLabel(cat)}</h1></div>
        <div className="shop-count">{items.length === 0 ? "Chưa có sản phẩm" : items.length + " sản phẩm"}</div>
      </div>
      {CATEGORY_INTRO[cat] && <p className="shop-intro">{CATEGORY_INTRO[cat]} Ship COD toàn quốc, miễn phí giao nội thành TP. Hồ Chí Minh, bảo hành 1 năm. Mua cho công trình? <Link to="/bao-gia-cong-trinh">Gửi yêu cầu báo giá</Link>.</p>}
      <div className="shop-layout">
        <div className="shop-main">
          <ListingGrid key={"cat:" + cat} listKey={"cat:" + cat} items={items} onAdd={onAdd}/>
        </div>
        <aside className="shop-side">
          <div className="shop-side-title">Danh mục sản phẩm</div>
          <ul>
            {CATEGORY_KEYS.map(k => (
              <li key={k}>
                <Link to={pathFor(k)} className={k === cat ? "on" : ""}>
                  {sideLabel(k)}<span>({LISTING.filter(p => p.category === k).length})</span>
                </Link>
              </li>
            ))}
            <li><Link to="/catalogue">Catalogue</Link></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

// Trang chủ: mỗi danh mục một hàng 4 sản phẩm và nút xem tất cả
function HomeShelves({ onAdd }) {
  return CATEGORY_KEYS.map(k => {
    const list = LISTING.filter(p => p.category === k);
    if (!list.length) return null;
    return (
      <div className="section home-shelf" key={k}>
        <div className="section-header">
          <h2 className="section-title">{catLabel(k)}</h2>
          <Link to={pathFor(k)} className="see-all">Xem tất cả {list.length}</Link>
        </div>
        <div className="shelf-grid">{list.slice(0, 4).map(p => <ProductCard key={p.id} p={p} onAdd={onAdd}/>)}</div>
      </div>
    );
  });
}

// Chép chữ vào bộ nhớ tạm, chạy được cả trong trình duyệt của Zalo, Facebook trên điện thoại
function copyText(text) {
  let ok = false;
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;";
    document.body.appendChild(ta);
    ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
    ok = document.execCommand("copy");
    document.body.removeChild(ta);
  } catch { ok = false; }
  if (!ok && navigator.clipboard?.writeText) { navigator.clipboard.writeText(text).catch(() => {}); ok = true; }
  return ok;
}
const PHONE_RE = /^0\d{9}$/;
// Kiểm tra số nhà, tên đường: không trống, không phải dãy chữ vô nghĩa, chữ có dấu phải đúng tiếng Việt
const VN_WORD = new RegExp("^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnprstvx])?(?:" +
  "(?:uye|ie|ye|uo|oa|oe|uy|ua|ue|oo|a|e|i|o|u|y)(?:c|m|n|ng|p|t)?" +
  "|(?:uye|ie|ye|oa|oe|uy|ue|a|e|i|y)(?:ch|nh)" +
  "|ieu|yeu|oai|oay|uay|uoi|uou|uya|uyu|oeo|ai|ao|au|ay|eo|eu|ia|iu|oi|ui|uu)$");
function streetProblem(raw) {
  const s = String(raw || "").trim();
  if (!s) return "Nhập số nhà, tên đường";
  const bad = "Số nhà, tên đường chưa đúng, anh/chị ghi lại giúp cửa hàng";
  const plain = w => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  const words = s.split(/[\s,.;/()-]+/).filter(Boolean);
  if (s.length < 4 || words.length < 2) return bad;
  let odd = 0, alpha = 0;
  for (const w of words) {
    if (/\d/.test(w)) continue;
    const p = plain(w);
    if (!/^[a-z]+$/.test(p)) continue;
    if (p.length <= 3 && !/[aeiouy]/.test(p)) continue; // viết tắt: kp, cc
    alpha++;
    if (VN_WORD.test(p)) continue;
    if (/[^\x00-\x7F]/.test(w) || p.length > 8) return bad; // chữ có dấu mà sai tiếng Việt, hoặc dãy chữ dài vô nghĩa
    odd++;
  }
  return odd >= 2 && odd * 10 > alpha * 4 && !/\d/.test(s) ? bad : ""; // tên tòa nhà tiếng Anh có số nhà vẫn nhận
}
// Danh sách tỉnh/thành, quận/huyện, phường/xã (Tổng cục Thống kê) kèm tên phường/xã mới sau sáp nhập 1/7/2025.
// Tải khi mở trang Đặt hàng: { p: [[mã, tên]], d: { mãTỉnh: [[mã, tên]] }, w: { mãQuận: [[tên, sốThứTựTênMới]] }, n: [[phườngMới, tỉnhMới]] }
let geoCache = null;
function loadGeo() {
  if (!geoCache) geoCache = fetch("/dia-chi.json").then(r => { if (!r.ok) throw new Error(); return r.json(); }).catch(e => { geoCache = null; throw e; });
  return geoCache;
}
const byName = new Intl.Collator("vi", { numeric: true }).compare;
const sortPlaces = list => [...list].sort((a, b) => {
  const rank = n => /^(Quận|Phường) \d/.test(n) ? 0 : /^(Quận|Phường|Thành phố|Thị xã)/.test(n) ? 1 : /^Thị trấn/.test(n) ? 2 : 3;
  return rank(a[1]) - rank(b[1]) || byName(a[1], b[1]);
});
const AREAS = ["TP. Hồ Chí Minh (nội thành)", "TP. Hồ Chí Minh (ngoại thành)", "Tỉnh, thành khác"];
const shipText = area => area === AREAS[0] ? "Miễn phí" : area ? "Báo phí qua Zalo khi xác nhận đơn" : "Chọn khu vực để xem";
const depositText = (total, code) => {
  const d = depositOf(total);
  if (d == null) return "Nhân viên báo số tiền cọc qua Zalo khi xác nhận đơn";
  const b = DEPOSIT.bank;
  return fmt(d) + " (" + DEPOSIT.percent + "%)" + (b ? ", chuyển khoản " + b.name + " " + (b.accountDisplay || b.account) + " - " + b.holder + ", nội dung " + code : "");
};
// Khối đặt cọc: số tiền cọc 30%, phần còn lại, tài khoản và mã QR của cửa hàng
function DepositBox({ total, code, notify }) {
  const d = depositOf(total);
  const b = DEPOSIT.bank;
  const copy = (text, label) => notify?.(copyText(text) ? "Đã chép " + label : "Anh/chị giữ ngón tay lên " + label + " để chép");
  if (d == null) return <div className="co-deposit"><div className="co-note">Nhân viên báo số tiền cọc và cách chuyển khoản qua Zalo khi xác nhận đơn.</div></div>;
  return (
    <div className="co-deposit">
      <div className="co-row"><span>Đặt cọc {DEPOSIT.percent}% giá trị đơn</span><b>{fmt(d)}</b></div>
      <div className="co-row"><span>Còn lại trả khi nhận hàng</span><span>{fmt(total - d)}</span></div>
      {b && code && <div className="co-bank">
        {b.qr && <img className="co-qr" src={b.qr} alt={"Mã QR chuyển khoản " + b.name} width="560" height="628" loading="lazy"/>}
        <div className="co-bank-row"><span>Ngân hàng</span><b>{b.name}</b></div>
        <div className="co-bank-row"><span>Chủ tài khoản</span><b>{b.holder}</b></div>
        <div className="co-bank-row"><span>Số tài khoản</span><b>{b.accountDisplay || b.account}</b>
          <button type="button" className="co-copy" onClick={() => copy(b.account, "số tài khoản")}>Chép</button></div>
        <div className="co-bank-row"><span>Số tiền cọc</span><b>{fmt(d)}</b>
          <button type="button" className="co-copy" onClick={() => copy(String(d), "số tiền cọc")}>Chép</button></div>
        {<div className="co-bank-row"><span>Nội dung</span><b>{code}</b>
          <button type="button" className="co-copy" onClick={() => copy(code, "nội dung chuyển khoản")}>Chép</button></div>}
        <div className="co-note">Quét mã bằng app ngân hàng, nhập số tiền cọc và ghi nội dung là mã đơn {code}.</div>
      </div>}
    </div>
  );
}
// Ảnh đã chuyển khoản: web không có máy chủ nên ảnh ở lại trên máy khách,
// khách gửi ảnh qua Zalo (nút Chia sẻ của điện thoại, hoặc tự gửi trong khung chat)
function ProofPicker({ file, setFile, notify, required }) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    if (!file) { setUrl(null); return; }
    const u = URL.createObjectURL(file); setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  const pick = e => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith("image/")) { notify?.("Anh/chị chọn file ảnh"); return; }
    setFile(f);
  };
  return (
    <div className="co-proof" id={required ? "co-proof" : undefined}>
      <div className="co-proof-title">Đính kèm ảnh đã chuyển khoản {required ? "*" : <small>(không bắt buộc)</small>}</div>
      {url ? (
        <div className="co-proof-has">
          <img src={url} alt="Ảnh đã chuyển khoản"/>
          <div>
            <b>Đã chọn ảnh</b>
            <label className="co-copy">Đổi ảnh<input type="file" accept="image/*" onChange={pick} hidden/></label>
            <button type="button" className="co-copy" onClick={() => setFile(null)}>Bỏ ảnh</button>
          </div>
        </div>
      ) : (
        <label className="co-proof-pick">📎 Gửi ảnh đã chuyển khoản
          <input type="file" accept="image/*" onChange={pick} hidden/></label>
      )}
    </div>
  );
}
const orderCode = () => {
  const d = new Date(), z = n => String(n).padStart(2, "0");
  return "TB" + String(d.getFullYear()).slice(2) + z(d.getMonth() + 1) + z(d.getDate()) + z(d.getHours()) + z(d.getMinutes());
};
// Ảnh đơn hàng: vẽ bằng canvas ngay trên máy khách (web không có máy chủ lưu đơn)
const loadImg = src => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
function wrapText(x, text, maxW) {
  const out = []; let line = "";
  for (const w of String(text).split(/\s+/)) {
    const t = line ? line + " " + w : w;
    if (line && x.measureText(t).width > maxW) { out.push(line); line = w; } else line = t;
  }
  if (line) out.push(line);
  return out.length ? out : [""];
}
async function makeOrderImage({ code, info, items, sub, pay }) {
  try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch { /* bỏ qua */ }
  const imgs = await Promise.all(items.map(i => loadImg(i.img)));
  const W = 1080, P = 56, F = "Montserrat, Arial, sans-serif";
  const c = document.createElement("canvas");
  c.width = W; c.height = Math.min(15000, 1800 + items.length * 260);
  const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, c.height);
  const font = (s, b) => { x.font = (b ? "700 " : "400 ") + s + "px " + F; };
  const text = (t, px, py, color, align) => { x.fillStyle = color; x.textAlign = align || "left"; x.fillText(t, px, py); };
  // Đầu ảnh
  x.fillStyle = "#0D5EAF"; x.fillRect(0, 0, W, 190);
  x.textBaseline = "alphabetic";
  font(48, true); text("THÁI BẢO LIGHTING", P, 88, "#fff");
  font(30); text("Đơn đặt hàng " + code, P, 144, "#dbeafe");
  const d = new Date(), z = n => String(n).padStart(2, "0");
  text(z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear() + " " + z(d.getHours()) + ":" + z(d.getMinutes()), W - P, 144, "#dbeafe", "right");
  let y = 250;
  // Người nhận
  font(30, true); text("NGƯỜI NHẬN", P, y, "#0D5EAF"); y += 52;
  const rows = [["Họ tên", info.name], ["SĐT", info.phone], ["Địa chỉ", info.address], ...(info.newAddr ? [["Địa chỉ mới", info.newAddr]] : []), ["Khu vực", info.area]];
  if (info.note) rows.push(["Ghi chú", info.note]);
  if (info.voucher) rows.push(["Mã ưu đãi", info.voucher + " (trừ " + VOUCHER_PERCENT + "% sau khi kiểm tra)"]);
  for (const [k, v] of rows) {
    font(30); text(k, P, y, "#666");
    font(30, k === "Họ tên" || k === "SĐT");
    const ls = wrapText(x, v, W - P * 2 - 190);
    ls.forEach((l, n) => text(l, P + 190, y + n * 42, "#1a1a2a"));
    y += ls.length * 42 + 10;
  }
  y += 16; x.fillStyle = "#e5e7eb"; x.fillRect(P, y, W - P * 2, 2); y += 56;
  // Sản phẩm
  font(30, true); text("SẢN PHẨM (" + items.reduce((s, i) => s + i.qty, 0) + ")", P, y, "#0D5EAF"); y += 34;
  items.forEach((it, n) => {
    const top = y, S = 160, tx = P + S + 28, tw = W - tx - P;
    x.fillStyle = "#f3f4f6"; x.fillRect(P, top, S, S);
    const im = imgs[n];
    if (im) { const r = Math.min(S / im.width, S / im.height), iw = im.width * r, ih = im.height * r; x.drawImage(im, P + (S - iw) / 2, top + (S - ih) / 2, iw, ih); }
    let ty = top + 40;
    if (it.code) { font(34, true); text(it.code, tx, ty, "#0D5EAF"); ty += 44; }
    font(28); wrapText(x, it.name, tw).slice(0, 2).forEach(l => { text(l, tx, ty, "#1a1a2a"); ty += 38; });
    font(28); text("SL " + it.qty + " × " + fmt(it.price), tx, ty + 4, "#666");
    font(30, true); text(fmt(it.price * it.qty), W - P, ty + 4, "#E53935", "right");
    y = Math.max(top + S, ty + 14) + 26;
    x.fillStyle = "#f0f0f0"; x.fillRect(P, y - 13, W - P * 2, 2);
  });
  y += 30;
  // Tổng tiền
  const dep = pay === "cod" ? null : depositOf(sub);
  const line = (k, v, big, color) => { font(big ? 36 : 30, big); text(k, P, y, big ? "#1a1a2a" : "#666"); font(big ? 40 : 30, true); text(v, W - P, y, color || "#1a1a2a", "right"); y += big ? 60 : 48; };
  line("Tạm tính", fmt(sub));
  line("Vận chuyển", shipText(info.area));
  line("Tổng cộng", fmt(sub), true, "#E53935");
  if (dep != null) {
    y += 6;
    x.fillStyle = "#ecfdf3"; x.fillRect(P - 16, y - 46, W - P * 2 + 32, 122);
    line("Đã chuyển cọc " + DEPOSIT.percent + "%", fmt(dep), false, "#15803d");
    line("Còn lại khi nhận hàng", fmt(sub - dep));
    font(26); text("Ảnh chuyển khoản cọc gửi kèm ảnh này.", P, y + 6, "#15803d"); y += 40;
  } else if (pay === "cod") {
    y += 6;
    x.fillStyle = "#eff6ff"; x.fillRect(P - 16, y - 46, W - P * 2 + 32, 74);
    line("Thanh toán khi nhận hàng (COD)", fmt(sub), false, "#0D5EAF");
  }
  y += 40;
  x.fillStyle = "#f6f7f9"; x.fillRect(0, y, W, 110);
  font(28, true); text("Zalo / Hotline " + HOTLINE_DISPLAY + "  ·  thaibaolighting.com", W / 2, y + 66, "#0D5EAF", "center");
  y += 110;
  const out = document.createElement("canvas");
  out.width = W; out.height = Math.min(y, c.height);
  out.getContext("2d").drawImage(c, 0, 0);
  return new Promise(r => out.toBlob(b => r(b ? new File([b], "don-hang-" + code + ".jpg", { type: "image/jpeg" }) : null), "image/jpeg", 0.9));
}

// Đọc ảnh thành chuỗi để gửi lên máy chủ; ảnh chuyển khoản được thu nhỏ cho nhẹ
const fileToDataUrl = file => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
async function shrinkImage(file, max = 1600) {
  try {
    const url = URL.createObjectURL(file);
    const im = await loadImg(url);
    URL.revokeObjectURL(url);
    if (!im) return fileToDataUrl(file);
    const r = Math.min(1, max / Math.max(im.width, im.height));
    const c = document.createElement("canvas");
    c.width = Math.round(im.width * r); c.height = Math.round(im.height * r);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
    x.drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.85);
  } catch { return fileToDataUrl(file); }
}

// Xem trước ảnh đơn hàng và ảnh chuyển khoản đã gửi
function SentPreview({ files }) {
  const [urls, setUrls] = useState([]);
  useEffect(() => {
    const u = files.map(f => URL.createObjectURL(f)); setUrls(u);
    return () => u.forEach(x => URL.revokeObjectURL(x));
  }, [files]);
  return <div className="co-sent-imgs">{urls.map((u, n) => <img key={u} src={u} alt={n ? "Ảnh chuyển khoản" : "Ảnh đơn hàng"}/>)}</div>;
}
function DownloadOrder({ file }) {
  const [url, setUrl] = useState(null);
  useEffect(() => { const u = URL.createObjectURL(file); setUrl(u); return () => URL.revokeObjectURL(u); }, [file]);
  return url ? <a className="co-btn co-sms" href={url} download={file.name}>🖼 Lưu ảnh đơn hàng để gửi Zalo</a> : null;
}

// Trang đặt hàng: giỏ hàng, thông tin nhận hàng, giao hàng, thanh toán khi nhận hàng
function CheckoutPage({ cart, setCart, notify }) {
  const navigate = useContext(NavContext);
  const [f, setF] = useState(() => { let v = ""; try { v = sessionStorage.getItem(COMBO_VOUCHER_KEY) || ""; } catch { /* bỏ qua */ } return { name: "", phone: "", prov: "", dist: "", ward: "", address: "", note: "", voucher: v }; });
  const [geo, setGeo] = useState(null);
  const [geoErr, setGeoErr] = useState(false);
  useEffect(() => { let off = false; loadGeo().then(g => { if (!off) setGeo(g); }).catch(() => { if (!off) setGeoErr(true); }); return () => { off = true; }; }, []);
  const provName = (geo?.p.find(x => x[0] === f.prov) || [])[1] || "";
  const dists = useMemo(() => geo && f.prov ? sortPlaces(geo.d[f.prov] || []) : [], [geo, f.prov]);
  const distName = (dists.find(x => x[0] === f.dist) || [])[1] || "";
  const wards = useMemo(() => geo && f.dist ? sortPlaces((geo.w[f.dist] || []).map((w, i) => [String(i), w[0], w[1]])) : [], [geo, f.dist]);
  const wardRow = wards.find(x => x[0] === f.ward);
  const wardName = wardRow ? wardRow[1] : "";
  const newPlace = wardRow && wardRow[2] != null && geo.n[wardRow[2]] ? geo.n[wardRow[2]] : null;
  const newAddr = newPlace ? newPlace[0] + ", " + (newPlace[1] === "Hồ Chí Minh" ? "TP. Hồ Chí Minh" : newPlace[1]) : "";
  // Khu vực giao hàng tự theo địa chỉ: quận của TP. HCM là nội thành, huyện là ngoại thành
  const area = !f.prov ? "" : f.prov !== "79" ? AREAS[2] : !distName ? "" : /^Huyện/.test(distName) ? AREAS[1] : AREAS[0];
  const fullAddr = [f.address.trim(), wardName, distName, provName === "Hồ Chí Minh" ? "TP. Hồ Chí Minh" : provName].filter(Boolean).join(", ");
  const pick = k => e => { const v = e.target.value; setF(o => ({ ...o, [k]: v, ...(k === "prov" ? { dist: "", ward: "" } : k === "dist" ? { ward: "" } : {}) })); };
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const [proof, setProof] = useState(null);
  // Cách thanh toán: cod = trả hết khi nhận hàng, deposit = chuyển cọc trước
  const [pay, setPay] = useState("cod");
  // Mã đơn có ngay khi mở trang, để khách chuyển cọc trước rồi ghi đúng nội dung
  const [code, setCode] = useState("");
  useEffect(() => { setCode(orderCode()); }, []);
  // Ảnh đơn hàng làm sẵn khi khách điền đủ, để lúc bấm Xác nhận mở chia sẻ sang Zalo được ngay
  const [orderFile, setOrderFile] = useState(null);
  const [sentFiles, setSentFiles] = useState(null);
  const [sending, setSending] = useState(false);
  useEffect(() => {
    // Khách quay lại từ Zalo mà chưa có giỏ mới thì vẫn thấy đơn chưa gửi
    try {
      const o = JSON.parse(sessionStorage.getItem("tb-order") || "null");
      const hasCart = JSON.parse(localStorage.getItem("tb-cart") || "[]").length > 0;
      if (o && !hasCart) setDone(o); else sessionStorage.removeItem("tb-order");
    } catch { /* bỏ qua */ }
  }, []);
  useEffect(() => {
    try { if (done) sessionStorage.setItem("tb-order", JSON.stringify(done)); } catch { /* bỏ qua */ }
  }, [done]);
  const set = k => e => setF(v => ({ ...v, [k]: e.target.value }));
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const qty = (id, d) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const cleanPhone = f.phone.replace(/[\s.]/g, "");
  const voucherCode = f.voucher.trim().toUpperCase().slice(0, 30);
  const ready = !!(f.name.trim() && PHONE_RE.test(cleanPhone) && wardName && !streetProblem(f.address));
  const isCod = pay === "cod";
  const needProof = !isCod && !!DEPOSIT.bank;
  const btnLabel = ready && needProof ? "Xác nhận đã chuyển khoản cọc" : "Đặt hàng";
  useEffect(() => {
    setOrderFile(null);
    if (!ready || !code || !cart.length) return;
    let off = false;
    const t = setTimeout(() => {
      makeOrderImage({ code, items: cart, sub, pay, info: { name: f.name.trim(), phone: cleanPhone, address: fullAddr, newAddr, area, note: f.note.trim(), voucher: voucherCode } })
        .then(fl => { if (!off) setOrderFile(fl); }).catch(() => {});
    }, 300);
    return () => { off = true; clearTimeout(t); };
  }, [ready, code, cart, pay, f.name, f.phone, fullAddr, newAddr, area, f.note, voucherCode]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = e => {
    e.preventDefault();
    const phone = f.phone.replace(/[\s.]/g, "");
    const er = {};
    if (!f.name.trim()) er.name = "Nhập họ tên người nhận";
    if (!PHONE_RE.test(phone)) er.phone = "Số điện thoại gồm 10 số, bắt đầu bằng 0";
    if (!f.prov) er.prov = geoErr ? "Chưa tải được danh sách, anh/chị tải lại trang" : "Chọn tỉnh/thành";
    else if (!f.dist) er.dist = "Chọn quận/huyện";
    else if (!wardName) er.ward = "Chọn phường/xã";
    if (streetProblem(f.address)) er.address = streetProblem(f.address);
    setErr(er);
    const bad = ["name", "phone", "prov", "dist", "ward", "address"].find(k => er[k]);
    if (bad) {
      // Trên điện thoại ô lỗi nằm phía trên, khách không thấy: cuộn tới ô đó và báo rõ
      const el = document.getElementById("co-" + bad);
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => el.focus({ preventScroll: true }), 350); }
      notify("Anh/chị điền đủ thông tin có dấu * rồi bấm Đặt hàng");
      return;
    }
    if (needProof && !proof) {
      const el = document.getElementById("co-proof");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      notify("Anh/chị chuyển khoản cọc theo mã QR, đính kèm ảnh đã chuyển khoản rồi bấm Xác nhận");
      return;
    }
    const oc = code || orderCode();
    const lines = cart.map((i, n) => (n + 1) + ". " + i.name + (i.variants ? " (" + sizeLabel(i) + ")" : "") + " x" + i.qty + " = " + fmt(i.price * i.qty));
    const text = ["ĐƠN HÀNG " + oc, "Người nhận: " + f.name.trim(), "SĐT: " + phone,
      "Địa chỉ: " + fullAddr, ...(newAddr ? ["Địa chỉ mới (sau sáp nhập): " + newAddr] : []), "Khu vực: " + area, "Sản phẩm:", ...lines,
      "Tạm tính: " + fmt(sub), "Vận chuyển: " + shipText(area),
      ...(isCod
        ? ["Thanh toán: SHIP COD, khách trả toàn bộ " + fmt(sub) + " khi nhận hàng (không cọc)"]
        : ["Thanh toán: ĐẶT CỌC", "Đặt cọc: " + depositText(sub, oc), ...(depositOf(sub) != null ? ["Còn lại khi nhận hàng: " + fmt(sub - depositOf(sub))] : []), "Thanh toán phần còn lại: tiền mặt khi nhận hàng (COD)"]),
      ...(voucherCode ? ["Mã ưu đãi: " + voucherCode + " (kiểm tra mã, trừ " + VOUCHER_PERCENT + "% vào " + (isCod ? "tổng đơn" : "phần còn lại") + ")"] : []), ...(proof && !isCod ? ["Ảnh đã chuyển khoản: có gửi kèm"] : []), ...(f.note.trim() ? ["Ghi chú: " + f.note.trim()] : [])].join("\n");
    const order = { code: oc, text, phone, total: sub, pay };
    const finish = (o, files) => { setSentFiles(files || null); setDone(o); setCart([]); try { sessionStorage.removeItem(COMBO_VOUCHER_KEY); } catch { /* bỏ qua */ } window.scrollTo(0, 0); };
    if (sending) return;
    // Gửi đơn, ảnh đơn hàng và ảnh chuyển khoản thẳng về Telegram của cửa hàng.
    // Chưa cài Telegram hoặc gửi lỗi thì chuyển sang màn hình gửi đơn qua Zalo như trước.
    setSending(true);
    (async () => {
      let file = orderFile;
      try {
        if (!file) file = await makeOrderImage({ code: oc, items: cart, sub, pay, info: { name: f.name.trim(), phone, address: fullAddr, newAddr, area, note: f.note.trim(), voucher: voucherCode } });
      } catch { file = null; }
      let sent = false;
      if (proof || isCod) {
        try {
          const [orderImg, proofImg] = await Promise.all([file ? fileToDataUrl(file) : null, proof && !isCod ? shrinkImage(proof) : null]);
          const r = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: oc, text, orderImg, proofImg, pay }) });
          const data = await r.json().catch(() => ({}));
          sent = !!data.ok;
        } catch { sent = false; }
      }
      setSending(false);
      finish(sent ? { ...order, sent: true } : order, file ? [file, isCod ? null : proof].filter(Boolean) : null);
    })();
  };

  // Chép đơn ngay trong lúc khách bấm, rồi để chính đường link mở Zalo (không chờ gì trước khi mở)
  const sendZalo = () => {
    const ok = copyText(done.text);
    setDone(d => ({ ...d, opened: true, copied: ok }));
    notify(ok ? "Đã chép đơn. Dán vào ô chat Zalo rồi bấm Gửi" : "Chưa chép được, anh/chị chép nội dung đơn bên dưới");
  };
  const canShare = !!(proof && navigator.canShare && navigator.canShare({ files: [proof] }));
  const leave = () => { setDone(null); setSentFiles(null); setProof(null); try { sessionStorage.removeItem("tb-order"); } catch { /* bỏ qua */ } navigate("/"); };
  const shareProof = () => {
    navigator.share({ files: [proof], text: "Ảnh chuyển khoản cọc đơn " + done.code })
      .catch(() => {});
  };
  const copyOnly = () => {
    const ok = copyText(done.text);
    if (ok) setDone(d => ({ ...d, copied: true }));
    notify(ok ? "Đã chép nội dung đơn hàng" : "Anh/chị giữ ngón tay lên nội dung đơn để chép");
  };

  if (done && done.sent) return (
    <div className="co-page">
      <div className="co-box co-done co-sent">
        <div className="co-done-icon">✓</div>
        <h1>Đã gửi đơn {done.code}</h1>
        <p>{done.pay === "cod" ? "Cửa hàng đã nhận đơn hàng của anh/chị. Anh/chị trả tiền khi nhận hàng." : "Cửa hàng đã nhận đơn hàng và ảnh chuyển khoản cọc của anh/chị."} Nhân viên sẽ gọi số {done.phone} để xác nhận đơn và thời gian giao.</p>
        {sentFiles && <SentPreview files={sentFiles}/>}
        <a className="co-btn co-call" href={"tel:" + HOTLINE}>📞 Cần gấp? Gọi {HOTLINE_DISPLAY}</a>
        <button className="co-link" onClick={leave}>Tiếp tục xem sản phẩm →</button>
      </div>
    </div>
  );

  if (done) return (
    <div className="co-page">
      <div className="co-box co-done">
        <div className="co-warn-icon">!</div>
        <h1>Đơn {done.code} chưa được gửi</h1>
        <p className="co-warn">Anh/chị bấm nút Zalo bên dưới, dán đơn vào ô chat với Thái Bảo Lighting rồi bấm <b>Gửi</b>. Cửa hàng chỉ nhận được đơn sau khi anh/chị gửi.</p>
        <ol className="co-steps">
          <li>Bấm <b>Chép đơn và mở Zalo</b>, máy tự chép đơn và mở khung chat với cửa hàng</li>
          <li>Trong Zalo, giữ ngón tay ở ô chat, chọn <b>Dán</b></li>
          {done.pay === "cod" ? <li>Bấm <b>Gửi</b>. Anh/chị trả tiền khi nhận hàng</li> : <>
          <li>Bấm <b>Gửi</b>, rồi chuyển khoản cọc theo thông tin bên dưới</li>
          <li>Gửi ảnh đã chuyển khoản vào khung chat Zalo</li></>}
          <li>Nhân viên gọi xác nhận đơn và thời gian giao</li>
        </ol>
        {done.copied && <div className="co-copied">✓ Đã chép đơn. Trong Zalo, giữ ngón tay ở ô chat, chọn Dán rồi bấm Gửi.</div>}
        <a className="co-btn co-zalo co-big" href={ZALO_URL} onClick={sendZalo}>💬 {done.opened ? "Mở lại Zalo để gửi đơn" : "Chép đơn và mở Zalo"}</a>
        <button className="co-btn co-sms" onClick={copyOnly}>📋 Chép nội dung đơn</button>
        <a className="co-btn co-call" href={"tel:" + HOTLINE}>📞 Không gửi được? Gọi {HOTLINE_DISPLAY}</a>
        {done.pay !== "cod" && <>
        <div className="co-label">Đặt cọc để giữ đơn</div>
        <DepositBox total={done.total} code={done.code} notify={notify}/>
        <ProofPicker file={proof} setFile={setProof} notify={notify}/>
        </>}
        {done.pay !== "cod" && proof && (canShare
          ? <><button className="co-btn co-zalo" onClick={shareProof}>📎 Gửi ảnh chuyển khoản qua Zalo</button>
              <div className="co-note">Bấm nút trên, chọn Zalo rồi chọn Thái Bảo Lighting để gửi ảnh.</div></>
          : <div className="co-note">Trong khung chat Zalo với cửa hàng, bấm biểu tượng ảnh và gửi ảnh chuyển khoản này.</div>)}
        {sentFiles && sentFiles[0] && <DownloadOrder file={sentFiles[0]}/>}
        <div className="co-label">Nội dung đơn hàng</div>
        <pre className="co-text">{done.text}</pre>
        <button className="co-link" onClick={leave}>Đã gửi xong, tiếp tục xem sản phẩm →</button>
      </div>
    </div>
  );

  if (!cart.length) return (
    <div className="co-page">
      <div className="co-box co-empty">
        <div style={{ fontSize: 46 }}>🛒</div>
        <h1>Giỏ hàng đang trống</h1>
        <p>Anh/chị chọn sản phẩm rồi bấm "Mua ngay" hoặc "Thêm vào giỏ" để đặt hàng.</p>
        <Link to="/den-trang-tri" className="co-btn co-main">Xem đèn trang trí</Link>
      </div>
    </div>
  );

  return (
    <form className="co-page co-grid" onSubmit={submit} noValidate>
      <div className="co-col">
        <h1 className="co-title">Đặt hàng</h1>
        <div className="co-box">
          <h2>Sản phẩm ({cart.reduce((s, i) => s + i.qty, 0)})</h2>
          {cart.map(i => (
            <div className="co-item" key={i.id}>
              <img src={i.img} alt={i.name} width="64" height="64"/>
              <div className="co-item-info">
                <Link to={productPath(i)} className="co-item-name">{i.name}</Link>
                <div className="co-item-price">{fmt(i.price)}</div>
                <div className="co-qty">
                  <button type="button" className="qbtn" onClick={() => qty(i.id, -1)} aria-label="Bớt 1">−</button>
                  <span className="qnum">{i.qty}</span>
                  <button type="button" className="qbtn" onClick={() => qty(i.id, 1)} aria-label="Thêm 1">+</button>
                  <button type="button" className="rem-btn" onClick={() => setCart(c => c.filter(x => x.id !== i.id))} aria-label={"Bỏ " + i.name}>🗑</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="co-box">
          <h2>Thông tin nhận hàng</h2>
          <label className="co-field"><span>Họ và tên *</span>
            <input id="co-name" value={f.name} onChange={set("name")} autoComplete="name"/>{err.name && <em>{err.name}</em>}</label>
          <label className="co-field"><span>Số điện thoại *</span>
            <input id="co-phone" value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" placeholder="VD: 0912345678"/>{err.phone && <em>{err.phone}</em>}</label>
          <label className="co-field"><span>Tỉnh / thành *</span>
            <select id="co-prov" value={f.prov} onChange={pick("prov")} disabled={!geo}>
              <option value="">{geo ? "Chọn tỉnh/thành" : geoErr ? "Chưa tải được, tải lại trang" : "Đang tải..."}</option>
              {geo?.p.map(x => <option key={x[0]} value={x[0]}>{x[1]}</option>)}
            </select>{err.prov && <em>{err.prov}</em>}</label>
          <label className="co-field"><span>Quận / huyện *</span>
            <select id="co-dist" value={f.dist} onChange={pick("dist")} disabled={!f.prov}>
              <option value="">Chọn quận/huyện</option>
              {dists.map(x => <option key={x[0]} value={x[0]}>{x[1]}</option>)}
            </select>{err.dist && <em>{err.dist}</em>}</label>
          <label className="co-field"><span>Phường / xã *</span>
            <select id="co-ward" value={f.ward} onChange={pick("ward")} disabled={!f.dist}>
              <option value="">Chọn phường/xã</option>
              {wards.map(x => <option key={x[0]} value={x[0]}>{x[1]}</option>)}
            </select>{err.ward && <em>{err.ward}</em>}{newAddr && <small className="co-hint">Địa chỉ mới: {newAddr}</small>}</label>
          <label className="co-field"><span>Số nhà, tên đường *</span>
            <input id="co-address" value={f.address} onChange={set("address")} autoComplete="address-line1" placeholder="VD: 123 Nguyễn Trãi"/>{err.address && <em>{err.address}</em>}</label>
          <label className="co-field"><span>Ghi chú</span>
            <textarea value={f.note} onChange={set("note")} placeholder="Thời gian nhận hàng, cần lắp đặt, xuất hóa đơn..."/></label>
          <label className="co-field"><span>Mã ưu đãi</span>
            <input value={f.voucher} onChange={set("voucher")} autoComplete="off" placeholder="Nếu có, VD mã nhận khi gửi ảnh lắp đặt"/>
            {voucherCode && <small className="co-hint">Nhân viên kiểm tra mã và trừ {VOUCHER_PERCENT}% vào phần còn lại khi gọi xác nhận đơn.</small>}</label>
        </div>
        <div className="co-box">
          <h2>Thanh toán</h2>
          <label className={"co-radio" + (isCod ? "" : " co-off")}><input type="radio" name="pay" checked={isCod} onChange={() => setPay("cod")}/> <span><b>Ship COD, trả tiền khi nhận hàng</b><small>Không cần chuyển khoản trước. Nhân viên gọi xác nhận đơn trước khi giao.</small></span></label>
          <label className={"co-radio" + (isCod ? " co-off" : "")}><input type="radio" name="pay" checked={!isCod} onChange={() => setPay("deposit")}/> <span><b>Đặt cọc {DEPOSIT.percent}%, phần còn lại trả khi nhận hàng</b><small>Chuyển khoản cọc để giữ hàng, phù hợp đơn lớn hoặc hàng đặt riêng.</small></span></label>
          {!isCod && <>
          <DepositBox total={sub} code={code} notify={notify}/>
          <ProofPicker file={proof} setFile={setProof} notify={notify} required={needProof}/>
          </>}
        </div>
      </div>
      <div className="co-col co-side">
        <div className="co-box co-sum">
          <h2>Tóm tắt đơn hàng</h2>
          <div className="co-row"><span>Tạm tính</span><span>{fmt(sub)}</span></div>
          <div className="co-row"><span>Vận chuyển</span><span>{shipText(area)}</span></div>
          <div className="co-row co-total"><span>Tổng cộng</span><b>{fmt(sub)}</b></div>
          {isCod
            ? <div className="co-row"><span>Thanh toán</span><span>Khi nhận hàng</span></div>
            : <div className="co-row"><span>Đặt cọc</span><span>{depositOf(sub) == null ? "Báo qua Zalo" : fmt(depositOf(sub))}</span></div>}
          {area && area !== AREAS[0] && <div className="co-note">Phí giao ngoài nội thành TP. Hồ Chí Minh được báo qua Zalo và cộng thêm khi xác nhận đơn.</div>}
          <button type="submit" className={"co-btn co-main" + (ready ? " co-ready" : "")} disabled={sending}>{sending ? "Đang gửi đơn..." : btnLabel}</button>
          {ready && <div className="co-note">{needProof ? "Bấm nút trên là đơn hàng và ảnh chuyển khoản được gửi thẳng tới cửa hàng." : "Bấm nút trên là đơn hàng được gửi thẳng tới cửa hàng."}</div>}
          <div className="co-note">Cần tư vấn trước? <a href={ZALO_URL} {...ext}>Chat Zalo</a> hoặc gọi <a href={"tel:" + HOTLINE}>{HOTLINE_DISPLAY}</a>.</div>
        </div>
      </div>
      <div className={"co-bar" + (ready ? " co-bar-ready" : "")}><div><small>Tổng cộng</small><b>{fmt(sub)}</b></div><button type="submit" className="co-btn co-main" disabled={sending}>{sending ? "Đang gửi đơn..." : btnLabel}</button></div>
    </form>
  );
}

// Cập nhật tiêu đề tab và mô tả khi khách chuyển trang
function applyHead(route) {
  const meta = getMeta(route);
  const url = SITE_URL + route.path;
  document.title = meta.title;
  const set = (selector, attr, value) => {
    const el = document.head.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  set('meta[name="description"]', "content", meta.desc);
  set('link[rel="canonical"]', "href", url);
  set('meta[property="og:title"]', "content", meta.title);
  set('meta[property="og:description"]', "content", meta.desc);
  set('meta[property="og:url"]', "content", url);
}

const scrollByPath = new Map();
const COPY_YEAR = 2026;

// Ô "Gửi tin nhắn" ở trang Liên hệ: gửi tin về Telegram của cửa hàng qua /api/contact
function ContactForm() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [err, setErr] = useState("");
  const submit = async e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(["name","phone","email","message","website"].map(k => [k, String(f.get(k) || "").trim()]));
    const phone = data.phone.replace(/[\s.-]/g, "");
    if (data.name.length < 2) return setErr("Anh/chị nhập họ tên.");
    if (!/^(0|\+84)\d{9}$/.test(phone)) return setErr("Số điện thoại chưa đúng, cần 10 số, ví dụ 0935 351 095.");
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return setErr("Email chưa đúng.");
    setErr(""); setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, phone }) });
      const j = await r.json().catch(() => ({}));
      if (j.ok) { setState("sent"); return; }
      setState("error");
    } catch { setState("error"); }
  };
  if (state === "sent") return <div className="contact-sent"><b>Đã gửi tin nhắn.</b> Thái Bảo Lighting sẽ gọi lại cho anh/chị trong giờ làm việc 8:00 – 20:00.</div>;
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <input name="name" placeholder="Họ và tên" autoComplete="name" required/>
      <input name="phone" placeholder="Số điện thoại" type="tel" inputMode="tel" autoComplete="tel" required/>
      <input name="email" placeholder="Email (không bắt buộc)" type="email" autoComplete="email"/>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-hp"/>
      <textarea name="message" placeholder="Nội dung tin nhắn..." maxLength={1500}/>
      {err&&<div className="contact-err">{err}</div>}
      {state==="error"&&<div className="contact-err">Chưa gửi được tin nhắn. Anh/chị nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a> hoặc gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> giúp cửa hàng.</div>}
      <button type="submit" className="contact-submit" disabled={state==="sending"}>{state==="sending"?"ĐANG GỬI...":"GỬI TIN NHẮN"}</button>
    </form>
  );
}

// Trang "Báo giá công trình": nhà thầu, kiến trúc sư gửi danh sách cần báo giá, tin về Telegram qua /api/contact
const ROLES = ["Chủ nhà", "Nhà thầu", "Kiến trúc sư, thiết kế", "Chủ đầu tư", "Đại lý"];
const PROJECT_TYPES = ["Nhà phố", "Biệt thự", "Căn hộ", "Khách sạn, nhà hàng, quán", "Văn phòng, showroom", "Khác"];
function QuoteForm() {
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");
  const submit = async e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = k => String(f.get(k) || "").trim();
    const phone = g("phone").replace(/[\s.-]/g, "");
    if (g("name").length < 2) return setErr("Anh/chị nhập họ tên.");
    if (!/^(0|\+84)\d{9}$/.test(phone)) return setErr("Số điện thoại chưa đúng, cần 10 số, ví dụ 0935 351 095.");
    if (!g("list")) return setErr("Anh/chị ghi danh sách mã đèn, số lượng hoặc mô tả nhu cầu.");
    const message = [
      "Khách là: " + (g("role") || "chưa chọn"),
      "Công trình: " + (g("type") || "chưa chọn") + (g("place") ? ", " + g("place") : ""),
      ...(g("when") ? ["Cần hàng: " + g("when")] : []),
      "Danh sách, nhu cầu:", g("list"),
    ].join("\n").slice(0, 1500);
    setErr(""); setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "quote", name: g("name"), phone, email: g("email"), message, website: g("website") }) });
      const j = await r.json().catch(() => ({}));
      setState(j.ok ? "sent" : "error");
    } catch { setState("error"); }
  };
  if (state === "sent") return <div className="contact-sent"><b>Đã gửi yêu cầu báo giá.</b> Thái Bảo Lighting sẽ gọi lại cho anh/chị trong giờ làm việc 8:00 – 20:00.</div>;
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <input name="name" placeholder="Họ và tên *" autoComplete="name"/>
      <input name="phone" placeholder="Số điện thoại *" type="tel" inputMode="tel" autoComplete="tel"/>
      <input name="email" placeholder="Email (không bắt buộc)" type="email" autoComplete="email"/>
      <select name="role" defaultValue=""><option value="">Anh/chị là...</option>{ROLES.map(r => <option key={r}>{r}</option>)}</select>
      <select name="type" defaultValue=""><option value="">Loại công trình...</option>{PROJECT_TYPES.map(r => <option key={r}>{r}</option>)}</select>
      <input name="place" placeholder="Khu vực công trình, VD: Thủ Đức, TP. HCM"/>
      <input name="when" placeholder="Khi nào cần hàng (không bắt buộc)"/>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-hp"/>
      <textarea name="list" maxLength={1200} placeholder={"Danh sách cần báo giá *\nVD: OTPL088T800 x 2, đèn thả bàn ăn dài 1m2 x 1, đèn tường hành lang x 10..."}/>
      {err && <div className="contact-err">{err}</div>}
      {state === "error" && <div className="contact-err">Chưa gửi được. Anh/chị gửi danh sách qua <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a> hoặc gọi <a href={"tel:" + HOTLINE}>{HOTLINE_DISPLAY}</a>.</div>}
      <button type="submit" className="contact-submit" disabled={state === "sending"}>{state === "sending" ? "ĐANG GỬI..." : "GỬI YÊU CẦU BÁO GIÁ"}</button>
    </form>
  );
}

// Trang "Hợp tác kiến trúc sư, nhà thầu": đăng ký làm đối tác giới thiệu công trình, tin về Telegram qua /api/contact
const PARTNER_ROLES = ["Kiến trúc sư", "Thiết kế nội thất", "Nhà thầu xây dựng, hoàn thiện", "Thợ điện, đội thi công", "Đại lý, cửa hàng", "Khác"];
function PartnerForm() {
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");
  const submit = async e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = k => String(f.get(k) || "").trim();
    const phone = g("phone").replace(/[\s.-]/g, "");
    if (g("name").length < 2) return setErr("Anh/chị nhập họ tên.");
    if (!/^(0|\+84)\d{9}$/.test(phone)) return setErr("Số điện thoại chưa đúng, cần 10 số, ví dụ 0935 351 095.");
    if (!g("role")) return setErr("Anh/chị chọn lĩnh vực làm việc.");
    const message = [
      "Lĩnh vực: " + g("role"),
      ...(g("company") ? ["Công ty, văn phòng: " + g("company")] : []),
      ...(g("area") ? ["Khu vực hoạt động: " + g("area")] : []),
      ...(g("count") ? ["Số công trình mỗi năm: " + g("count")] : []),
      ...(g("note") ? ["Ghi chú:", g("note")] : []),
    ].join("\n").slice(0, 1500);
    setErr(""); setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "partner", name: g("name"), phone, email: g("email"), message, website: g("website") }) });
      const j = await r.json().catch(() => ({}));
      setState(j.ok ? "sent" : "error");
    } catch { setState("error"); }
  };
  if (state === "sent") return <div className="contact-sent"><b>Đã nhận đăng ký hợp tác.</b> Thái Bảo Lighting sẽ liên hệ anh/chị trong giờ làm việc 8:00 – 20:00 để gửi chính sách hợp tác và catalogue.</div>;
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <input name="name" placeholder="Họ và tên *" autoComplete="name"/>
      <input name="phone" placeholder="Số điện thoại, Zalo *" type="tel" inputMode="tel" autoComplete="tel"/>
      <input name="email" placeholder="Email (không bắt buộc)" type="email" autoComplete="email"/>
      <select name="role" defaultValue=""><option value="">Lĩnh vực của anh/chị... *</option>{PARTNER_ROLES.map(r => <option key={r}>{r}</option>)}</select>
      <input name="company" placeholder="Tên công ty, văn phòng (không bắt buộc)" autoComplete="organization"/>
      <input name="area" placeholder="Khu vực hoạt động, VD: TP. HCM, Bình Dương"/>
      <input name="count" placeholder="Khoảng bao nhiêu công trình mỗi năm (không bắt buộc)"/>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-hp"/>
      <textarea name="note" maxLength={800} placeholder="Công trình đang làm hoặc cần hỗ trợ gì (không bắt buộc)"/>
      {err && <div className="contact-err">{err}</div>}
      {state === "error" && <div className="contact-err">Chưa gửi được. Anh/chị nhắn qua <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a> hoặc gọi <a href={"tel:" + HOTLINE}>{HOTLINE_DISPLAY}</a>.</div>}
      <button type="submit" className="contact-submit" disabled={state === "sending"}>{state === "sending" ? "ĐANG GỬI..." : "ĐĂNG KÝ HỢP TÁC"}</button>
    </form>
  );
}

const catLabel = k => NAV_ITEMS.find(n => n.key === k)?.label || "Sản phẩm";
const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function App({ initialPath = "/" }) {
  const [path, setPath] = useState(initialPath);
  const route = resolveRoute(path);
  const page = route.page;
  const cat = route.cat;
  const product = route.product;
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [dqty, setDqty] = useState(1);
  const [toast, setToast] = useState(null);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [pdfViewer, setPdfViewer] = useState(null);
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const timer = useRef(null);
  const cartLoaded = useRef(false);
  const season = useSeason();
  const festive = season?.kind === "xmas", tet = season?.kind === "tet" ? season : null;
  const [petalsOn, togglePetals] = usePetals();
  const banners = tet ? [tetBanner(tet), ...BANNERS] : festive ? [FESTIVE_BANNER, ...BANNERS] : BANNERS;

  // Giữ giỏ hàng khi khách tải lại trang
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tb-cart") || "[]");
      const list = saved.map(s => { const p = PRODUCTS.find(x => x.id === s.id); return p && s.qty > 0 ? { ...p, qty: s.qty } : null; }).filter(Boolean);
      if (list.length) setCart(list);
    } catch { /* bỏ qua */ }
    cartLoaded.current = true;
  }, []);
  useEffect(() => {
    if (!cartLoaded.current) return;
    try { localStorage.setItem("tb-cart", JSON.stringify(cart.map(i => ({ id: i.id, qty: i.qty })))); } catch { /* bỏ qua */ }
  }, [cart]);
  const firstRender = useRef(true);

  useEffect(() => {
    const t = setInterval(() => setBannerIdx(i => (i+1) % banners.length), 4500);
    return () => clearInterval(t);
  }, [banners.length]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const onPop = () => {
      const to = window.location.pathname;
      setPath(to); setSearching(false);
      const y = scrollByPath.get(to) || 0;
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, y)));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const el = document.querySelector(".nav-item.active");
    const bar = el?.parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2;
  }, [path, searching]);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    applyHead(resolveRoute(path));
  }, [path]);

  const navigate = (to, keep) => {
    setSearching(false);
    if (keep) {
      // Đổi kích thước trong trang sản phẩm: giữ nguyên chỗ đang xem và số lượng
      if (to !== path) { window.history.replaceState(null, "", to); setPath(to); }
      return;
    }
    setDqty(1);
    if (to !== path) {
      scrollByPath.set(path, window.scrollY);
      window.history.pushState(null, "", to);
      setPath(to);
    }
    window.scrollTo(0, 0);
  };

  const showToast = msg => { setToast(msg); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(null), 2800); };
  const buyNow = (p, qty=1) => {
    setCart(prev => prev.some(i=>i.id===p.id) ? prev : [...prev,{...p,qty}]);
    navigate(PAGE_PATHS.checkout);
  };
  const addCart = (p, qty=1) => {
    setCart(prev => { const ex=prev.find(i=>i.id===p.id); if(ex) return prev.map(i=>i.id===p.id?{...i,qty:i.qty+qty}:i); return [...prev,{...p,qty}]; });
    showToast("Đã thêm vào giỏ hàng");
  };
  const items = cart.reduce((s,i)=>s+i.qty,0);
  const sub = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const gotoShop = k => navigate(pathFor(k));
  const shopItems = page==="shop" ? LISTING.filter(p=>p.category===cat) : [];
  const searchItems = decorFirst(search ? toListing(PRODUCTS.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()))) : LISTING);
  // Sản phẩm cùng loại: cùng tên loại trước (đèn chùm thì đèn chùm), rồi cùng nhóm, giá gần nhau trước
  const related = useMemo(() => {
    if (!product) return [];
    const lead = product.lead || product;
    const base = n => n.split(" – ")[0];
    const fam = n => base(n).split(" ").slice(0, 2).join(" ");
    const pool = LISTING.filter(p => p.category === product.category && p.id !== lead.id && p.id !== product.id && p.code !== lead.code);
    const near = a => [...a].sort((x, y) => Math.abs(x.price - product.price) - Math.abs(y.price - product.price));
    const same = pool.filter(p => base(p.name) === base(product.name));
    const kin = pool.filter(p => base(p.name) !== base(product.name) && fam(p.name) === fam(product.name));
    const rest = pool.filter(p => fam(p.name) !== fam(product.name));
    return [...near(same), ...near(kin), ...near(rest)].slice(0, 8);
  }, [product]);
  const view = searching ? "search" : page;

  return (
    <NavContext.Provider value={navigate}>
      <style>{css + comboCss}</style>
      <PromoBar festive={festive} tet={tet}/>
      {festive&&<><XmasDefs/><Garland strip/><Snow/><XmasGreeting/></>}
      {tet&&<><TetStrip petalsOn={petalsOn} onTogglePetals={togglePetals}/>{petalsOn&&<Petals/>}<XmasGreeting tet={tet}/></>}
      <header className="header">
        <Link to="/" className="logo">
          <img className="logo-pic" src="/logo/logo-ngang.png" width="233" height="56" alt="Thái Bảo Lighting – Chuyên cung cấp đèn trang trí"/>
        </Link>
        <div className="search-wrap">
          <input placeholder="Tìm kiếm đèn trang trí, quạt trần..." value={search} aria-label="Tìm kiếm sản phẩm"
            onChange={e=>{setSearch(e.target.value);setSearching(!!e.target.value);}}
            onKeyDown={e=>e.key==="Enter"&&search&&setSearching(true)}/>
          <button className="search-btn" aria-label="Tìm kiếm" onClick={()=>search&&setSearching(true)}>🔍</button>
        </div>
        <a href={"tel:"+HOTLINE} className="hotline-btn" aria-label={"Gọi hotline "+HOTLINE_DISPLAY}>📞<span className="hb-text"> HOTLINE: {HOTLINE_DISPLAY}</span></a>
        <button className="cart-btn" aria-label="Giỏ hàng" onClick={()=>setCartOpen(true)}>
          🛒<span className="hb-text"> Giỏ hàng</span>{items>0&&<span className="cart-badge">{items}</span>}
        </button>
      </header>
      <nav className="navbar">
        <div className="nav-inner">
          {NAV_ITEMS.map(n=>(
            <Link key={n.key} to={pathFor(n.key)}
              className={"nav-item"+(!searching&&(page===n.key||(page==="post"&&n.key==="blog")||((page==="shop"||page==="product")&&cat===n.key))?" active":"")}>
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

      {view==="home"&&<>
        <h1 className="sr-only">Thái Bảo Lighting (Thai Bao Lighting) – đèn trang trí, đèn chùm, quạt trần đèn</h1>
        <div className={"banner-wrap"+(festive?" banner-xmas":tet?" banner-tet":"")}>
          {banners.map((b,i)=>(
            <div key={i} className={"banner-slide"+(i===bannerIdx%banners.length?" active":"")+(b.tet?" xmas-slide tet-slide":b.festive?" xmas-slide":"")}>
              {b.img?<div className="banner-bg" style={{backgroundImage:`url(${b.img})`}}/>:<div className={"banner-bg "+(b.tet?"tet-bg":"xmas-bg")}/>}
              {b.festive&&<Sparkles/>}
              <div className="banner-content">
                <div className="banner-badge">{b.badge}</div>
                <div className="banner-tag">{b.tag}</div>
                <div className="banner-title">{b.title}</div>
                <p className="banner-sub">{b.sub}</p>
                <div className="banner-btns">
                  <button className="bbtn-p" onClick={()=>navigate("/catalogue")}>XEM CATALOGUE</button>
                  <button className="bbtn-s" onClick={()=>gotoShop("den-trang-tri")}>MUA NGAY</button>
                </div>
              </div>
            </div>
          ))}
          {festive&&<><Garland/><Baubles/></>}
          {tet&&<TetLanterns/>}
          <div className="banner-dots">{banners.map((_,i)=><button key={i} aria-label={"Ảnh "+(i+1)} className={"bdot"+(i===bannerIdx%banners.length?" on":"")} onClick={()=>setBannerIdx(i)}/>)}</div>
        </div>
        <div className="benefits">
          <div className="benefit-item"><span style={{fontSize:36}}>🚚</span><div className="benefit-text"><strong>GIAO HÀNG TOÀN QUỐC</strong><span>Miễn phí nội thành TP. Hồ Chí Minh</span></div></div>
          <div className="benefit-item"><span style={{fontSize:36}}>🎁</span><div className="benefit-text"><strong>CHIẾT KHẤU CAO CHO ĐẠI LÝ</strong><span>Liên hệ để được báo giá tốt nhất</span></div></div>
          <div className="benefit-item"><span style={{fontSize:36}}>🎧</span><div className="benefit-text"><strong>HỖ TRỢ KHÁCH HÀNG NHIỆT TÌNH</strong><span>Tư vấn 8:00 – 20:00 mỗi ngày</span></div></div>
        </div>
        <SpacePicker/>
        <TryOnBlock/>
        <HomeTabs onAdd={addCart}/>
        <VoucherBlock/>
        <TrustSection/>
        <VideoBlock onAdd={addCart}/>
        <HomeShelves onAdd={addCart}/>
        <BlogTeaser/>
        <div className="section">
          <div className="section-header"><h2 className="section-title">📖 CATALOGUE ĐÈN TRANG TRÍ</h2><Link to="/catalogue" className="see-all">Xem tất cả</Link></div>
          <div className="cat-grid">
            {CATALOGUES_TRANG_TRI.map((c,i)=>(
              <div className="cat-card" key={i} onClick={()=>c.pdf&&c.pdf!=="#"?setPdfViewer(c):gotoShop("den-trang-tri")}>
                <div className="cat-card-img"><img src={c.img} alt={c.name} loading="lazy"/></div>
                <div className="cat-card-body"><div className="cat-card-name">{c.name}</div><button className="cat-card-btn">XEM CATALOGUE</button></div>
              </div>
            ))}
          </div>
        </div>
      </>}

      {view==="search"&&<div className="section">
        <div className="section-header"><h2 className="section-title">Kết quả: "{search}"</h2></div>
        {searchItems.length===0?<div style={{textAlign:"center",padding:"50px",color:"var(--muted)"}}>Không tìm thấy sản phẩm phù hợp</div>:
        <div className="shelf-grid">{searchItems.map(p=><ProductCard key={p.id} p={p} onAdd={addCart}/>)}</div>}
      </div>}

      {view==="shop"&&<ShopPage cat={cat} items={shopItems} onAdd={addCart}/>}
      {view==="space"&&<SpacePage space={route.space} onAdd={addCart}/>}
      {view==="blog"&&<BlogPage/>}
      {view==="post"&&<PostPage post={route.post}/>}
      {view==="voucher"&&<VoucherPage/>}
      {view==="tryon"&&<TryOnPage/>}
      {view==="combo"&&<ComboPage onAddCombo={c=>{comboToCart(c,setCart);navigate(PAGE_PATHS.checkout);}}/>}

      {view==="product"&&<div className="product-page">
        <div className="breadcrumb"><Link to="/">Trang chủ</Link> › <Link to={pathFor(product.category)}>{catLabel(product.category)}</Link> › {product.name}</div>
        <div className="product-card">
          <div className="modal-grid">
            <ProductGallery product={product}/>
            <div className="modal-info">
              {product.tag&&<div className="modal-tag">{product.tag}</div>}
              <h1 className="modal-name">{baseName(product)}{product.code&&<span className="modal-code">Mã: {product.code}</span>}</h1>
              <div className="modal-price"><span className="mn">{fmt(product.price)}</span>{product.originalPrice&&<span className="mo">{fmt(product.originalPrice)}</span>}</div>
              {product.variants&&product.variants.length>1&&<div className="size-pick">
                <div className="size-pick-label">Chọn kích thước:</div>
                <div className="size-opts">{product.variants.map(v=>(
                  <a key={v.id} href={productPath(v)} className={"size-opt"+(v.id===product.id?" on":"")}
                    onClick={e=>{ if(e.button===0&&!e.metaKey&&!e.ctrlKey){ e.preventDefault(); navigate(productPath(v), true); } }}>
                    <b>{sizeLabel(v)}</b><small>{v.code} · {fmt(v.price)}</small>
                  </a>))}
                </div>
              </div>}
              <p className="modal-desc">{product.desc}</p>
              <SpecTable product={product}/>
              <div className="modal-qty">
                <label>Số lượng:</label>
                <button className="qbtn" onClick={()=>setDqty(q=>Math.max(1,q-1))}>−</button>
                <span className="qnum">{dqty}</span>
                <button className="qbtn" onClick={()=>setDqty(q=>q+1)}>+</button>
              </div>
              <div className="buy-btns">
                <button className="modal-add" onClick={()=>addCart(product,dqty)}>🛒 Thêm vào giỏ</button>
                <button className="modal-buy" onClick={()=>buyNow(product,dqty)}>Mua ngay</button>
              </div>
              <a className="btn-zalo" href={ZALO_URL} {...ext}>💬 Chat Zalo để được tư vấn</a>
              <div className="modal-contact">Hoặc gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> để đặt hàng</div>
              <div className="modal-store">Mua số lượng cho công trình? <Link to={pathFor("quote")}>Gửi yêu cầu báo giá</Link></div>
              {STORE.address&&<div className="modal-store">Xem hàng trực tiếp tại cửa hàng:<StoreAddress/></div>}
            </div>
          </div>
        </div>
        <div className="buy-bar">
          <div className="buy-bar-price"><b>{fmt(product.price)}</b>{product.originalPrice&&<s>{fmt(product.originalPrice)}</s>}</div>
          <button className="buy-bar-add" aria-label="Thêm vào giỏ hàng" onClick={()=>addCart(product,dqty)}>🛒</button>
          <button className="buy-bar-buy" onClick={()=>buyNow(product,dqty)}>Mua ngay</button>
        </div>
        <TrustSection limit={3}/>
        {related.length>0&&<>
          <div className="section-header"><h2 className="section-title">Sản phẩm cùng loại</h2></div>
          <div className="shelf-grid">{related.map(p=><ProductCard key={p.id} p={p} onAdd={addCart}/>)}</div>
        </>}
      </div>}

      {view==="checkout"&&<CheckoutPage cart={cart} setCart={setCart} notify={showToast}/>}

      {view==="catalogue"&&<div style={{padding:"24px 20px"}}>
        <div className="section-header" style={{marginBottom:20}}><h1 className="section-title">📚 CATALOGUE ĐÈN TRANG TRÍ</h1></div>
        <div className="cat-grid">
          {CATALOGUES_TRANG_TRI.map((c,i)=>(
            <div className="cat-card" key={i}><div className="cat-card-img"><img src={c.img} alt={c.name} loading="lazy"/></div>
            <div className="cat-card-body"><div className="cat-card-name">{c.name}</div><button className="cat-card-btn">📥 XEM / TẢI CATALOGUE</button></div></div>
          ))}
        </div>
      </div>}

      {view==="about"&&<div className="about-page">
        <div className="about-hero"><h1>THÁI BẢO LIGHTING</h1><p>Đơn vị chuyên cung cấp giải pháp chiếu sáng và trang trí nội thất toàn quốc. Hơn 500 mẫu đèn đa dạng từ bình dân đến cao cấp.</p></div>
        <div className="about-grid">
          <div className="about-card"><div className="icon">🏆</div><h3>Uy Tín Hàng Đầu</h3><p>Nhiều năm kinh nghiệm phục vụ hàng nghìn khách hàng, công trình trên toàn quốc.</p></div>
          <div className="about-card"><div className="icon">💡</div><h3>500+ Mẫu Đèn</h3><p>Đa dạng từ đèn trang trí, đèn chiếu sáng đến thiết bị điện dân dụng.</p></div>
          <div className="about-card"><div className="icon">🔧</div><h3>Gia Công Theo Yêu Cầu</h3><p>Nhận gia công đèn theo thiết kế riêng cho các công trình đặc biệt.</p></div>
        </div>
        <div className="about-section"><h2>Về Chúng Tôi</h2><p>Thái Bảo Lighting là đơn vị chuyên cung cấp giải pháp chiếu sáng và trang trí nội thất toàn quốc. Với danh mục sản phẩm đa dạng từ phân khúc bình dân đến cao cấp, chúng tôi phục vụ mọi nhu cầu từ gia đình, căn hộ đến công trình xây dựng quy mô lớn.</p><p>Chúng tôi luôn lấy chất lượng sản phẩm và sự hài lòng của khách hàng làm nền tảng phát triển.</p></div>
      </div>}

      {view==="quote"&&<div className="contact-page">
        <div className="section-header" style={{marginBottom:16}}><h1 className="section-title">🏗 BÁO GIÁ CHO CÔNG TRÌNH</h1></div>
        <div className="contact-grid">
          <div className="contact-box"><h2>Dành cho nhà thầu, kiến trúc sư, chủ đầu tư</h2>
            <p className="quote-lead">Gửi danh sách mã đèn và số lượng, hoặc chỉ cần mô tả công trình. Cửa hàng gọi lại tư vấn chọn mẫu và báo giá theo số lượng.</p>
            <ul className="quote-points">
              <li>Báo giá theo số lượng, chiết khấu cho đại lý và nhà thầu</li>
              <li>Sản phẩm nào không có sẵn, cửa hàng nhận gia công theo yêu cầu</li>
              <li>Giao hàng toàn quốc, miễn phí giao nội thành TP. Hồ Chí Minh</li>
              <li>Có bản vẽ hoặc ảnh mặt bằng? Gửi qua <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a></li>
            </ul>
            <p className="quote-lead">Là kiến trúc sư hoặc nhà thầu thường xuyên có công trình? <Link to={pathFor("partner")}>Đăng ký hợp tác, nhận hoa hồng mỗi công trình giới thiệu</Link>.</p>
          </div>
          <div className="contact-box"><h2>Gửi yêu cầu báo giá</h2><QuoteForm/></div>
        </div>
      </div>}

      {view==="partner"&&<div className="contact-page">
        <div className="section-header" style={{marginBottom:16}}><h1 className="section-title">🤝 HỢP TÁC KIẾN TRÚC SƯ, NHÀ THẦU</h1></div>
        <div className="contact-grid">
          <div className="contact-box"><h2>Dành cho kiến trúc sư, thiết kế nội thất, nhà thầu</h2>
            <p className="quote-lead">Anh/chị lo thiết kế và thi công, Thái Bảo Lighting lo phần đèn, quạt trần và thiết bị điện cho công trình. Đăng ký một lần, mỗi công trình giới thiệu đều được ghi nhận.</p>
            <ul className="quote-points">
              <li><b>Giá dự án:</b> báo giá riêng theo số lượng, tốt hơn giá bán lẻ trên web</li>
              <li><b>Catalogue đầy đủ:</b> gửi file catalogue các hãng để anh/chị chọn mẫu, đưa vào hồ sơ thiết kế</li>
              <li><b>Gia công theo yêu cầu:</b> mẫu nào không có sẵn, cửa hàng nhận gia công theo bản vẽ, kích thước, màu sắc</li>
              <li><b>Báo giá nhanh:</b> gửi bản vẽ hoặc danh sách qua <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, nhận báo giá trong ngày làm việc</li>
              <li><b>Hoa hồng 10% cho mỗi công trình giới thiệu:</b> tính trên số tiền khách thực trả (chưa VAT), chi ngay sau khi khách thanh toán đủ</li>
              <li><b>Hỗ trợ tại công trình:</b> giao hàng toàn quốc, miễn phí giao nội thành TP. Hồ Chí Minh, bảo hành 1 năm</li>
            </ul>
            <p className="quote-lead">Đã có danh sách cần báo giá ngay? <Link to={pathFor("quote")}>Gửi yêu cầu báo giá công trình</Link>.</p>
          </div>
          <div className="contact-box"><h2>Đăng ký hợp tác</h2><PartnerForm/></div>
        </div>
      </div>}

      {view==="contact"&&<div className="contact-page">
        <div className="section-header" style={{marginBottom:24}}><h1 className="section-title">📞 LIÊN HỆ VỚI CHÚNG TÔI</h1></div>
        <div className="contact-grid">
          <div className="contact-box"><h2>Thông Tin Liên Hệ</h2>
            <div className="contact-item"><div className="contact-icon">📞</div><div><div className="contact-label">Hotline</div><div className="contact-value"><a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a></div></div></div>
            <div className="contact-item"><div className="contact-icon">💬</div><div><div className="contact-label">Zalo</div><div className="contact-value"><a href={ZALO_URL} {...ext}>{HOTLINE_DISPLAY}</a></div></div></div>
            {FACEBOOK_URL&&<div className="contact-item"><div className="contact-icon">👍</div><div><div className="contact-label">Facebook</div><div className="contact-value"><a href={FACEBOOK_URL} {...ext}>Thái Bảo - Lighting</a></div></div></div>}
            <div className="contact-item"><div className="contact-icon">📍</div><div><div className="contact-label">Địa chỉ</div><div className="contact-value">{STORE.address||"TP. Hồ Chí Minh, Việt Nam"}</div></div></div>
            <div className="contact-item"><div className="contact-icon">🕐</div><div><div className="contact-label">Giờ làm việc</div><div className="contact-value">8:00 – 20:00, Thứ 2 – Chủ nhật</div></div></div>
          </div>
          <div className="contact-box"><h2>Gửi Tin Nhắn</h2>
            <ContactForm/>
            {STORE.address&&<div style={{marginTop:18}}><StoreAddress map/></div>}
          </div>
        </div>
      </div>}

      {view==="guide"&&<div className="about-page">
        <div className="about-hero"><h1>HƯỚNG DẪN MUA HÀNG</h1><p>Đặt mua đèn trên web trong vài phút. Cần tư vấn chọn mẫu, anh/chị gọi hoặc nhắn Zalo {HOTLINE_DISPLAY}.</p></div>
        <div className="about-section"><h2>Các bước đặt hàng</h2><ol className="guide-steps">
          <li>Chọn mẫu đèn theo danh mục hoặc tìm theo mã sản phẩm, bấm 🛒 để thêm vào giỏ hàng.</li>
          <li>Mở giỏ hàng và bấm <b>Đặt hàng</b>.</li>
          <li>Điền họ tên, số điện thoại, chọn tỉnh/thành, quận/huyện, phường/xã và ghi số nhà, tên đường.</li>
          <li>Chọn cách thanh toán: <b>Ship COD</b>, trả toàn bộ khi nhận hàng, hoặc <b>Đặt cọc {DEPOSIT.percent}%</b> bằng chuyển khoản theo mã QR trên trang rồi đính kèm ảnh đã chuyển khoản.</li>
          <li>Bấm <b>Đặt hàng</b>. Đơn được gửi thẳng tới cửa hàng.</li>
          <li>Nhân viên gọi xác nhận đơn và thời gian giao. Anh/chị trả tiền mặt khi nhận hàng (phần còn lại nếu đã cọc).</li>
        </ol></div>
        <div className="about-section" id="phi-giao-hang"><h2>Phí giao hàng</h2>
          <p><b>Nội thành TP. Hồ Chí Minh:</b> miễn phí giao hàng.</p>
          <p><b>Ngoại thành TP. Hồ Chí Minh và các tỉnh, thành khác:</b> nhân viên báo phí giao qua Zalo khi xác nhận đơn.</p>
        </div>
        <div className="about-section"><h2>Cần tư vấn?</h2><p>Gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> hoặc nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, 8:00 – 20:00 mỗi ngày.</p></div>
      </div>}

      {view==="warranty"&&<div className="about-page">
        <div className="about-hero"><h1>CHÍNH SÁCH BẢO HÀNH</h1><p>Thái Bảo Lighting bảo hành 1 năm cho mọi sản phẩm và đổi mới trong 7 ngày đầu nếu sản phẩm lỗi do nhà sản xuất.</p></div>
        <div className="about-section"><h2>Thời gian bảo hành</h2>
          <p><b>1 năm</b> cho mọi sản phẩm, tính từ ngày anh/chị nhận hàng.</p>
        </div>
        <div className="about-section"><h2>Đổi mới trong 7 ngày</h2>
          <p>Trong <b>7 ngày đầu</b> kể từ ngày nhận hàng, nếu sản phẩm lỗi do nhà sản xuất, Thái Bảo Lighting đổi cho anh/chị sản phẩm mới cùng mẫu.</p>
        </div>
        <div className="about-section"><h2>Cách yêu cầu bảo hành, đổi hàng</h2><ol className="guide-steps">
          <li>Gọi hoặc nhắn Zalo {HOTLINE_DISPLAY}, báo mã đơn hàng hoặc số điện thoại đặt hàng.</li>
          <li>Gửi ảnh hoặc video sản phẩm bị lỗi.</li>
          <li>Nhân viên kiểm tra và hẹn thời gian đổi hoặc bảo hành.</li>
        </ol></div>
        <div className="about-section"><h2>Trường hợp không được bảo hành</h2>
          <p>Sản phẩm hư do va đập, rơi vỡ sau khi đã nhận hàng, vào nước, lắp đặt sai hướng dẫn hoặc đã tự ý tháo sửa.</p>
        </div>
        <div className="about-section"><h2>Cần hỗ trợ?</h2><p>Gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> hoặc nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, 8:00 – 20:00 mỗi ngày.</p></div>
      </div>}

      {view==="returns"&&<div className="about-page">
        <div className="about-hero"><h1>CHÍNH SÁCH ĐỔI TRẢ</h1><p>Đổi trả trong 3 ngày nếu hàng còn nguyên vẹn, đổi mới trong 7 ngày nếu sản phẩm lỗi do nhà sản xuất, và bảo hành 1 năm cho mọi sản phẩm.</p></div>
        <div className="about-section"><h2>Đổi trả trong 3 ngày</h2>
          <p>Trong <b>3 ngày</b> kể từ ngày nhận hàng, anh/chị được đổi hoặc trả hàng, kể cả khi sản phẩm không lỗi.</p>
          <p><b>Điều kiện:</b> hàng còn nguyên vẹn, chưa tháo lắp, còn nguyên thùng hàng.</p>
          <p><b>Hàng gia công theo yêu cầu:</b> không áp dụng đổi trả.</p>
        </div>
        <div className="about-section"><h2>Đổi mới trong 7 ngày nếu lỗi nhà sản xuất</h2>
          <p>Trong <b>7 ngày đầu</b> kể từ ngày nhận hàng, nếu sản phẩm lỗi do nhà sản xuất, Thái Bảo Lighting đổi cho anh/chị sản phẩm mới cùng mẫu.</p>
        </div>
        <div className="about-section"><h2>Kiểm tra khi nhận hàng</h2>
          <p>Anh/chị được kiểm tra, test đèn trước khi thanh toán. Hàng đổ vỡ do vận chuyển, Thái Bảo Lighting đổi mới cho anh/chị.</p>
        </div>
        <div className="about-section"><h2>Huỷ đơn đã đặt cọc</h2>
          <p>Nếu anh/chị huỷ đơn đã đặt cọc, tiền cọc sẽ không được hoàn lại.</p>
        </div>
        <div className="about-section"><h2>Sau 7 ngày</h2>
          <p>Sản phẩm được bảo hành <b>1 năm</b> kể từ ngày nhận hàng. Chi tiết xem tại <Link to={pathFor("warranty")}>Chính sách bảo hành</Link>.</p>
        </div>
        <div className="about-section"><h2>Trường hợp không đổi, không bảo hành</h2>
          <p>Sản phẩm hư do va đập, rơi vỡ sau khi đã nhận hàng, vào nước, lắp đặt sai hướng dẫn hoặc đã tự ý tháo sửa.</p>
        </div>
        <div className="about-section"><h2>Cách yêu cầu đổi, trả hàng</h2><ol className="guide-steps">
          <li>Gọi hoặc nhắn Zalo {HOTLINE_DISPLAY}, báo mã đơn hàng hoặc số điện thoại đặt hàng.</li>
          <li>Gửi ảnh hoặc video sản phẩm (sản phẩm lỗi thì quay rõ chỗ lỗi).</li>
          <li>Nhân viên kiểm tra và hẹn thời gian đổi, trả hàng.</li>
        </ol></div>
        <div className="about-section"><h2>Cần hỗ trợ?</h2><p>Gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> hoặc nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, 8:00 – 20:00 mỗi ngày.</p></div>
      </div>}

      {view==="shipping"&&<div className="about-page">
        <div className="about-hero"><h1>CHÍNH SÁCH VẬN CHUYỂN</h1><p>Thái Bảo Lighting giao hàng toàn quốc, miễn phí giao nội thành TP. Hồ Chí Minh.</p></div>
        <div className="about-section"><h2>Phí giao hàng</h2>
          <p><b>Nội thành TP. Hồ Chí Minh:</b> miễn phí giao hàng.</p>
          <p><b>Ngoại thành TP. Hồ Chí Minh và các tỉnh, thành khác:</b> phí giao do bên vận chuyển báo, nhân viên báo lại cho anh/chị qua Zalo khi xác nhận đơn.</p>
        </div>
        <div className="about-section"><h2>Thời gian giao hàng</h2>
          <p><b>Nội thành TP. Hồ Chí Minh:</b> nhân viên gọi xác nhận đơn và hẹn thời gian giao với anh/chị.</p>
          <p><b>Các tỉnh, thành khác:</b> khoảng <b>3 – 5 ngày</b> là anh/chị nhận được hàng.</p>
        </div>
        <div className="about-section"><h2>Thanh toán khi giao hàng</h2>
          <p><b>Ship COD:</b> anh/chị trả toàn bộ tiền khi nhận hàng. Anh/chị được kiểm tra, test đèn trước khi thanh toán.</p>
          <p><b>Đặt cọc {DEPOSIT.percent}%:</b> chuyển khoản cọc theo mã QR khi đặt hàng, phần còn lại trả khi nhận hàng. Huỷ đơn đã cọc thì không hoàn lại tiền cọc.</p>
          <p><b>Hàng đổ vỡ do vận chuyển:</b> Thái Bảo Lighting đổi mới cho anh/chị.</p>
        </div>
        <div className="about-section"><h2>Lắp đặt và hóa đơn</h2>
          <p><b>Lắp đặt:</b> có thợ lắp đặt nội thành TP. Hồ Chí Minh. Chi phí lắp và lắp ở khu vực khác, nhân viên báo qua Zalo.</p>
          <p><b>Hóa đơn VAT:</b> có xuất hóa đơn VAT, anh/chị ghi thông tin xuất hóa đơn ở ô ghi chú khi đặt hàng.</p>
        </div>
        <div className="about-section"><h2>Xem thêm</h2><p><Link to={pathFor("guide")}>Hướng dẫn mua hàng</Link> · <Link to={pathFor("returns")}>Chính sách đổi trả</Link> · <Link to={pathFor("warranty")}>Chính sách bảo hành</Link></p></div>
        <div className="about-section"><h2>Cần hỗ trợ?</h2><p>Gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> hoặc nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, 8:00 – 20:00 mỗi ngày.</p></div>
      </div>}

      {view==="privacy"&&<div className="about-page">
        <div className="about-hero"><h1>CHÍNH SÁCH BẢO MẬT THÔNG TIN</h1><p>Trang này cho biết Thái Bảo Lighting nhận những thông tin gì của anh/chị trên website, dùng vào việc gì và cách yêu cầu sửa hoặc xóa.</p></div>
        <div className="about-section"><h2>Thông tin chúng tôi nhận</h2>
          <p><b>Khi đặt hàng:</b> họ tên, số điện thoại, địa chỉ nhận hàng, ghi chú, mã ưu đãi (nếu có) và ảnh chuyển khoản nếu anh/chị chọn đặt cọc.</p>
          <p><b>Khi gửi liên hệ, yêu cầu báo giá, đăng ký hợp tác:</b> họ tên, số điện thoại, email (không bắt buộc) và nội dung anh/chị ghi.</p>
          <p><b>Khi gửi ảnh lắp đặt để nhận ưu đãi:</b> số điện thoại, họ tên (nếu có), mã đơn (nếu có) và ảnh anh/chị gửi.</p>
          <p><b>Khi hỏi trợ lý tư vấn trên web:</b> nội dung câu hỏi.</p>
        </div>
        <div className="about-section"><h2>Thông tin được dùng vào việc gì</h2>
          <p>Để xác nhận đơn, giao hàng, gọi lại tư vấn, gửi báo giá, bảo hành và đổi hàng cho anh/chị. Câu hỏi trợ lý tư vấn chưa trả lời được sẽ chuyển về cửa hàng để bổ sung câu trả lời đúng.</p>
        </div>
        <div className="about-section"><h2>Thông tin được chuyển đi đâu</h2>
          <p><b>Đơn hàng và tin nhắn:</b> gửi thẳng tới nhân viên cửa hàng qua ứng dụng nhắn tin nội bộ.</p>
          <p><b>Giao hàng:</b> họ tên, số điện thoại và địa chỉ nhận hàng được chuyển cho bên vận chuyển để giao đơn.</p>
          <p><b>Trợ lý tư vấn:</b> câu hỏi được xử lý bằng dịch vụ trí tuệ nhân tạo Google Gemini để trả lời anh/chị.</p>
          <p>Thái Bảo Lighting không bán thông tin của anh/chị cho bất kỳ ai.</p>
        </div>
        <div className="about-section"><h2>Trên trình duyệt của anh/chị</h2>
          <p>Giỏ hàng được lưu ngay trên trình duyệt để anh/chị quay lại vẫn còn. Website đếm lượt truy cập và đo tốc độ trang ở dạng thống kê chung, không dùng để nhận ra từng người.</p>
          <p>Website không nhận số thẻ ngân hàng. Tiền cọc anh/chị chuyển khoản bằng ứng dụng ngân hàng của mình.</p>
        </div>
        <div className="about-section"><h2>Xem, sửa hoặc xóa thông tin</h2>
          <p>Anh/chị nhắn Zalo {HOTLINE_DISPLAY} để xem lại, sửa hoặc yêu cầu xóa thông tin đã gửi cho cửa hàng.</p>
        </div>
        <div className="about-section"><h2>Cần hỗ trợ?</h2><p>Gọi <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a> hoặc nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, 8:00 – 20:00 mỗi ngày.</p></div>
      </div>}

      {view==="notfound"&&<div className="notfound">
        <h1>Không tìm thấy trang</h1>
        <p style={{color:"var(--muted)",marginBottom:20}}>Trang bạn tìm không tồn tại hoặc đã được chuyển đi.</p>
        <Link to="/" className="see-all">Về trang chủ</Link>
      </div>}

      <footer className="footer">
        <div className="footer-grid">
          <div><div className="footer-logo"><img src="/logo/logo-thai-bao.png" width="180" height="162" alt="Thái Bảo Lighting" loading="lazy"/></div><p>Chiếu sáng chuyên nghiệp — Kiến tạo không gian sống</p></div>
          <div><h4>SẢN PHẨM</h4><ul>{CATEGORY_KEYS.map(k=><li key={k}><Link to={pathFor(k)}>{catLabel(k)}</Link></li>)}</ul></div>
          <div><h4>HỖ TRỢ</h4><ul><li><Link to={pathFor("guide")}>Hướng dẫn mua hàng</Link></li><li><Link to={pathFor("guide")}>Phí giao hàng</Link></li><li><Link to={pathFor("warranty")}>Chính sách bảo hành</Link></li><li><Link to={pathFor("returns")}>Chính sách đổi trả</Link></li><li><Link to={pathFor("shipping")}>Chính sách vận chuyển</Link></li><li><Link to={pathFor("privacy")}>Chính sách bảo mật</Link></li><li><Link to={pathFor("voucher")}>Ưu đãi ảnh lắp đặt</Link></li><li><Link to={pathFor("quote")}>Báo giá công trình</Link></li><li><Link to={pathFor("partner")}>Hợp tác KTS, nhà thầu</Link></li><li><Link to={pathFor("tryon")}>Thử đèn trong phòng</Link></li><li><Link to={pathFor("blog")}>Góc ánh sáng</Link></li><li><Link to={pathFor("contact")}>Liên hệ tư vấn</Link></li></ul></div>
          <div><h4>LIÊN HỆ</h4>
            <p>📞 <a href={"tel:"+HOTLINE}>{HOTLINE_DISPLAY}</a></p>
            <p style={{marginTop:6}}>💬 <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a></p>
            {FACEBOOK_URL&&<p style={{marginTop:6}}>👍 <a href={FACEBOOK_URL} {...ext}>Fanpage Facebook</a></p>}
            <p style={{marginTop:6}}>📍 {STORE.address?<a href={STORE.mapUrl||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(STORE.address)} {...ext}>{STORE.address}</a>:"TP. Hồ Chí Minh, Việt Nam"}</p>
            <p style={{marginTop:6}}>🕐 8:00 – 20:00 mỗi ngày</p>
          </div>
        </div>
        <div className="footer-bottom">© {COPY_YEAR} Thái Bảo Lighting. All rights reserved.</div>
      </footer>

      <div className={"float-chat"+(view==="product"||view==="checkout"?" lift":"")}>
        <ChatBot onNavigate={navigate}/>
        <a className="float-btn float-zalo" href={ZALO_URL} {...ext} aria-label="Chat Zalo với Thái Bảo Lighting" title="Chat Zalo">Zalo</a>
      </div>

      {cartOpen&&<><div className="overlay" onClick={()=>setCartOpen(false)}/>
        <div className="drawer">
          <div className="drawer-head"><div className="drawer-title">🛒 Giỏ Hàng ({items})</div><button className="drawer-close" onClick={()=>setCartOpen(false)}>✕</button></div>
          <div className="drawer-body">
            {cart.length===0?<div className="cart-empty"><div style={{fontSize:50}}>🛒</div><p>Giỏ hàng trống</p></div>:
            cart.map(item=>(
              <div className="cart-item" key={item.id}>
                <img className="cart-item-img" src={item.img} alt={item.name}/>
                <div style={{flex:1}}><div className="cart-item-name">{item.name}</div><div className="cart-item-price">{fmt(item.price)}</div>
                  <div className="cart-qty">
                    <button className="qbtn" onClick={()=>setCart(p=>p.map(i=>i.id===item.id?{...i,qty:Math.max(1,i.qty-1)}:i))}>−</button>
                    <span className="qnum">{item.qty}</span>
                    <button className="qbtn" onClick={()=>setCart(p=>p.map(i=>i.id===item.id?{...i,qty:i.qty+1}:i))}>+</button>
                    <button className="rem-btn" onClick={()=>setCart(p=>p.filter(i=>i.id!==item.id))}>🗑</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {cart.length>0&&<div className="drawer-foot">
            <div className="cart-row"><span>Tạm tính</span><span>{fmt(sub)}</span></div>
            <div className="cart-row"><span>Vận chuyển</span><span>Miễn phí nội thành TP. HCM</span></div>
            <div className="cart-row total"><span>Tổng cộng</span><span className="val">{fmt(sub)}</span></div>
            <div className="cart-ship-note">Giao đi tỉnh: nhân viên báo phí vận chuyển qua Zalo khi xác nhận đơn.</div>
            <button className="btn-checkout" style={{marginTop:14}} onClick={()=>{setCartOpen(false);navigate(PAGE_PATHS.checkout);}}>TIẾN HÀNH ĐẶT HÀNG</button>
            <a className="btn-zalo" style={{marginTop:0,marginBottom:9}} href={ZALO_URL} {...ext}>💬 GỬI ĐƠN QUA ZALO</a>
            <button className="btn-continue" onClick={()=>setCartOpen(false)}>← Tiếp tục mua sắm</button>
          </div>}
        </div>
      </>}

      {pdfViewer && (
        <div className="pdf-overlay" onClick={()=>setPdfViewer(null)}>
          <div className="pdf-modal" onClick={e=>e.stopPropagation()}>
            <div className="pdf-header">
              <div className="pdf-title">📖 {pdfViewer.name}</div>
              <button className="pdf-close" onClick={()=>setPdfViewer(null)}>✕</button>
            </div>
            <iframe
              className="pdf-frame"
              src={`https://drive.google.com/file/d/${pdfViewer.pdf}/preview`}
              allow="autoplay"
              title={pdfViewer.name}
            />
          </div>
        </div>
      )}

      {toast&&<div className="toast">✓ {toast}</div>}
    </NavContext.Provider>
  );
}
