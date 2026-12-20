// Các phần mới học từ iphukien.vn: thanh ưu đãi, chọn theo không gian, tab trang chủ, bộ lọc,
// khối clip, Góc ánh sáng, ưu đãi ảnh lắp đặt và hiệu ứng Giáng sinh.
import { useState, useEffect, useMemo, useRef } from "react";
import {
  PRODUCTS, PROMOS, VIDEOS, BEST_SELLER_CODES, VOUCHER_PERCENT, fmt, productPath,
  HOTLINE, HOTLINE_DISPLAY, ZALO_URL, FACEBOOK_URL,
} from "./data.js";
import {
  SPACES, spacePath, spaceItems, typeOf, PRICE_RANGES, SIZE_RANGES, MATERIALS, SORTS,
  applyFilters, sizeOf, materialsOf, newArrivals, onSale,
} from "./catalog.js";
import { ARTICLES, articlePath, fmtDate } from "./articles.js";
import { Link, ProductCard, baseName } from "./shared.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };

// ===== 1. Thanh ưu đãi đầu trang =====
// Máy tính: hiện đủ các ưu đãi. Điện thoại: mỗi lần một dòng, tự chuyển sau vài giây.
export function PromoBar({ festive }) {
  const list = festive ? [{ icon: "🎄", text: "Giáng sinh, Năm mới: chọn đèn cho nhà đón Tết", to: "/den-trang-tri" }, ...PROMOS] : PROMOS;
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => n + 1), 3800);
    return () => clearInterval(t);
  }, []);
  const cur = i % list.length;
  return (
    <div className={"promo-bar" + (festive ? " promo-xmas" : "")}>
      <div className="promo-list">
        {list.map((p, n) => (
          <Link key={p.text} to={p.to} className={"promo-item" + (n === cur ? " on" : "")}>
            <span aria-hidden="true">{p.icon}</span> {p.text}
          </Link>
        ))}
      </div>
      <div className="promo-contact">
        <a href={"tel:" + HOTLINE}>📞 {HOTLINE_DISPLAY}</a>
        <a href={ZALO_URL} {...ext}>Zalo</a>
        {FACEBOOK_URL && <a href={FACEBOOK_URL} {...ext}>Facebook</a>}
      </div>
    </div>
  );
}

