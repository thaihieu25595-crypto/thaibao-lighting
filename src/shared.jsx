import { createContext, useContext } from "react";
import { fmt, productPath, modelCode } from "./data.js";

export const NavContext = createContext(() => {});
const isPlainClick = e => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

// Link thật (có href) để Google đọc được; bấm vào thì chuyển trang không cần tải lại
export function Link({ to, children, onClick, ...rest }) {
  const navigate = useContext(NavContext);
  return (
    <a href={to} {...rest} onClick={e => {
      onClick?.(e);
      if (isPlainClick(e)) { e.preventDefault(); navigate(to); }
    }}>{children}</a>
  );
}

export const discountOf = p => p.originalPrice && p.originalPrice > p.price
  ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
export const baseName = p => p.code ? p.name.replace(" – " + p.code, "") : p.name;

// Thẻ sản phẩm kiểu kệ hàng: ảnh vuông, nhãn giảm giá, tên, mã, giá bán và giá cũ gạch
export function ProductCard({ p, onAdd }) {
  const navigate = useContext(NavContext);
  const stop = e => e.stopPropagation();
  const off = discountOf(p);
  const multi = p.variants && p.variants.length > 1;
  return (
    <div className="shelf-card" onClick={() => navigate(productPath(p))}>
      <div className="shelf-img">
        <Link to={productPath(p)} className="prod-link" onClick={stop}>
          <img src={p.img} alt={p.name + (p.code ? " " + p.code : "")} loading="lazy" width="800" height="800"/>
        </Link>
        {off > 0 && <span className="shelf-off">-{off}%</span>}
        {p.tag && <span className="shelf-tag">{p.tag}</span>}
        <button className="shelf-add" aria-label={"Thêm " + p.name + " vào giỏ hàng"} title="Thêm vào giỏ hàng"
          onClick={e => { stop(e); if (multi) navigate(productPath(p)); else onAdd(p); }}>🛒</button>
      </div>
      <div className="shelf-body">
        <Link to={productPath(p)} className="prod-link shelf-name" onClick={stop}>{baseName(p)}</Link>
        {p.code && <div className="shelf-code">Mã: {modelCode(p)}{multi && <span className="shelf-sizes"> · {p.variants.length} kích thước</span>}</div>}
        <div className="shelf-price">
          <b>{multi && <small>Từ </small>}{fmt(p.price)}</b>
          {off > 0 && <s>{fmt(p.originalPrice)}</s>}
        </div>
      </div>
    </div>
  );
}
