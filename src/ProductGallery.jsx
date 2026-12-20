import { useState, useEffect } from "react";
import { galleryFor } from "./gallery.js";

export function ProductGallery({ product }) {
  const imgs = galleryFor(product);
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [product.id]);
  const alt = product.name + (product.code ? " " + product.code : "");
  const go = d => setI(n => (n + d + imgs.length) % imgs.length);
  return (
    <div className="pg">
      <div className="modal-img pg-main">
        <img src={imgs[i]} alt={alt + (i ? " - hình " + (i + 1) : "")} width="800" height="800"/>
        {imgs.length > 1 && <>
          <button className="pg-nav pg-prev" aria-label="Hình trước" onClick={() => go(-1)}>‹</button>
          <button className="pg-nav pg-next" aria-label="Hình sau" onClick={() => go(1)}>›</button>
          <span className="pg-count">{i + 1}/{imgs.length}</span>
        </>}
      </div>
      {imgs.length > 1 && <div className="pg-thumbs">
        {imgs.map((u, n) => <button key={u} className={"pg-thumb" + (n === i ? " on" : "")} onClick={() => setI(n)} aria-label={"Xem hình " + (n + 1)}>
          <img src={u} alt="" loading="lazy" width="80" height="80"/>
        </button>)}
      </div>}
    </div>
  );
}
