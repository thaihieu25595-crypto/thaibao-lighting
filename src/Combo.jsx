// Combo đèn trọn bộ căn hộ: khối trên trang chủ và trang /combo-can-ho
import { fmt, productPath, ZALO_URL, HOTLINE_DISPLAY } from "./data.js";
import { COMBOS, COMBO_PERCENT, COMBO_INSTALL, COMBO_PATH } from "./combos.js";
import { Link } from "./shared.jsx";


export function ComboBlock() {
  return (
    <div className="section">
      <div className="section-header"><h2 className="section-title">Combo đèn trọn bộ căn hộ</h2></div>
      <div className="combo-teaser">
        {COMBOS.map(c => (
          <Link key={c.key} to={COMBO_PATH + "#" + c.key} className="combo-tile">
            <span className="combo-tile-imgs">{c.items.slice(0, 3).map(i => <img key={i.p.id} src={i.p.img} alt={i.p.name} loading="lazy"/>)}</span>
            <b>{c.short}</b>
            <span className="combo-tile-old">{fmt(c.total)}</span>
            <span className="combo-tile-price">{fmt(c.price)}</span>
          </Link>
        ))}
      </div>
      <p className="combo-note">Mới nhận nhà? Chọn một combo là đủ đèn cho cả căn, ưu đãi khách hàng thân thiết giảm {COMBO_PERCENT}% so với mua lẻ.</p>
    </div>
  );
}

export function ComboPage({ onAddCombo }) {
  return (
    <div className="section combo-page">
      <div className="shop-crumb"><Link to="/">Trang chủ</Link><span>/</span><h1>Combo đèn trọn bộ căn hộ</h1></div>
      <p className="combo-lead">Đủ đèn cho cả căn hộ mới nhận nhà, chọn sẵn theo diện tích từng phòng. Ưu đãi khách hàng thân thiết: mua cả combo được giảm {COMBO_PERCENT}% so với tổng giá mua lẻ. Muốn đổi mẫu nào, anh/chị nhắn <a href={ZALO_URL} target="_blank" rel="noopener noreferrer">Zalo {HOTLINE_DISPLAY}</a> để cửa hàng tư vấn.</p>
      {COMBOS.map(c => (
        <div key={c.key} id={c.key} className="combo-card">
          <h2>{c.name}</h2>
          <p className="combo-fit">{c.fit}</p>
          <div className="combo-list">
            {c.items.map(i => (
              <Link key={i.p.id + i.room} to={productPath(i.p)} className="combo-row">
                <img src={i.p.img} alt={i.p.name} loading="lazy"/>
                <span className="combo-room">{i.room}</span>
                <span className="combo-name"><small className="combo-room-m">{i.room}</small>{i.p.name}</span>
                <span className="combo-qty">x{i.qty}</span>
                <span className="combo-sum">{fmt(i.p.price * i.qty)}</span>
              </Link>
            ))}
          </div>
          <div className="combo-foot">
            <div><span className="combo-tile-old">Mua lẻ {fmt(c.total)}</span><span className="combo-big">Giá combo {fmt(c.price)}</span><small>{COMBO_INSTALL}</small></div>
            <button className="btn-checkout" onClick={() => onAddCombo(c)}>ĐẶT CẢ COMBO</button>
          </div>
        </div>
      ))}
    </div>
  );
}

