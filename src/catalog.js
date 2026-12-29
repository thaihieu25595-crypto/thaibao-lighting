// Đọc thông tin từ tên và mô tả sản phẩm để lọc: loại đèn, kích thước, chất liệu, không gian.
// File này không import data.js, để data.js dùng được danh sách không gian khi dựng đường dẫn.

export const typeOf = p => p.name.split(" – ")[0];

// Đèn trang trí luôn đứng đầu mọi danh sách trộn nhiều nhóm (anh Rum dặn 29/12/2026)
export const DECOR_CATS = ["den-trang-tri", "den-tha", "mam-op-tran"];
const decorRank = p => { const i = DECOR_CATS.indexOf(p.category); return i < 0 ? DECOR_CATS.length : 0; };
export const decorFirst = list => [...list].sort((a, b) => decorRank(a) - decorRank(b));

// Kích thước chính (mm): đường kính Ø, hoặc chiều dài L, hoặc chiều ngang W đầu tiên trong mô tả.
// Quạt trần lấy theo sải cánh (mm hoặc inch). Chỉ đọc phần mô tả mẫu chính, bỏ phần "Còn mã/còn cỡ".
export function sizeOf(p) {
  const d = p.desc.split(/Còn (?:mã|cỡ|thêm)|Có thêm cỡ/i)[0];
  const span = d.match(/sải cánh\s*([\d.]+)\s*mm/i);
  if (span) return Number(span[1].replace(/\./g, ""));
  const dia = d.match(/đường kính\s*([\d.]+)\s*mm/i);
  if (dia) return Number(dia[1].replace(/\./g, ""));
  const inch = d.match(/(\d{2})\s*inch/i);
  if (inch) return Math.round(Number(inch[1]) * 25.4);
  const m = d.match(/[ØLWD]\s?(\d{2,4})/);
  return m ? Number(m[1]) : null;
}
// Chiều cao (mm) nếu có, dùng để nhận đèn thông tầng dáng dài
export function heightOf(p) {
  const d = p.desc.split(/Còn (?:mã|cỡ|thêm)|Có thêm cỡ/i)[0];
  const m = d.match(/H\s?(\d{3,4})/);
  return m ? Number(m[1]) : null;
}

export const SIZE_RANGES = [
  { key: "duoi-40", label: "Dưới 40 cm", test: s => s < 400 },
  { key: "40-60", label: "40 – 60 cm", test: s => s >= 400 && s < 600 },
  { key: "60-80", label: "60 – 80 cm", test: s => s >= 600 && s < 800 },
  { key: "80-100", label: "80 cm – 1 m", test: s => s >= 800 && s < 1000 },
  { key: "tren-1m", label: "Từ 1 m trở lên", test: s => s >= 1000 },
];

export const PRICE_RANGES = [
  { key: "duoi-1tr", label: "Dưới 1 triệu", test: v => v < 1e6 },
  { key: "1-3tr", label: "1 – 3 triệu", test: v => v >= 1e6 && v < 3e6 },
  { key: "3-5tr", label: "3 – 5 triệu", test: v => v >= 3e6 && v < 5e6 },
  { key: "5-10tr", label: "5 – 10 triệu", test: v => v >= 5e6 && v < 10e6 },
  { key: "10-20tr", label: "10 – 20 triệu", test: v => v >= 10e6 && v < 20e6 },
  { key: "tren-20tr", label: "Trên 20 triệu", test: v => v >= 20e6 },
];

// Chất liệu theo từ khóa trong tên và mô tả
export const MATERIALS = [
  { key: "pha-le", label: "Pha lê", re: /pha lê/i },
  { key: "dong", label: "Đồng", re: /đồng(?! hồ)|xi vàng/i },
  { key: "go", label: "Gỗ", re: /gỗ/i },
  { key: "thuy-tinh", label: "Thủy tinh, kính", re: /thủy tinh|thuỷ tinh|kính/i },
  { key: "kim-loai", label: "Sắt, inox, nhôm", re: /sắt|inox|nhôm|kim loại/i },
  { key: "nhua", label: "Nhựa", re: /nhựa|ABS/i },
  { key: "vai-tre", label: "Vải, tre, mây", re: /vải|tre |mây/i },
  { key: "da-su", label: "Đá, sứ", re: /đá |đá,|đá\.|sứ|gốm/i },
];
export const materialsOf = p => {
  const t = p.name + " " + p.desc.split(/Còn (?:mã|cỡ|thêm)/i)[0];
  return MATERIALS.filter(m => m.re.test(t)).map(m => m.key);
};

export const SORTS = [
  { key: "", label: "Sắp xếp: mặc định" },
  { key: "gia-tang", label: "Giá thấp đến cao" },
  { key: "gia-giam", label: "Giá cao đến thấp" },
  { key: "moi", label: "Mới về trước" },
];

