// Các phần mới học từ iphukien.vn: thanh ưu đãi, chọn theo không gian, tab trang chủ, bộ lọc,
// khối clip, Góc ánh sáng, ưu đãi ảnh lắp đặt và hiệu ứng mùa lễ (Giáng sinh, Tết).
import { useState, useEffect, useMemo, useRef } from "react";
import {
  PRODUCTS, LISTING, toListing, PROMOS, VIDEOS, BEST_SELLER_CODES, VOUCHER_PERCENT, fmt, productPath,
  HOTLINE, HOTLINE_DISPLAY, ZALO_URL, FACEBOOK_URL, STORE, REVIEWS, PROJECTS,
} from "./data.js";
import {
  SPACES, spacePath, spaceItems, typeOf, PRICE_RANGES, SIZE_RANGES, MATERIALS, SORTS,
  applyFilters, sizeOf, materialsOf, newArrivals, onSale, specsOf, decorFirst,
} from "./catalog.js";
import { ARTICLES, articlePath, fmtDate } from "./articles.js";
import { Link, ProductCard, baseName } from "./shared.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };

// ===== 1. Thanh ưu đãi đầu trang =====
// Máy tính: hiện đủ các ưu đãi. Điện thoại: mỗi lần một dòng, tự chuyển sau vài giây.
export function PromoBar({ festive, tet }) {
  const list = tet ? [{ icon: "🧧", text: "Sắm đèn đón Tết " + tet.name + ": nhà sáng, xuân sang", to: "/den-trang-tri" }, ...PROMOS]
    : festive ? [{ icon: "🎄", text: "Giáng sinh, Năm mới: chọn đèn cho nhà đón Tết", to: "/den-trang-tri" }, ...PROMOS] : PROMOS;
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => n + 1), 3800);
    return () => clearInterval(t);
  }, []);
  const cur = i % list.length;
  return (
    <div className={"promo-bar" + (tet ? " promo-tet" : festive ? " promo-xmas" : "")}>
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
  const items = useMemo(() => spaceItems(space, LISTING), [space]);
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
const bestSellers = () => decorFirst(toListing(BEST_SELLER_CODES.map(c => PRODUCTS.find(p => p.code === c)).filter(Boolean)));
const TABS = [
  { key: "moi", label: "Mới về", list: () => newArrivals(LISTING) },
  { key: "ban-chay", label: "Bán chạy", list: bestSellers },
  { key: "giam", label: "Đang giảm", list: () => onSale(LISTING) },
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

// ===== 8. Mùa lễ: Giáng sinh (cả tháng 12) và Tết Nguyên Đán (1/1 đến hết mùng 10 Tết) =====
// Tính theo giờ Việt Nam, năm sau tự bật lại, không cần sửa code. Ngày mùng 1 Tết tra theo lịch âm.
const TET_DAYS = { 2027: [2, 6, "Đinh Mùi"], 2028: [1, 26, "Mậu Thân"], 2029: [2, 13, "Kỷ Dậu"], 2030: [2, 3, "Canh Tuất"] };
const DAY = 864e5;
export function seasonOf(d = new Date()) {
  const vn = new Date(d.getTime() + 7 * 3600e3);
  const y = vn.getUTCFullYear(), m = vn.getUTCMonth() + 1;
  if (m === 12) return { kind: "xmas" };
  const t = TET_DAYS[y];
  if (!t) return null;
  const today = Date.UTC(y, m - 1, vn.getUTCDate()), tet = Date.UTC(y, t[0] - 1, t[1]);
  if (today > tet + 9 * DAY) return null; // qua mùng 10 Tết thì trở lại giao diện thường
  return { kind: "tet", year: y, name: t[2], daysLeft: Math.round((tet - today) / DAY) };
}
export function isFestive(d) { return seasonOf(d)?.kind === "xmas"; }
// Chỉ bật sau khi trang đã tải trên máy khách, để HTML dựng sẵn luôn giống nhau
export function useSeason() {
  const [s, setS] = useState(null);
  useEffect(() => { setS(seasonOf()); }, []);
  return s;
}
export function useFestive() { return useSeason()?.kind === "xmas"; }

export function tetBanner(s) {
  const left = s.daysLeft > 0 ? " · CÒN " + s.daysLeft + " NGÀY ĐẾN TẾT" : "";
  return {
    festive: true, tet: true,
    tag: "XUÂN " + s.name.toUpperCase() + " " + s.year + left,
    title: s.daysLeft > 0 ? "Nhà Sáng Đèn\nĐón Xuân Sang" : "An Khang\nThịnh Vượng",
    sub: "Đèn chùm, đèn thả, quạt trần đèn cho nhà đón Tết. Bảo hành 1 năm, miễn phí giao nội thành TP. Hồ Chí Minh.",
    badge: "🧧 CHÚC MỪNG NĂM MỚI " + s.year,
  };
}

// Dải đỏ đầu trang treo đèn lồng nhỏ, có nút tắt hoa rơi
function MiniLantern({ n }) {
  return (
    <svg className="tl-tile" viewBox="0 0 64 30" width="64" height="30" aria-hidden="true" focusable="false">
      <line x1="32" y1="0" x2="32" y2="6" stroke="#f5c451" strokeWidth="1"/>
      <g className="tl-l" style={{ animationDelay: (n % 4) * 0.45 + "s" }}>
        <rect x="28.5" y="5.5" width="7" height="2.4" rx="1" fill="#f5c451"/>
        <ellipse cx="32" cy="14" rx="7.5" ry="6.3" fill="url(#tlg)"/>
        <path d="M32 7.8v12.4M27.6 9.2q-2 4.8 0 9.6M36.4 9.2q2 4.8 0 9.6" stroke="#f5c451" strokeWidth=".7" fill="none" opacity=".8"/>
        <rect x="28.5" y="19.8" width="7" height="2.2" rx="1" fill="#f5c451"/>
        <path d="M32 22v6M30.6 22.5v4.5M33.4 22.5v4.5" stroke="#f5c451" strokeWidth=".8"/>
      </g>
    </svg>
  );
}
export function TetStrip({ petalsOn, onTogglePetals }) {
  return (
    <div className="tet-strip">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="tlg" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ff7a5c"/><stop offset=".55" stopColor="#d62020"/><stop offset="1" stopColor="#8f0f0f"/></radialGradient>
          <radialGradient id="tlb" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ff8a66"/><stop offset=".5" stopColor="#d61f1f"/><stop offset="1" stopColor="#7a0c0c"/></radialGradient>
        </defs>
      </svg>
      <div className="tet-strip-row" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <MiniLantern key={i} n={i}/>)}</div>
      <button className="tet-petal-btn" onClick={onTogglePetals}>{petalsOn ? "🌸 Tắt hoa rơi" : "🌸 Bật hoa rơi"}</button>
    </div>
  );
}
export function usePetals() {
  const [on, setOn] = useState(true);
  useEffect(() => { try { if (localStorage.getItem("tb-petals-off")) setOn(false); } catch { /* bỏ qua */ } }, []);
  const toggle = () => setOn(v => { try { v ? localStorage.setItem("tb-petals-off", "1") : localStorage.removeItem("tb-petals-off"); } catch { /* bỏ qua */ } return !v; });
  return [on, toggle];
}

