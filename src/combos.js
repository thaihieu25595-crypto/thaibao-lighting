// Combo đèn trọn bộ cho căn hộ mới nhận nhà. Mỗi dòng: mã sản phẩm trên web, số lượng, phòng.
// Giá combo = tổng giá web giảm COMBO_PERCENT%, làm tròn xuống 10.000₫ (anh Rum chốt giảm 5% cho mọi khách, 29/12/2026).
// Muốn đổi mẫu thì sửa mã ở đây, giá tự tính lại.
import { PRODUCTS } from "./data.js";

export const COMBO_PATH = "/combo-can-ho";
export const COMBO_VOUCHER_KEY = "tb_combo_voucher";
export const COMBO_PERCENT = 5;
export const COMBO_VOUCHER = "COMBO5";
export const COMBO_INSTALL = "Có thợ lắp đặt nội thành TP. Hồ Chí Minh, phí lắp nhân viên báo qua Zalo.";

const RAW = [
  {
    key: "2pn-tiet-kiem", name: "Combo căn hộ 2 phòng ngủ – Tiết kiệm", short: "2PN Tiết kiệm",
    fit: "Căn 60–75m²: phòng khách khoảng 18m², 2 phòng ngủ, 2 nhà tắm, ban công.",
    items: [
      ["OPLH90", 1, "Phòng khách"],
      ["EC-DL-9SS-T118-DM", 6, "Phòng khách và hành lang"],
      ["THD1618N4", 1, "Bàn ăn"],
      ["EC-DL-12SS-T138-DM", 4, "Bếp"],
      ["OT103", 1, "Phòng ngủ 1"],
      ["OT104", 1, "Phòng ngủ 2"],
      ["EC-ONL-12-T170-T-T/D", 3, "2 nhà tắm và ban công"],
    ],
  },
  {
    key: "2pn-cao-cap", name: "Combo căn hộ 2 phòng ngủ – Cao cấp", short: "2PN Cao cấp",
    fit: "Căn 65–80m², phòng khách dùng đèn ốp trần pha lê, phòng ngủ đèn LED hiện đại.",
    items: [
      ["OTPL6373", 1, "Phòng khách"],
      ["DDL-10SS-T120-DM", 6, "Phòng khách và hành lang"],
      ["TTK113T6", 1, "Bàn ăn"],
      ["DDL-15SS-T140-DM", 4, "Bếp"],
      ["OT1099T3 Vàng", 1, "Phòng ngủ 1"],
      ["OTA8877", 1, "Phòng ngủ 2"],
      ["ONL-12SS-T150-V/TT/T-T/D", 3, "2 nhà tắm và ban công"],
    ],
  },
  {
    key: "3pn", name: "Combo căn hộ 3 phòng ngủ", short: "3PN",
    fit: "Căn 85–100m²: phòng khách khoảng 25m² dùng đèn chùm và âm trần xung quanh, 3 phòng ngủ đèn ốp trần kèm quạt.",
    items: [
      ["TTK9001T6", 1, "Phòng khách"],
      ["DDL-10SS-T120-DM", 9, "Phòng khách và hành lang"],
      ["THD1618N4", 1, "Bàn ăn"],
      ["DDL-15SS-T140-DM", 4, "Bếp"],
      ["OTA44V", 1, "Phòng ngủ 1"],
      ["OTA42T", 1, "Phòng ngủ 2"],
      ["OTA43T", 1, "Phòng ngủ 3"],
      ["ONL-12SS-T150-V/TT/T-T/D", 3, "2 nhà tắm và ban công"],
    ],
  },
];

export const COMBOS = RAW.map(c => {
  const items = c.items.map(([code, qty, room]) => {
    const p = PRODUCTS.find(x => x.code === code);
    if (!p) throw new Error("Combo: không thấy mã " + code);
    return { p, qty, room };
  });
  const total = items.reduce((s, i) => s + i.p.price * i.qty, 0);
  const price = Math.floor(total * (100 - COMBO_PERCENT) / 100 / 10000) * 10000;
  return { ...c, items, total, price };
});

// Thêm cả combo vào giỏ và ghi sẵn mã giảm để trang đặt hàng điền vào ô Mã ưu đãi
export function comboToCart(c, setCart) {
  setCart(prev => {
    let next = [...prev];
    c.items.forEach(({ p, qty }) => {
      const ex = next.find(i => i.id === p.id);
      next = ex ? next.map(i => i.id === p.id ? { ...i, qty: i.qty + qty } : i) : [...next, { ...p, qty }];
    });
    return next;
  });
  try { sessionStorage.setItem(COMBO_VOUCHER_KEY, COMBO_VOUCHER); } catch { /* bỏ qua */ }
}

export const comboCss = `
.combo-teaser{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;}
.combo-tile{display:flex;flex-direction:column;gap:4px;background:#fff;border:1px solid #e3e8ef;border-radius:12px;padding:12px;text-decoration:none;color:var(--text);}
.combo-tile-imgs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:6px;}
.combo-tile-imgs img{width:100%;aspect-ratio:1;object-fit:contain;background:#fafafa;border-radius:6px;}
.combo-tile b{font-family:'Montserrat',sans-serif;color:var(--blue);}
.combo-tile-old{text-decoration:line-through;color:#888;font-size:13px;margin-right:8px;}
.combo-tile-price,.combo-big{color:var(--red);font-weight:700;font-size:17px;}
.combo-note,.combo-lead,.combo-fit{color:#555;margin:10px 0;line-height:1.5;}
.combo-card{background:#fff;border:1px solid #e3e8ef;border-radius:12px;padding:16px;margin:16px 0;scroll-margin-top:90px;}
.combo-card h2{font-family:'Montserrat',sans-serif;font-size:18px;color:var(--blue);}
.combo-row{display:grid;grid-template-columns:56px 1.2fr 2fr 40px 110px;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #f0f0f0;text-decoration:none;color:var(--text);font-size:14px;}
.combo-row img{width:56px;height:56px;object-fit:contain;background:#fafafa;border-radius:6px;}
.combo-room{color:#666;}
.combo-room-m{display:none;color:#666;}
.combo-sum{text-align:right;font-weight:500;}
.combo-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;flex-wrap:wrap;}
.combo-foot small{display:block;color:#666;margin-top:4px;}
.combo-foot .btn-checkout{width:auto;padding:12px 22px;}
@media(max-width:700px){.combo-teaser{grid-template-columns:1fr;}.combo-row{grid-template-columns:48px 1fr 34px 90px;}.combo-room{display:none;}.combo-room-m{display:block;}.combo-row img{width:48px;height:48px;}}
`;