// Lọc danh sách theo bộ lọc khách chọn
export function applyFilters(list, f) {
  let out = list.filter(p =>
    (!f.type || typeOf(p) === f.type) &&
    (!f.price || PRICE_RANGES.find(r => r.key === f.price)?.test(p.price)) &&
    (!f.size || (sizeOf(p) != null && SIZE_RANGES.find(r => r.key === f.size)?.test(sizeOf(p)))) &&
    (!f.mat || materialsOf(p).includes(f.mat)));
  if (f.sort === "gia-tang") out = [...out].sort((a, b) => a.price - b.price);
  else if (f.sort === "gia-giam") out = [...out].sort((a, b) => b.price - a.price);
  else if (f.sort === "moi") out = [...out].sort((a, b) => b.id - a.id);
  return out;
}

// ===== Chọn theo không gian =====
// Mỗi không gian gom các loại đèn hợp với nó, xếp loại quan trọng lên trước.
const isFan = p => /^Quạt/.test(typeOf(p));
export const SPACES = [
  {
    key: "phong-khach", label: "Phòng khách", icon: "🛋️",
    intro: "Đèn chùm, đèn ốp trần pha lê làm điểm nhấn giữa trần, thêm đèn rọi tranh, đèn đứng và quạt trần đèn cho phòng khách.",
    img: "/products/den-chum-pha-le-tpl8882t800.jpg",
    order: ["Đèn chùm pha lê", "Đèn chùm", "Đèn chùm đồng", "Đèn ốp trần", "Đèn ốp trần đồng", "Quạt trần cánh gỗ", "Quạt trần cánh nhựa", "Quạt trần cánh kim loại", "Quạt trần giấu cánh", "Đèn ốp trần kèm quạt", "Đèn đứng", "Đèn rọi"],
    test: () => true,
  },
  {
    key: "phong-ngu", label: "Phòng ngủ", icon: "🛏️",
    intro: "Đèn ốp trần ánh sáng dịu, đèn bàn đầu giường, đèn gắn tường và quạt sát trần cho phòng ngủ.",
    img: "/products/den-ban-db72.jpg",
    order: ["Đèn ốp trần", "Đèn ốp trần kèm quạt", "Quạt sát trần", "Quạt trần mini", "Quạt trần giấu cánh", "Đèn bàn", "Đèn gắn tường", "Đèn gắn tường đồng", "Đèn đứng"],
    test: p => typeOf(p) !== "Đèn ốp trần" || !/pha lê/i.test(p.desc) || (sizeOf(p) || 0) <= 600,
  },
  {
    key: "bep-ban-an", label: "Bếp, bàn ăn", icon: "🍽️",
    intro: "Đèn thả treo trên bàn ăn, quầy bar và đảo bếp, từ phong cách cafe, Bắc Âu đến đèn thả đồng, thả pha lê.",
    img: "/products/den-tha-tcf50t280.jpg",
    order: ["Đèn thả", "Đèn thả đồng", "Đèn thả pha lê", "Bông đèn thả lẻ", "Đèn chùm"],
    test: p => typeOf(p) !== "Đèn chùm" || (sizeOf(p) || 9999) <= 700,
  },
  {
    key: "thong-tang", label: "Thông tầng, sảnh", icon: "🏛️",
    intro: "Đèn thả thông tầng dáng dài, đèn chùm pha lê cỡ lớn và quạt trần sải cánh rộng cho khoảng thông tầng, sảnh biệt thự.",
    img: "/products/den-tha-thong-tang-tpl207.jpg",
    order: ["Đèn thả thông tầng", "Đèn chùm pha lê", "Đèn chùm", "Đèn chùm đồng", "Quạt trần cánh gỗ", "Quạt trần cánh nhựa", "Quạt trần cánh kim loại"],
    test: p => typeOf(p) === "Đèn thả thông tầng" || (isFan(p) ? (sizeOf(p) || 0) >= 1400 : (sizeOf(p) || 0) >= 900 || (heightOf(p) || 0) >= 1200),
  },
  {
    key: "cau-thang-hanh-lang", label: "Cầu thang, hành lang", icon: "🪜",
    intro: "Đèn âm cầu thang soi bậc, đèn gắn tường và đèn ốp trần nhỏ cho cầu thang, hành lang.",
    img: "/products/den-am-cau-thang-act03.jpg",
    order: ["Đèn âm cầu thang", "Đèn gắn tường", "Đèn gắn tường đồng"],
    test: p => !/ngoài trời/i.test(p.desc),
  },
  {
    key: "san-vuon-cong", label: "Sân vườn, cổng", icon: "🏡",
    intro: "Đèn trụ cổng, đèn cầu sân vườn, đèn gắn tường ngoài trời và đèn pha LED chống nước.",
    img: "/products/den-tru-dt07.jpg",
    order: ["Đèn trụ", "Đèn gắn tường", "Đèn pha"],
    test: p => typeOf(p) !== "Đèn gắn tường" || /ngoài trời/i.test(p.desc),
  },
];
export const SPACE_KEYS = SPACES.map(s => s.key);
export const spacePath = key => "/khong-gian/" + key;