// Hai đèn lồng lớn đung đưa góc phải banner Tết
export function TetLanterns() {
  const items = [{ right: 26, len: 40, w: 54, d: 0 }, { right: 96, len: 74, w: 42, d: .7 }];
  return (
    <div className="tet-lanterns" aria-hidden="true">
      {items.map((b, i) => {
        const h = b.w * 0.82, cx = b.w / 2, top = b.len, H = top + h + 34;
        return (
          <span key={i} className="tet-lantern" style={{ right: b.right, animationDelay: b.d + "s" }}>
            <svg width={b.w} height={H} viewBox={`0 0 ${b.w} ${H}`}>
              <line x1={cx} y1="0" x2={cx} y2={top} stroke="#e8b84a" strokeWidth="1.2"/>
              <rect x={cx - b.w * .2} y={top - 2} width={b.w * .4} height="6" rx="2" fill="#f2c14e"/>
              <ellipse cx={cx} cy={top + h / 2 + 3} rx={b.w / 2 - 1} ry={h / 2} fill="url(#tlb)"/>
              {[-.6, -.25, .25, .6].map((k, j) => (
                <path key={j} d={`M${cx} ${top + 4} Q${cx + k * b.w} ${top + h / 2 + 3} ${cx} ${top + h + 2}`} stroke="#f2c14e" strokeWidth=".9" fill="none" opacity=".75"/>
              ))}
              <line x1={cx} y1={top + 4} x2={cx} y2={top + h + 2} stroke="#f2c14e" strokeWidth=".9" opacity=".75"/>
              <rect x={cx - b.w * .2} y={top + h} width={b.w * .4} height="6" rx="2" fill="#f2c14e"/>
              <text x={cx} y={top + h / 2 + 3 + b.w * .12} textAnchor="middle" fontSize={b.w * .34} fontWeight="700" fill="#ffe08a">{i ? "Lộc" : "Phúc"}</text>
              <path d={`M${cx} ${top + h + 6}v26M${cx - 4} ${top + h + 7}v22M${cx + 4} ${top + h + 7}v22`} stroke="#e8483a" strokeWidth="1.6"/>
            </svg>
          </span>
        );
      })}
    </div>
  );
}