// ===== 2. Chọn theo không gian =====
export function SpacePicker() {
  return (
    <div className="section space-pick">
      <div className="section-header"><h2 className="section-title">Chọn đèn theo không gian</h2></div>
      <div className="space-grid">
        {SPACES.map(s => (
          <Link key={s.key} to={spacePath(s.key)} className="space-tile">
            <span className="space-img"><img src={s.img} alt={"Đèn cho " + s.label.toLowerCase()} loading="lazy" width="800" height="800"/></span>
            <span className="space-name">{s.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SpacePage({ space, onAdd }) {
  const items = useMemo(() => spaceItems(space, PRODUCTS), [space]);
  return (
    <div className="section shop">
      <div className="shop-top">
        <div className="shop-crumb"><Link to="/">Trang chủ</Link><span>/</span><h1>Đèn cho {space.label.toLowerCase()}</h1></div>
        <div className="shop-count">{items.length} sản phẩm</div>
      </div>
      <p className="space-intro">{space.intro}</p>
      <div className="space-chips">
        {SPACES.map(s => <Link key={s.key} to={spacePath(s.key)} className={s.key === space.key ? "on" : ""}>{s.icon} {s.label}</Link>)}
      </div>
      <ListingGrid key={"space:" + space.key} listKey={"space:" + space.key} items={items} onAdd={onAdd}/>
    </div>
  );
}

// ===== 3. Tab trang chủ: Mới về, Bán chạy, Đang giảm =====
const bestSellers = () => BEST_SELLER_CODES.map(c => PRODUCTS.find(p => p.code === c)).filter(Boolean);
const TABS = [
  { key: "moi", label: "Mới về", list: () => newArrivals(PRODUCTS) },
  { key: "ban-chay", label: "Bán chạy", list: bestSellers },
  { key: "giam", label: "Đang giảm", list: () => onSale(PRODUCTS) },
];
export function HomeTabs({ onAdd }) {
  const [tab, setTab] = useState(TABS[0].key);
  const lists = useMemo(() => Object.fromEntries(TABS.map(t => [t.key, t.list()])), []);
  const cur = lists[tab] || [];
  return (
    <div className="section home-tabs">
      <div className="tabs-head" role="tablist">
        {TABS.map(t => (
          <button key={t.key} role="tab" aria-selected={t.key === tab} className={"tab-btn" + (t.key === tab ? " on" : "")}
            onClick={() => setTab(t.key)}>{t.label}</button>
        ))}
      </div>
      <div className="shelf-grid tab-grid">{cur.map(p => <ProductCard key={p.id} p={p} onAdd={onAdd}/>)}</div>
    </div>
  );
}

// ===== 4. Bộ lọc trong danh mục =====
const STEP = 24;
const EMPTY = { type: "", price: "", size: "", mat: "", sort: "" };
// Nhớ bộ lọc và số sản phẩm đang hiện của từng trang, để quay lại vẫn như cũ
const listState = new Map();

export function ListingGrid({ listKey, items, onAdd }) {
  const saved = listState.get(listKey);
  const [f, setF] = useState(saved?.f || EMPTY);
  const [count, setCount] = useState(saved?.count || STEP);
  useEffect(() => { listState.set(listKey, { f, count }); }, [listKey, f, count]);

  const opts = useMemo(() => {
    const types = new Map();
    items.forEach(p => types.set(typeOf(p), (types.get(typeOf(p)) || 0) + 1));
    const sizes = items.map(sizeOf);
    const mats = items.map(materialsOf);
    return {
      type: types.size > 1 ? [...types].map(([k, n]) => ({ key: k, label: k, n })) : [],
      price: PRICE_RANGES.map(r => ({ key: r.key, label: r.label, n: items.filter(p => r.test(p.price)).length })).filter(o => o.n),
      size: SIZE_RANGES.map(r => ({ key: r.key, label: r.label, n: sizes.filter(s => s != null && r.test(s)).length })).filter(o => o.n),
      mat: MATERIALS.map(m => ({ key: m.key, label: m.label, n: mats.filter(l => l.includes(m.key)).length })).filter(o => o.n),
    };
  }, [items]);

  const list = useMemo(() => applyFilters(items, f), [items, f]);
  const shown = list.slice(0, count);
  const left = list.length - shown.length;
  const active = ["type", "price", "size", "mat"].some(k => f[k]);
  const set = k => e => { const v = e.target.value; setF(o => ({ ...o, [k]: v })); setCount(STEP); };
  const sel = (k, all, options) => options.length > 0 && (
    <label className={"flt" + (f[k] ? " on" : "")}>
      <span className="sr-only">{all}</span>
      <select value={f[k]} onChange={set(k)} aria-label={all}>
        <option value="">{all}</option>
        {options.map(o => <option key={o.key} value={o.key}>{o.label} ({o.n})</option>)}
      </select>
    </label>
  );

  return (
    <>
      {items.length > 1 && <div className="filters">
        <span className="flt-title">Lọc theo</span>
        {sel("type", "Loại đèn", opts.type)}
        {sel("price", "Giá", opts.price)}
        {sel("size", "Kích thước", opts.size)}
        {sel("mat", "Chất liệu", opts.mat)}
        <label className={"flt flt-sort" + (f.sort ? " on" : "")}>
          <select value={f.sort} onChange={set("sort")} aria-label="Sắp xếp">
            {SORTS.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
          </select>
        </label>
        {active && <button className="flt-clear" onClick={() => { setF(o => ({ ...EMPTY, sort: o.sort })); setCount(STEP); }}>Xóa lọc ✕</button>}
      </div>}
      {active && <div className="flt-result">Tìm thấy {list.length} mẫu phù hợp</div>}
      {items.length === 0 ? <div className="shop-empty">Đang cập nhật sản phẩm...</div> :
        list.length === 0 ? <div className="shop-empty">Chưa có mẫu khớp bộ lọc. Anh/chị bỏ bớt điều kiện, hoặc nhắn <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a> để được tư vấn mẫu phù hợp.</div> :
        <div className="shelf-grid">{shown.map(p => <ProductCard key={p.id} p={p} onAdd={onAdd}/>)}</div>}
      {left > 0 && <div className="shelf-more">
        <div className="shelf-more-note">Đang xem {shown.length} / {list.length} sản phẩm</div>
        <button onClick={() => setCount(c => c + STEP)}>Xem thêm {Math.min(STEP, left)} sản phẩm</button>
      </div>}
    </>
  );
}

// ===== 5. Xem clip, chọn hàng =====
function VideoCard({ v, onAdd }) {
  const p = v.code ? PRODUCTS.find(x => x.code === v.code) : null;
  return (
    <div className="vid-card">
      <div className="vid-frame">
        {v.youtube
          ? <iframe src={"https://www.youtube-nocookie.com/embed/" + v.youtube + "?rel=0&playsinline=1"} title={v.title || "Clip sản phẩm"} loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/>
          : <video src={v.src} poster={v.poster} controls playsInline preload="none"/>}
      </div>
      {v.title && <div className="vid-title">{v.title}</div>}
      {p && <div className="vid-prod">
        <Link to={productPath(p)} className="vid-prod-link"><img src={p.img} alt={p.name} loading="lazy" width="48" height="48"/>
          <span><b>{baseName(p)}</b><em>{fmt(p.price)}</em></span></Link>
        <button onClick={() => onAdd(p)} aria-label={"Thêm " + p.name + " vào giỏ hàng"}>🛒</button>
      </div>}
    </div>
  );
}
export function VideoBlock({ onAdd }) {
  return (
    <div className="section vid-block">
      <div className="section-header"><h2 className="section-title">Xem clip, chọn hàng</h2>
        {FACEBOOK_URL && <a className="see-all" href={FACEBOOK_URL} {...ext}>Xem trên fanpage</a>}</div>
      {VIDEOS.length > 0
        ? <div className="vid-row">{VIDEOS.map((v, i) => <VideoCard key={i} v={v} onAdd={onAdd}/>)}</div>
        : <div className="vid-empty">
            <div className="vid-empty-icon" aria-hidden="true">▶</div>
            <div>
              <b>Clip đèn thật, quay tại kho và công trình</b>
              <p>Đèn chùm, đèn pha lê lên đèn trông khác hẳn ảnh chụp. Anh/chị xem clip trên fanpage, hoặc nhắn Zalo mã mẫu đang quan tâm để cửa hàng gửi clip.</p>
              <div className="vid-empty-btns">
                {FACEBOOK_URL && <a className="vid-btn" href={FACEBOOK_URL} {...ext}>Xem clip trên fanpage</a>}
                <a className="vid-btn vid-btn-zalo" href={ZALO_URL} {...ext}>Nhắn Zalo xin clip</a>
              </div>
            </div>
          </div>}
    </div>
  );
}

// ===== 6. Góc ánh sáng =====
function PostCard({ a }) {
  return (
    <Link to={articlePath(a.slug)} className="post-card">
      <span className="post-img"><img src={a.cover} alt={a.title} loading="lazy" width="800" height="800"/></span>
      <span className="post-body">
        <span className="post-date">{fmtDate(a.date)}</span>
        <span className="post-title">{a.title}</span>
        <span className="post-short">{a.short}</span>
      </span>
    </Link>
  );
}
export function BlogTeaser() {
  return (
    <div className="section">
      <div className="section-header"><h2 className="section-title">Góc ánh sáng</h2><Link to="/goc-anh-sang" className="see-all">Xem tất cả</Link></div>
      <div className="post-grid">{ARTICLES.slice(0, 3).map(a => <PostCard key={a.slug} a={a}/>)}</div>
    </div>
  );
}
export function BlogPage() {
  return (
    <div className="blog-page">
      <div className="about-hero"><h1>GÓC ÁNH SÁNG</h1><p>Kinh nghiệm chọn đèn, quạt trần và bố trí ánh sáng cho từng không gian, viết từ những câu khách hỏi Thái Bảo Lighting nhiều nhất.</p></div>
      <div className="post-grid">{ARTICLES.map(a => <PostCard key={a.slug} a={a}/>)}</div>
    </div>
  );
}
export function PostPage({ post }) {
  const others = ARTICLES.filter(a => a.slug !== post.slug).slice(0, 3);
  return (
    <div className="blog-page">
      <div className="breadcrumb"><Link to="/">Trang chủ</Link> › <Link to="/goc-anh-sang">Góc ánh sáng</Link></div>
      <article className="post">
        <h1>{post.title}</h1>
        <div className="post-meta">Thái Bảo Lighting · {fmtDate(post.date)}</div>
        <img className="post-cover" src={post.cover} alt={post.title} width="800" height="800"/>
        {post.body.map(([kind, v], i) => {
          if (kind === "h2") return <h2 key={i}>{v}</h2>;
          if (kind === "ul") return <ul key={i}>{v.map((t, n) => <li key={n}>{t}</li>)}</ul>;
          if (kind === "tip") return <div key={i} className="post-tip"><b>Ghi nhớ</b>{v}</div>;
          if (kind === "links") return (
            <div key={i} className="post-links"><b>Xem mẫu phù hợp</b>
              {v.map(l => <Link key={l.to} to={l.to}>{l.label} →</Link>)}</div>
          );
          return <p key={i}>{v}</p>;
        })}
        <div className="post-cta">Cần tư vấn cho căn nhà cụ thể? Gửi kích thước phòng và ảnh trần qua <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a>, Thái Bảo Lighting gợi ý mẫu và kích thước phù hợp.</div>
      </article>
      {others.length > 0 && <>
        <div className="section-header" style={{ marginTop: 28 }}><h2 className="section-title">Bài khác</h2></div>
        <div className="post-grid">{others.map(a => <PostCard key={a.slug} a={a}/>)}</div>
      </>}
    </div>
  );
}

// ===== 7. Ưu đãi 5% khi gửi ảnh lắp đặt thực tế =====
export function VoucherBlock() {
  return (
    <div className="section">
      <Link to="/uu-dai-anh-lap-dat" className="voucher-card">
        <span className="voucher-pct">-{VOUCHER_PERCENT}%</span>
        <span className="voucher-text">
          <b>Ưu đãi của anh/chị</b>
          <span>Lắp đèn xong, gửi ảnh thực tế cho cửa hàng để nhận mã giảm {VOUCHER_PERCENT}% cho đơn hàng sau.</span>
        </span>
        <span className="voucher-go">Gửi ảnh →</span>
      </Link>
    </div>
  );
}

const loadImg = src => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
async function shrink(file, max = 1280) {
  const url = URL.createObjectURL(file);
  const im = await loadImg(url);
  URL.revokeObjectURL(url);
  if (!im) return null;
  const r = Math.min(1, max / Math.max(im.width, im.height));
  const c = document.createElement("canvas");
  c.width = Math.round(im.width * r); c.height = Math.round(im.height * r);
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(im, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.82);
}
function Thumb({ file, onRemove }) {
  const [u, setU] = useState(null);
  useEffect(() => { const x = URL.createObjectURL(file); setU(x); return () => URL.revokeObjectURL(x); }, [file]);
  return <span className="vc-thumb">{u && <img src={u} alt="Ảnh lắp đặt"/>}<button type="button" onClick={onRemove} aria-label="Bỏ ảnh">✕</button></span>;
}

export function VoucherPage() {
  const [photos, setPhotos] = useState([]);
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [err, setErr] = useState("");
  const pick = e => {
    const fs = [...(e.target.files || [])].filter(f => f.type.startsWith("image/"));
    e.target.value = "";
    setPhotos(p => [...p, ...fs].slice(0, 3));
  };
  const submit = async e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = k => String(fd.get(k) || "").trim();
    const phone = v("phone").replace(/[\s.-]/g, "");
    if (!/^(0|\+84)\d{9}$/.test(phone)) return setErr("Số điện thoại chưa đúng, cần 10 số, ví dụ 0935 351 095.");
    if (!photos.length) return setErr("Anh/chị chọn ít nhất 1 ảnh đèn đã lắp.");
    setErr(""); setState("sending");
    try {
      const imgs = (await Promise.all(photos.map(f => shrink(f)))).filter(Boolean);
      const r = await fetch("/api/review", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: v("name"), phone, order: v("order"), note: v("note"), share: fd.get("share") === "on", website: v("website"), photos: imgs }),
      });
      const j = await r.json().catch(() => ({}));
      setState(j.ok ? "sent" : "error");
    } catch { setState("error"); }
  };
  return (
    <div className="about-page voucher-page">
      <div className="about-hero voucher-hero"><h1>ƯU ĐÃI {VOUCHER_PERCENT}% CHO ĐƠN SAU</h1><p>Anh/chị đã mua đèn tại Thái Bảo Lighting? Gửi ảnh đèn đã lắp tại nhà hoặc công trình, cửa hàng gửi mã giảm {VOUCHER_PERCENT}% cho lần mua tiếp theo.</p></div>
      <div className="about-section"><h2>Cách nhận ưu đãi</h2><ol className="guide-steps">
        <li>Lắp đèn xong, chụp 1 đến 3 ảnh thấy rõ đèn đã lắp, nên chụp lúc bật đèn.</li>
        <li>Gửi ảnh ở mẫu bên dưới, kèm số điện thoại đã dùng khi đặt hàng.</li>
        <li>Nhân viên kiểm tra đơn hàng và nhắn mã ưu đãi qua Zalo số điện thoại đó, trong giờ làm việc 8:00 – 20:00.</li>
        <li>Lần mua sau, ghi mã vào ô <b>Mã ưu đãi</b> ở trang Đặt hàng. Nhân viên trừ {VOUCHER_PERCENT}% giá trị đơn vào phần tiền còn lại khi gọi xác nhận.</li>
      </ol>
        <p className="vc-rule">Mỗi đơn hàng đã mua nhận 1 mã, mã dùng 1 lần cho đơn tiếp theo và không đổi thành tiền mặt.</p>
      </div>
      <div className="about-section"><h2>Gửi ảnh lắp đặt</h2>
        {state === "sent" ? <div className="contact-sent"><b>Đã gửi ảnh.</b> Cảm ơn anh/chị. Nhân viên sẽ kiểm tra đơn hàng và nhắn mã ưu đãi qua Zalo trong giờ làm việc.</div> :
        <form className="contact-form" onSubmit={submit} noValidate>
          <input name="name" placeholder="Họ và tên" autoComplete="name"/>
          <input name="phone" placeholder="Số điện thoại đã đặt hàng *" type="tel" inputMode="tel" autoComplete="tel" required/>
          <input name="order" placeholder="Mã đơn hàng, nếu có (VD: TB2612201030)" autoComplete="off"/>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-hp"/>
          <div className="vc-photos">
            {photos.map((f, i) => <Thumb key={i + f.name} file={f} onRemove={() => setPhotos(p => p.filter((_, n) => n !== i))}/>)}
            {photos.length < 3 && <label className="vc-add">📷 {photos.length ? "Thêm ảnh" : "Chọn ảnh đèn đã lắp *"}<input type="file" accept="image/*" multiple onChange={pick} hidden/></label>}
          </div>
          <textarea name="note" placeholder="Mẫu đèn, nơi lắp (không bắt buộc)" maxLength={500}/>
          <label className="vc-share"><input type="checkbox" name="share"/> <span>Đồng ý để Thái Bảo Lighting đăng ảnh này lên fanpage, không kèm tên và số điện thoại.</span></label>
          {err && <div className="contact-err">{err}</div>}
          {state === "error" && <div className="contact-err">Chưa gửi được ảnh. Anh/chị gửi ảnh qua <a href={ZALO_URL} {...ext}>Zalo {HOTLINE_DISPLAY}</a> kèm số điện thoại đặt hàng giúp cửa hàng.</div>}
          <button type="submit" className="contact-submit" disabled={state === "sending"}>{state === "sending" ? "ĐANG GỬI..." : "GỬI ẢNH NHẬN ƯU ĐÃI"}</button>
        </form>}
      </div>
    </div>
  );
}

// ===== 8. Giáng sinh: tuyết rơi nhẹ và dây đèn trên banner =====
// Bật từ 1/12 đến hết ngày 1/1 (giờ Việt Nam), năm sau tự bật lại, không cần sửa code.
export function isFestive(d = new Date()) {
  const vn = new Date(d.getTime() + 7 * 3600e3);
  const m = vn.getUTCMonth() + 1, day = vn.getUTCDate();
  return m === 12 || (m === 1 && day === 1);
}
// Chỉ bật sau khi trang đã tải trên máy khách, để HTML dựng sẵn luôn giống nhau
export function useFestive() {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(isFestive()); }, []);
  return on;
}

export const FESTIVE_BANNER = {
  festive: true,
  tag: "GIÁNG SINH · NĂM MỚI",
  title: "Nhà Sáng Ấm\nĐón Năm Mới",
  sub: "Đèn chùm, đèn thả, quạt trần đèn cho nhà đón Tết. Bảo hành 1 năm, miễn phí giao nội thành TP. Hồ Chí Minh.",
  badge: "🎄 MÙA LỄ CUỐI NĂM",
};

export function Garland() {
  return <div className="xmas-lights" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i}/>)}</div>;
}

export function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, x = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = 0;
    const resize = () => { w = window.innerWidth; h = window.innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const N = w < 640 ? 18 : 36;
    const flakes = Array.from({ length: N }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.2,
      v: 0.35 + Math.random() * 0.6, d: Math.random() * Math.PI * 2, a: 0.45 + Math.random() * 0.4,
    }));
    const draw = t => {
      const k = last ? Math.min((t - last) / 16.7, 3) : 1; last = t;
      x.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v * k; f.d += 0.01 * k; f.x += Math.sin(f.d) * 0.3 * k;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        x.fillStyle = "rgba(170,198,230," + f.a + ")"; x.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(draw); };
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true"/>;
}