export function spaceItems(space, products) {
  const rank = new Map(space.order.map((t, i) => [t, i]));
  return products
    .filter(p => rank.has(typeOf(p)) && space.test(p))
    .sort((a, b) => rank.get(typeOf(a)) - rank.get(typeOf(b)));
}

// ===== Tab trang chủ =====
// Xếp xen kẽ theo nhóm để tab không toàn một loại
function mix(list, keyOf, n) {
  const groups = new Map();
  for (const p of list) { const k = keyOf(p); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); }
  const out = [], qs = [...groups.values()];
  while (out.length < n && qs.some(q => q.length)) for (const q of qs) if (q.length && out.length < n) out.push(q.shift());
  return out;
}
// Mới về: các mẫu đưa lên web gần nhất (số id lớn nhất)
export const newArrivals = (products, n = 8) =>
  mix(products.filter(p => DECOR_CATS.includes(p.category)).sort((a, b) => b.id - a.id).slice(0, 120), typeOf, n);
// Đang giảm: mẫu dưới 15 triệu tiết kiệm nhiều tiền nhất so với giá niêm yết, xen kẽ các danh mục
export const onSale = (products, n = 8) =>
  mix(products.filter(p => DECOR_CATS.includes(p.category) && p.originalPrice > p.price && p.price <= 15e6).sort((a, b) => (b.originalPrice - b.price) - (a.originalPrice - a.price)), p => p.category, n);

// Bảng thông số trên trang sản phẩm: chỉ lấy những gì mô tả (từ catalogue) có ghi, không tự thêm
export function specsOf(p) {
  const d = String(p.desc || "").split(/Còn (?:mã|cỡ|thêm)|Có thêm cỡ/i)[0];
  const rows = [];
  const uniq = a => [...new Set(a.map(s => s.replace(/\s+/g, " ").trim()))];
  const size = d.match(/(?:Ø|[LWHD])\s?\d[\d.,]*(?:\s*(?:mm|cm))?(?:\s*[x×]\s*(?:Ø|[LWHD])?\s?\d[\d.,]*(?:\s*(?:mm|cm))?)*/);
  const span = d.match(/sải cánh\s*[\d.]+\s*mm|\d{2}\s*inch/i);
  if (size) rows.push(["Kích thước", size[0].replace(/\s*[x×]\s*/g, " x ").replace(/[.,]+$/, "")]);
  else if (span) rows.push(["Kích thước", span[0]]);
  const bulbs = uniq(d.match(/(?:\d+\s*bóng\s*)?(?:E14|E27|E12|G9|G4|GU10|MR16)(?:\s*x\s*\d+)?/gi) || []);
  if (bulbs.length) rows.push(["Bóng đèn", bulbs.join(", ")]);
  const watt = uniq(d.match(/\d+(?:[.,]\d+)?\s*W\b/g) || []);
  if (watt.length) rows.push(["Công suất", watt.join(", ")]);
  const light = [];
  if (/LED/i.test(d)) light.push("LED");
  const mode = d.match(/\d\s*chế độ (?:màu|ánh sáng)|đổi màu/i);
  if (mode) light.push(mode[0]);
  const kel = uniq(d.match(/\d{4}\s*K\b/g) || []);
  if (kel.length) light.push(kel.join(", "));
  const tone = d.match(/ánh sáng (?:vàng|trắng|trung tính)/i);
  if (tone && !kel.length) light.push(tone[0]);
  if (light.length) rows.push(["Ánh sáng", light.join(", ")]);
  const cap = w => w.trim().charAt(0).toUpperCase() + w.trim().slice(1).toLowerCase();
  const mats = [...new Set(MATERIALS.map(m => (p.name + " " + d).match(new RegExp(m.re.source, "gi")) || []).flat().map(w => cap(w.replace(/[,.]$/, ""))))];
  if (mats.length) rows.push(["Chất liệu", mats.join(", ")]);
  const motor = d.match(/động cơ\s+(?:DC|AC)[^.,;]*/i);
  if (motor) rows.push(["Động cơ", motor[0].replace(/^động cơ\s+/i, "")]);
  const ip = d.match(/IP\d{2}/);
  if (ip) rows.push(["Chống nước", ip[0]]);
  if (/chưa gồm bóng/i.test(d)) rows.push(["Ghi chú", "Giá chưa gồm bóng"]);
  return rows;
}