// Hoa mai vàng, hoa đào hồng và cánh hoa rơi chậm. Ít hoa trên điện thoại, tạm dừng khi chuyển tab,
// không chạy khi máy bật chế độ giảm chuyển động. Không chặn bấm vào sản phẩm.
function blossom(size, petal, core) {
  const c = document.createElement("canvas");
  const s = Math.ceil(size * 2.4 + 4); c.width = c.height = s;
  const x = c.getContext("2d");
  x.translate(s / 2, s / 2);
  x.fillStyle = petal; x.shadowColor = "rgba(120,40,0,.25)"; x.shadowBlur = 2;
  for (let k = 0; k < 5; k++) {
    x.rotate(Math.PI * 2 / 5);
    x.beginPath(); x.ellipse(0, -size * .55, size * .42, size * .6, 0, 0, 6.283); x.fill();
  }
  x.shadowBlur = 0; x.fillStyle = core;
  x.beginPath(); x.arc(0, 0, size * .26, 0, 6.283); x.fill();
  return c;
}
export function Petals() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, x = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = 0;
    const resize = () => { w = window.innerWidth; h = window.innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const N = w < 640 ? 14 : 26;
    const sprites = [blossom(6, "#ffcf3f", "#e8790c"), blossom(8, "#ffc21a", "#d9620a"), blossom(6, "#f9a8c9", "#c2185b"), blossom(8, "#fbb6d0", "#d63384")];
    const PETAL = ["#ffcf3f", "#f9a8c9", "#ffd970", "#fbc4d8"];
    const make = top => {
      const z = .35 + Math.random() * .65;
      return {
        x: Math.random() * w, y: top ? -20 - Math.random() * 60 : Math.random() * h, z,
        v: .35 + z * .7, d: Math.random() * 6.3, a: .55 + z * .4,
        sp: Math.random() < .55 ? sprites[Math.floor(Math.random() * 4)] : null,
        col: PETAL[Math.floor(Math.random() * 4)], r: 2.5 + z * 3,
        rot: Math.random() * 6.3, vr: (Math.random() - .5) * .03, fl: Math.random() * 6.3,
      };
    };
    const items = Array.from({ length: N }, () => make(false)).sort((a, b) => a.z - b.z);
    const draw = t => {
      const k = last ? Math.min((t - last) / 16.7, 3) : 1; last = t;
      const wind = Math.sin(t / 6000) * .4 + .15;
      x.clearRect(0, 0, w, h);
      for (let i = 0; i < items.length; i++) {
        let f = items[i];
        f.y += f.v * k; f.d += .01 * k; f.fl += .05 * k; f.rot += f.vr * k;
        f.x += (Math.sin(f.d) * .5 + wind * f.z) * k;
        if (f.y > h + 20 || f.x < -30 || f.x > w + 30) { f = items[i] = make(true); }
        x.globalAlpha = f.a;
        x.save(); x.translate(f.x, f.y); x.rotate(f.rot);
        if (f.sp) { x.scale(z1(f.z), z1(f.z)); x.drawImage(f.sp, -f.sp.width / 2, -f.sp.height / 2); }
        else { x.scale(1, .45 + .55 * Math.abs(Math.sin(f.fl))); x.fillStyle = f.col; x.beginPath(); x.ellipse(0, 0, f.r * .65, f.r, 0, 0, 6.283); x.fill(); }
        x.restore();
      }
      x.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    const z1 = z => .6 + z * .5;
    raf = requestAnimationFrame(draw);
    const onVis = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(draw); };
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true"/>;
}

export const FESTIVE_BANNER = {
  festive: true,
  tag: "GIÁNG SINH 2026 · NĂM MỚI 2027",
  title: "Nhà Sáng Ấm\nĐón Năm Mới",
  sub: "Đèn chùm, đèn thả, quạt trần đèn cho nhà đón Tết. Bảo hành 1 năm, miễn phí giao nội thành TP. Hồ Chí Minh.",
  badge: "🎄 MERRY CHRISTMAS",
};

// Màu bóng đèn trên dây: vàng ấm, đỏ, xanh ngọc, xanh lá, trắng ấm
const BULB_COLORS = ["#FFD166", "#FF4D4F", "#38BDF8", "#34D399", "#FFF4D6"];

// Gradient dùng chung cho quầng sáng bóng đèn và quả châu (khai báo một lần)
export function XmasDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {BULB_COLORS.map((c, i) => (
          <radialGradient key={i} id={"xg" + i}>
            <stop offset="0" stopColor={c} stopOpacity=".85"/>
            <stop offset="1" stopColor={c} stopOpacity="0"/>
          </radialGradient>
        ))}
        {[["#ff6b6b", "#b91c1c"], ["#ffe08a", "#b7791f"], ["#7dd3fc", "#1d4ed8"], ["#86efac", "#15803d"]].map(([a, b], i) => (
          <radialGradient key={i} id={"xb" + i} cx=".35" cy=".3" r=".75">
            <stop offset="0" stopColor="#fff" stopOpacity=".95"/>
            <stop offset=".18" stopColor={a}/>
            <stop offset="1" stopColor={b}/>
          </radialGradient>
        ))}
      </defs>
    </svg>
  );
}

// Dây đèn: mỗi đoạn 80px là một nhịp dây võng với 2 bóng đèn nhấp nháy lệch nhịp
function GarlandTile({ n }) {
  const bulb = (x, k, delay) => {
    const c = (n * 2 + k) % BULB_COLORS.length;
    return (
      <g className="gb" style={{ animationDelay: delay + "s" }}>
        <circle cx={x} cy="19" r="10" fill={"url(#xg" + c + ")"} className="gb-glow"/>
        <rect x={x - 1.8} y="9.5" width="3.6" height="3.2" rx=".8" fill="#2f3b2f"/>
        <ellipse cx={x} cy="17.5" rx="3.3" ry="4.8" fill={BULB_COLORS[c]}/>
        <ellipse cx={x - 1} cy="16" rx=".9" ry="1.6" fill="#fff" opacity=".7"/>
      </g>
    );
  };
  return (
    <svg className="gl-tile" viewBox="0 0 80 30" width="80" height="30" aria-hidden="true" focusable="false">
      <path d="M0 3 Q20 17 40 3 Q60 17 80 3" fill="none" stroke="#24402c" strokeWidth="1.6"/>
      {bulb(20, 0, (n % 5) * 0.37)}
      {bulb(60, 1, ((n + 2) % 5) * 0.41)}
    </svg>
  );
}
export function Garland({ strip }) {
  return (
    <div className={strip ? "xmas-strip" : "xmas-lights"} aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => <GarlandTile key={i} n={i}/>)}
    </div>
  );
}

// Quả châu treo lủng lẳng góc phải banner
export function Baubles() {
  const items = [
    { right: 22, len: 46, size: 34, c: 0, d: 0 },
    { right: 70, len: 86, size: 26, c: 1, d: .6 },
    { right: 112, len: 30, size: 22, c: 2, d: 1.2 },
    { right: 150, len: 64, size: 28, c: 3, d: .3 },
  ];
  return (
    <div className="xmas-baubles" aria-hidden="true">
      {items.map((b, i) => (
        <span key={i} className={"bauble bauble-" + i} style={{ right: b.right, animationDelay: b.d + "s" }}>
          <svg width={b.size} height={b.len + b.size} viewBox={`0 0 ${b.size} ${b.len + b.size}`}>
            <line x1={b.size / 2} y1="0" x2={b.size / 2} y2={b.len} stroke="#d9c38a" strokeWidth="1"/>
            <rect x={b.size / 2 - 4} y={b.len - 2} width="8" height="6" rx="1.5" fill="#c9a24a"/>
            <circle cx={b.size / 2} cy={b.len + b.size / 2 + 2} r={b.size / 2 - 2} fill={"url(#xb" + b.c + ")"}/>
          </svg>
        </span>
      ))}
    </div>
  );
}

// Sao lấp lánh và sao băng trên slide Giáng sinh
const STAR_SPOTS = [[62, 18, 14, 0], [74, 40, 9, .8], [88, 22, 11, 1.6], [56, 62, 8, 2.1], [82, 70, 12, .4], [94, 48, 7, 1.2], [68, 82, 9, 2.6], [46, 30, 7, 1.9]];
export function Sparkles() {
  return (
    <div className="xmas-sparkles" aria-hidden="true">
      {STAR_SPOTS.map(([x, y, s, d], i) => (
        <svg key={i} className="xs-star" style={{ left: x + "%", top: y + "%", width: s * 2, height: s * 2, animationDelay: d + "s" }} viewBox="0 0 20 20">
          <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill="#FFE7A3"/>
        </svg>
      ))}
      <i className="xs-meteor"/>
    </div>
  );
}

// Lời chúc hiện một lần mỗi phiên, tự ẩn sau vài giây
export function XmasGreeting({ tet }) {
  const [show, setShow] = useState(false);
  const key = tet ? "tb-tet-hi" : "tb-xmas-hi";
  useEffect(() => {
    let t;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch { /* bỏ qua */ }
    const t0 = setTimeout(() => { setShow(true); t = setTimeout(() => setShow(false), 7000); }, 1500);
    return () => { clearTimeout(t0); clearTimeout(t); };
  }, [key]);
  if (!show) return null;
  if (tet) return (
    <div className="xmas-hi tet-hi" role="status">
      <span className="xmas-hi-ico" aria-hidden="true">🧧</span>
      <span><b>Chúc mừng năm mới {tet.year}!</b> Thái Bảo Lighting chúc quý khách năm {tet.name} an khang, nhà nhà sáng đèn.</span>
      <button onClick={() => setShow(false)} aria-label="Đóng lời chúc">✕</button>
    </div>
  );
  return (
    <div className="xmas-hi" role="status">
      <span className="xmas-hi-ico" aria-hidden="true">🎄</span>
      <span><b>Giáng sinh an lành!</b> Thái Bảo Lighting chúc nhà nhà sáng đèn, năm mới đủ đầy.</span>
      <button onClick={() => setShow(false)} aria-label="Đóng lời chúc">✕</button>
    </div>
  );
}

// Tuyết rơi 3 lớp xa gần: lớp xa hạt nhỏ, mờ, rơi chậm; lớp gần hạt to, có bông tuyết 6 cánh xoay nhẹ.
// Gió đổi hướng chậm. Tạm dừng khi khách chuyển tab, không chạy khi máy bật chế độ giảm chuyển động.
function crystal(size) {
  const c = document.createElement("canvas");
  const s = Math.ceil(size * 2 + 4); c.width = c.height = s;
  const x = c.getContext("2d");
  x.translate(s / 2, s / 2);
  x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = Math.max(1, size / 7); x.lineCap = "round";
  x.shadowColor = "rgba(120,160,210,.9)"; x.shadowBlur = 2;
  for (let k = 0; k < 6; k++) {
    x.rotate(Math.PI / 3);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -size);
    x.moveTo(0, -size * .55); x.lineTo(size * .28, -size * .78);
    x.moveTo(0, -size * .55); x.lineTo(-size * .28, -size * .78);
    x.stroke();
  }
  return c;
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
    const N = w < 640 ? 42 : 85;
    const sprites = [crystal(5), crystal(7), crystal(9)];
    const make = top => {
      const z = Math.random();
      return {
        x: Math.random() * w, y: top ? -10 - Math.random() * 40 : Math.random() * h, z,
        r: .8 + z * 2.4, v: .25 + z * 1.05, d: Math.random() * 6.3, a: .35 + z * .5,
        tw: Math.random() < .3 ? Math.random() * 6.3 : null,
        sp: z > .72 && Math.random() < .45 ? sprites[Math.floor(Math.random() * 3)] : null,
        rot: Math.random() * 6.3, vr: (Math.random() - .5) * .02,
      };
    };
    const flakes = Array.from({ length: N }, () => make(false)).sort((a, b) => a.z - b.z);
    const draw = t => {
      const k = last ? Math.min((t - last) / 16.7, 3) : 1; last = t;
      const wind = Math.sin(t / 5200) * .45 + Math.sin(t / 2300) * .15;
      x.clearRect(0, 0, w, h);
      for (let i = 0; i < flakes.length; i++) {
        let f = flakes[i];
        f.y += f.v * k; f.d += .012 * k; f.x += (Math.sin(f.d) * .35 + wind * (.4 + f.z)) * k; f.rot += f.vr * k;
        if (f.y > h + 12 || f.x < -20 || f.x > w + 20) { f = flakes[i] = Object.assign(make(true), { z: f.z }); }
        let a = f.a;
        if (f.tw != null) { f.tw += .06 * k; a *= .55 + .45 * Math.abs(Math.sin(f.tw)); }
        x.globalAlpha = a;
        if (f.sp) {
          x.save(); x.translate(f.x, f.y); x.rotate(f.rot);
          x.drawImage(f.sp, -f.sp.width / 2, -f.sp.height / 2); x.restore();
        } else {
          x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283);
          x.fillStyle = f.z > .5 ? "#ffffff" : "#d6e6f8"; x.shadowColor = "rgba(110,150,200,.55)"; x.shadowBlur = f.z > .5 ? 3 : 0;
          x.fill(); x.shadowBlur = 0;
        }
      }
      x.globalAlpha = 1;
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

// Bảng thông số sản phẩm
export function SpecTable({ product }) {
  const rows = [["Mã sản phẩm", product.code], ...specsOf(product), ["Bảo hành", "1 năm, đổi mới 7 ngày nếu lỗi nhà sản xuất"]].filter(r => r[1]);
  return (
    <table className="spec-table"><tbody>
      {rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
    </tbody></table>
  );
}

// Địa chỉ cửa hàng và bản đồ. Chỉ hiện khi đã điền STORE.address trong data.js
const mapLink = () => STORE.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(STORE.address);
export function StoreAddress({ map }) {
  if (!STORE.address) return null;
  return (
    <div className="store-addr">
      <div className="store-addr-line">📍 <b>{STORE.address}</b></div>
      <a className="store-addr-go" href={mapLink()} target="_blank" rel="noopener noreferrer">Chỉ đường trên Google Maps →</a>
      {map && <iframe className="store-map" title={"Bản đồ " + STORE.address} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        src={"https://www.google.com/maps?q=" + encodeURIComponent(STORE.address) + "&output=embed"}/>}
    </div>
  );
}

// Khách nói gì và ảnh công trình đã lắp. Chỉ dùng đánh giá, ảnh thật của khách; danh sách trống thì không hiện
export function TrustSection({ limit }) {
  const reviews = limit ? REVIEWS.slice(0, limit) : REVIEWS;
  if (!reviews.length && !PROJECTS.length) return null;
  return (
    <div className="section trust">
      {reviews.length > 0 && <>
        <div className="section-header"><h2 className="section-title">Khách hàng nói gì</h2></div>
        <div className="review-grid">{reviews.map((r, i) => (
          <figure className="review-card" key={i}>
            {r.img && <img src={r.img} alt={"Ảnh lắp đặt của " + r.name} loading="lazy"/>}
            <blockquote>{r.text}</blockquote>
            <figcaption><b>{r.name}</b>{r.place && <span> · {r.place}</span>}{r.product && <small>{r.product}</small>}</figcaption>
          </figure>))}
        </div>
      </>}
      {PROJECTS.length > 0 && <>
        <div className="section-header"><h2 className="section-title">Công trình đã lắp</h2></div>
        <div className="project-grid">{PROJECTS.map((p, i) => (
          <figure className="project-card" key={i}>
            <img src={p.img} alt={p.title || "Công trình đã lắp"} loading="lazy"/>
            {(p.title || p.product) && <figcaption><b>{p.title}</b>{p.product && <small>{p.product}</small>}</figcaption>}
          </figure>))}
        </div>
      </>}
    </div>
  );
}
