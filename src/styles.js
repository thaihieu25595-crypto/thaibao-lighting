export const css = `
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Montserrat:wght@600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{--blue:#0D5EAF;--blue-dark:#0A4A8F;--blue-light:#2196F3;--cyan:#00B4D8;--red:#E53935;--text:#1a1a2a;--muted:#666;--border:#e0e0e0;--bg:#f5f5f5;--white:#fff;}
body{font-family:'Roboto',sans-serif;background:var(--bg);color:var(--text);}
.topbar{background:var(--blue-dark);color:#fff;padding:6px 20px;display:flex;align-items:center;justify-content:space-between;font-size:12px;}
.topbar a{color:#fff;text-decoration:none;margin-left:12px;opacity:.85;}
.topbar a:hover{opacity:1;}
.header{background:#fff;padding:12px 20px;display:flex;align-items:center;gap:16px;box-shadow:0 2px 8px rgba(0,0,0,.08);position:sticky;top:0;z-index:200;}
.logo{display:flex;align-items:center;gap:10px;cursor:pointer;flex-shrink:0;}
.logo-pic{display:block;height:56px;width:auto;}
.search-wrap{flex:1;display:flex;max-width:600px;}
.search-wrap input{flex:1;border:2px solid var(--blue);border-right:none;padding:10px 16px;font-size:14px;outline:none;border-radius:4px 0 0 4px;font-family:inherit;}
.search-btn{background:var(--blue);color:#fff;border:none;padding:10px 20px;cursor:pointer;font-size:16px;border-radius:0 4px 4px 0;}
.hotline-btn{background:var(--cyan);color:#fff;border:none;padding:10px 20px;border-radius:30px;cursor:pointer;font-weight:700;font-size:13px;white-space:nowrap;display:flex;align-items:center;gap:8px;text-decoration:none;}
.cart-btn{position:relative;background:transparent;border:2px solid var(--blue);color:var(--blue);padding:9px 18px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:500;display:flex;align-items:center;gap:7px;font-family:inherit;transition:all .2s;}
.cart-btn:hover{background:var(--blue);color:#fff;}
.cart-badge{position:absolute;top:-8px;right:-8px;background:var(--red);color:#fff;border-radius:50%;width:19px;height:19px;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;}
.navbar{background:var(--blue);position:sticky;top:76px;z-index:199;}
.nav-inner{display:flex;align-items:center;overflow-x:auto;scrollbar-width:none;}
.nav-inner::-webkit-scrollbar{display:none;}
.nav-item{color:#fff;padding:13px 16px;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background .2s;border:none;background:none;font-family:inherit;}
.nav-item:hover,.nav-item.active{background:var(--blue-dark);}
.banner-wrap{position:relative;overflow:hidden;height:340px;}
.banner-slide{position:absolute;inset:0;display:flex;align-items:center;opacity:0;transition:opacity .6s;pointer-events:none;}
.banner-slide.active{opacity:1;pointer-events:auto;}
.banner-bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:brightness(.45);}
.banner-content{position:relative;z-index:2;padding:0 60px;max-width:600px;}
.banner-badge{display:inline-block;background:var(--red);color:#fff;font-size:11px;font-weight:700;padding:5px 14px;border-radius:3px;letter-spacing:.08em;margin-bottom:12px;}
.banner-tag{font-size:12px;letter-spacing:.2em;color:#90E0EF;text-transform:uppercase;margin-bottom:8px;}
.banner-title{font-family:'Montserrat',sans-serif;font-size:clamp(28px,4vw,52px);font-weight:800;color:#fff;line-height:1.1;white-space:pre-line;margin-bottom:12px;}
.banner-sub{font-size:14px;color:rgba(255,255,255,.8);line-height:1.6;margin-bottom:22px;}
.banner-btns{display:flex;gap:12px;}
.bbtn-p{background:var(--red);color:#fff;border:none;padding:12px 28px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;border-radius:4px;cursor:pointer;}
.bbtn-s{background:transparent;border:2px solid #fff;color:#fff;padding:12px 24px;font-family:inherit;font-size:13px;border-radius:4px;cursor:pointer;}
.banner-dots{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:7px;z-index:5;}
.bdot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.4);cursor:pointer;border:none;transition:all .2s;}
.bdot.on{background:#fff;width:22px;border-radius:4px;}
.benefits{background:#fff;padding:18px 20px;display:flex;gap:14px;flex-wrap:wrap;}
.benefit-item{flex:1;min-width:200px;background:var(--blue);color:#fff;border-radius:40px;padding:14px 24px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:all .2s;}
.benefit-item:hover{background:var(--blue-dark);}
.benefit-text strong{font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;display:block;text-transform:uppercase;}
.benefit-text span{font-size:11px;opacity:.85;margin-top:2px;display:block;}
.section{padding:24px 20px;}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;}
.section-title{font-family:'Montserrat',sans-serif;font-size:20px;font-weight:800;color:var(--blue);text-transform:uppercase;position:relative;padding-left:14px;}
.section-title::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:4px;height:80%;background:var(--red);border-radius:2px;}
.see-all{color:var(--blue);font-size:13px;border:1px solid var(--blue);padding:5px 14px;border-radius:3px;cursor:pointer;background:none;font-family:inherit;transition:all .2s;}
.see-all:hover{background:var(--blue);color:#fff;}
.cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;}
.cat-card{background:#fff;border:1px solid var(--border);border-radius:8px;overflow:hidden;cursor:pointer;transition:all .25s;display:flex;flex-direction:column;}
.cat-card:hover{border-color:var(--blue);box-shadow:0 4px 16px rgba(13,94,175,.15);transform:translateY(-3px);}
.cat-card-img{height:130px;overflow:hidden;background:#f9f9f9;}
.cat-card-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s;}
.cat-card:hover .cat-card-img img{transform:scale(1.06);}
.cat-card-body{padding:10px 12px;flex:1;display:flex;flex-direction:column;justify-content:space-between;}
.cat-card-name{font-size:12px;font-weight:600;color:var(--text);line-height:1.4;margin-bottom:6px;}
.cat-card-btn{background:var(--blue);color:#fff;border:none;padding:7px;border-radius:4px;font-size:11px;font-weight:600;cursor:pointer;font-family:inherit;width:100%;letter-spacing:.04em;}
.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;}
.prod-card{background:#fff;border:1px solid var(--border);border-radius:8px;overflow:hidden;cursor:pointer;transition:all .25s;position:relative;}
.prod-card:hover{border-color:var(--blue);box-shadow:0 6px 20px rgba(0,0,0,.12);transform:translateY(-3px);}
.prod-img{height:200px;overflow:hidden;background:#f9f9f9;}
.prod-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s;}
.prod-card:hover .prod-img img{transform:scale(1.06);}
.prod-tag{position:absolute;top:10px;left:10px;background:var(--red);color:#fff;font-size:10px;font-weight:700;padding:3px 9px;border-radius:3px;text-transform:uppercase;}
.prod-body{padding:12px 14px;}
.prod-name{font-size:14px;font-weight:600;color:var(--text);margin-bottom:6px;line-height:1.4;}
.prod-desc{font-size:12px;color:var(--muted);margin-bottom:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.5;}
.prod-price{display:flex;align-items:baseline;gap:8px;margin-bottom:12px;}
.price-main{font-family:'Montserrat',sans-serif;font-size:18px;font-weight:700;color:var(--red);}
.price-orig{font-size:12px;color:var(--muted);text-decoration:line-through;}
.prod-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;}
.btn-cart{background:transparent;border:1.5px solid var(--blue);color:var(--blue);padding:8px 6px;font-size:11px;font-weight:600;cursor:pointer;border-radius:4px;font-family:inherit;transition:all .2s;}
.btn-cart:hover{background:var(--blue);color:#fff;}
.btn-buy{background:var(--red);border:none;color:#fff;padding:8px 6px;font-size:11px;font-weight:600;cursor:pointer;border-radius:4px;font-family:inherit;}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:400;}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);background:#fff;z-index:500;display:flex;flex-direction:column;box-shadow:-8px 0 32px rgba(0,0,0,.18);}
.drawer-head{padding:18px 20px;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:space-between;}
.drawer-title{font-family:'Montserrat',sans-serif;font-size:18px;font-weight:700;}
.drawer-close{background:none;border:none;color:#fff;font-size:22px;cursor:pointer;}
.drawer-body{flex:1;overflow-y:auto;padding:16px 20px;}
.cart-empty{text-align:center;padding:50px 0;color:var(--muted);}
.cart-item{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--border);}
.cart-item-img{width:70px;height:70px;object-fit:cover;border-radius:6px;border:1px solid var(--border);}
.cart-item-name{font-size:13px;font-weight:600;color:var(--text);margin-bottom:4px;}
.cart-item-price{font-family:'Montserrat',sans-serif;font-size:15px;font-weight:700;color:var(--red);}
.cart-qty{display:flex;align-items:center;gap:8px;margin-top:7px;}
.qbtn{width:26px;height:26px;background:var(--bg);border:1px solid var(--border);color:var(--text);cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:4px;}
.qnum{font-size:13px;font-weight:600;min-width:22px;text-align:center;}
.rem-btn{background:none;border:none;color:#ccc;cursor:pointer;font-size:18px;margin-left:auto;}
.drawer-foot{padding:16px 20px;border-top:1px solid var(--border);background:#fafafa;}
.cart-row{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin-bottom:6px;}
.cart-row.total{font-size:16px;font-weight:700;color:var(--text);padding-top:8px;border-top:2px solid var(--border);margin-top:4px;}
.cart-ship-note{font-size:12px;color:var(--muted);margin-top:6px;line-height:1.5;}
.cart-row.total .val{color:var(--red);font-family:'Montserrat',sans-serif;font-size:20px;}
.btn-checkout{width:100%;background:var(--red);color:#fff;border:none;padding:14px;font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;border-radius:6px;cursor:pointer;margin-bottom:9px;}
.btn-continue{width:100%;background:transparent;border:2px solid var(--blue);color:var(--blue);padding:11px;font-family:inherit;font-size:13px;font-weight:600;border-radius:6px;cursor:pointer;}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:600;display:flex;align-items:center;justify-content:center;padding:16px;}
.modal{background:#fff;border-radius:12px;max-width:820px;width:100%;max-height:90vh;overflow-y:auto;position:relative;}
.modal-close{position:absolute;top:12px;right:12px;z-index:10;background:#f5f5f5;border:none;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;color:var(--muted);}
.modal-grid{display:grid;grid-template-columns:1fr 1fr;}
.modal-img{height:380px;overflow:hidden;border-radius:12px 0 0 12px;}
.modal-img img{width:100%;height:100%;object-fit:cover;}
.modal-info{padding:28px 24px;display:flex;flex-direction:column;}
.modal-tag{display:inline-block;background:var(--red);color:#fff;font-size:10px;font-weight:700;padding:3px 10px;border-radius:3px;margin-bottom:10px;text-transform:uppercase;}
.modal-name{font-family:'Montserrat',sans-serif;font-size:22px;font-weight:800;color:var(--text);margin-bottom:10px;line-height:1.2;}
.modal-price{display:flex;align-items:baseline;gap:10px;margin-bottom:14px;}
.modal-price .mn{font-family:'Montserrat',sans-serif;font-size:28px;font-weight:700;color:var(--red);}
.modal-price .mo{font-size:13px;color:var(--muted);text-decoration:line-through;}
.modal-desc{font-size:14px;line-height:1.7;color:var(--muted);margin-bottom:12px;}
.spec-table{width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:18px;}
.spec-table th,.spec-table td{border:1px solid #e5e7eb;padding:7px 10px;text-align:left;vertical-align:top;}
.spec-table th{width:38%;background:#f6f8fb;font-weight:600;color:var(--text);}
.modal-store{margin-top:12px;font-size:13px;color:var(--muted);}
.modal-store a{color:var(--blue);font-weight:600;}
.shop-intro{font-size:14px;line-height:1.65;color:var(--muted);margin:-8px 0 18px;max-width:900px;}
.shop-intro a{color:var(--blue);font-weight:600;}
.quote-lead{font-size:14px;line-height:1.7;margin-bottom:12px;}
.quote-points{padding-left:18px;font-size:14px;line-height:1.9;}
.contact-form select{width:100%;border:1.5px solid var(--border);border-radius:6px;padding:11px 14px;font-size:13px;font-family:inherit;margin-bottom:12px;background:#fff;}
.store-addr{margin-top:6px;font-size:14px;}
.store-addr-line{color:var(--text);}
.store-addr-go{display:inline-block;margin-top:4px;color:var(--blue);font-weight:600;font-size:13px;}
.store-map{width:100%;height:260px;border:0;border-radius:10px;margin-top:10px;}
.review-grid,.project-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;}
.review-card,.project-card{margin:0;background:#fff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;}
.review-card img,.project-card img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;}
.review-card blockquote{margin:0;padding:12px 14px 6px;font-size:14px;line-height:1.6;}
.review-card figcaption,.project-card figcaption{padding:6px 14px 12px;font-size:13px;}
.review-card small,.project-card small{display:block;color:var(--muted);}
.modal-qty{display:flex;align-items:center;gap:12px;margin-bottom:18px;}
.modal-qty label{font-size:13px;font-weight:600;}
.modal-add{flex:1;background:var(--blue);color:#fff;border:none;padding:13px;border-radius:6px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;cursor:pointer;}
.modal-contact{font-size:12px;color:var(--muted);text-align:center;margin-top:10px;}
.modal-contact a{color:var(--blue);font-weight:600;}
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--blue);color:#fff;padding:12px 24px;border-radius:6px;font-size:14px;font-weight:500;z-index:999;box-shadow:0 4px 20px rgba(0,0,0,.3);animation:tup .3s ease;}
@keyframes tup{from{opacity:0;transform:translateX(-50%) translateY(12px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
.footer{background:var(--blue-dark);color:#fff;padding:36px 20px 18px;}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:28px;margin-bottom:28px;}
.footer h4{font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-bottom:14px;padding-bottom:8px;border-bottom:2px solid var(--cyan);}
.footer p,.footer li{font-size:13px;opacity:.8;line-height:1.8;}
.footer ul{list-style:none;}
.footer-logo{background:#fff;border-radius:10px;padding:12px 16px;display:inline-block;margin-bottom:12px;}
.footer-logo img{display:block;width:180px;height:auto;}
.footer-bottom{border-top:1px solid rgba(255,255,255,.15);padding-top:14px;text-align:center;font-size:12px;opacity:.6;}
.about-page,.contact-page{max-width:900px;margin:0 auto;padding:40px 20px;}
.about-hero{background:var(--blue);color:#fff;border-radius:12px;padding:40px;margin-bottom:32px;text-align:center;}
.about-hero h1{font-family:'Montserrat',sans-serif;font-size:36px;font-weight:800;margin-bottom:12px;}
.about-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:32px;}
.about-card{background:#fff;border-radius:10px;padding:24px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,.06);}
.about-card .icon{font-size:40px;margin-bottom:12px;}
.about-card h3{font-family:'Montserrat',sans-serif;font-size:16px;font-weight:700;color:var(--blue);margin-bottom:8px;}
.about-card p{font-size:13px;color:var(--muted);line-height:1.6;}
.about-section{background:#fff;border-radius:10px;padding:28px;margin-bottom:20px;}
.about-section h2{font-family:'Montserrat',sans-serif;font-size:20px;font-weight:700;color:var(--blue);margin-bottom:16px;}
.about-section p{font-size:14px;color:var(--muted);line-height:1.8;margin-bottom:10px;}
.guide-steps{padding-left:22px;font-size:14px;color:var(--muted);line-height:1.8;}
.guide-steps li{margin-bottom:8px;}
.about-section a{color:var(--blue);font-weight:600;}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;}
.contact-box{background:#fff;border-radius:10px;padding:28px;box-shadow:0 2px 10px rgba(0,0,0,.06);}
.contact-box h2{font-family:'Montserrat',sans-serif;font-size:20px;font-weight:700;color:var(--blue);margin-bottom:20px;}
.contact-item{display:flex;gap:14px;margin-bottom:18px;align-items:flex-start;}
.contact-icon{font-size:22px;flex-shrink:0;}
.contact-label{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:3px;}
.contact-value{font-size:15px;font-weight:600;color:var(--text);}
.contact-form input,.contact-form textarea{width:100%;border:1.5px solid var(--border);border-radius:6px;padding:11px 14px;font-size:13px;font-family:inherit;margin-bottom:12px;outline:none;}
.contact-form textarea{height:100px;resize:none;}
.contact-hp{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;opacity:0;}
.contact-err{color:#b91c1c;font-size:13px;margin:-4px 0 12px;line-height:1.5;}
.contact-err a{color:#b91c1c;font-weight:700;}
.contact-sent{background:#ecfdf5;color:#065f46;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;}
.contact-submit:disabled{opacity:.7;cursor:default;}
.contact-submit{width:100%;background:var(--blue);color:#fff;border:none;padding:13px;border-radius:6px;font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;cursor:pointer;}

.pdf-overlay{position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:700;display:flex;align-items:center;justify-content:center;padding:16px;}
.pdf-modal{background:#fff;border-radius:10px;width:100%;max-width:960px;height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.5);}
.pdf-header{background:var(--blue);color:#fff;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}
.pdf-title{font-family:'Montserrat',sans-serif;font-size:15px;font-weight:700;flex:1;margin-right:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pdf-actions{display:flex;gap:8px;flex-shrink:0;}
.pdf-btn{background:rgba(255,255,255,.2);color:#fff;border:none;padding:7px 14px;border-radius:5px;cursor:pointer;font-size:12px;font-weight:600;transition:background .2s;font-family:inherit;}
.pdf-btn:hover{background:rgba(255,255,255,.35);}
.pdf-close{background:rgba(255,255,255,.2);color:#fff;border:none;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;transition:background .2s;}
.pdf-close:hover{background:rgba(255,255,255,.4);}
.pdf-frame{flex:1;border:none;width:100%;}
@media(max-width:640px){.pdf-modal{height:95vh;border-radius:8px;}.pdf-title{font-size:12px;}}
@media(max-width:900px){.footer-grid{grid-template-columns:1fr 1fr;}.about-grid{grid-template-columns:1fr 1fr;}.contact-grid{grid-template-columns:1fr;}.modal-grid{grid-template-columns:1fr;}.modal-img{border-radius:12px 12px 0 0;height:250px;}}
@media(max-width:640px){.header{flex-wrap:wrap;padding:10px 12px;gap:10px;}.logo-pic{height:44px;}.search-wrap{order:3;max-width:100%;width:100%;}.navbar{top:0;}.banner-wrap{height:260px;}.banner-content{padding:0 20px;}.banner-title{font-size:24px;}.benefits{flex-direction:column;}.prod-grid{grid-template-columns:1fr 1fr;}.cat-grid{grid-template-columns:1fr 1fr;}.footer-grid{grid-template-columns:1fr;}.about-grid{grid-template-columns:1fr;}}
a{color:inherit;}
.nav-item{text-decoration:none;display:inline-block;}
.prod-link{color:inherit;text-decoration:none;display:block;}
.logo{text-decoration:none;}
.footer a{color:#fff;text-decoration:none;}
.footer a:hover{text-decoration:underline;}
.product-page{max-width:1000px;margin:0 auto;padding:20px;}
.breadcrumb{font-size:13px;color:var(--muted);margin-bottom:14px;}
.breadcrumb a{color:var(--blue);text-decoration:none;}
.product-card{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.06);margin-bottom:28px;}
.product-card .modal-img{border-radius:0;}
.product-card h1.modal-name{font-size:24px;}
.btn-zalo{display:block;text-align:center;background:#0068FF;color:#fff;border:none;padding:13px;border-radius:6px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;margin-top:10px;}
.notfound{text-align:center;padding:70px 20px;}
.notfound h1{font-family:'Montserrat',sans-serif;color:var(--blue);margin-bottom:12px;}
.float-chat{position:fixed;right:16px;bottom:20px;z-index:300;display:flex;flex-direction:column;gap:12px;}
.float-btn{position:relative;width:58px;height:58px;border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Montserrat',sans-serif;font-weight:800;font-size:14px;text-decoration:none;}
.float-zalo{background:#0068FF;box-shadow:0 4px 14px rgba(0,104,255,.45);}
.float-zalo::before{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid #0068FF;animation:zpulse 1.8s ease-out infinite;}
.float-ai{border:none;cursor:pointer;background:linear-gradient(135deg,var(--blue-light),var(--blue-dark));box-shadow:0 4px 14px rgba(13,94,175,.45);}
.float-ai-dot{position:absolute;top:4px;right:4px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #fff;}
.cb-panel{position:fixed;right:16px;bottom:20px;z-index:2;width:380px;height:min(620px,calc(100vh - 40px));background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.25);display:flex;flex-direction:column;overflow:hidden;font-family:'Roboto',sans-serif;color:var(--text);}
.cb-head{background:#10233F;color:#fff;display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px;}
.cb-ava{width:44px;height:44px;flex-shrink:0;border-radius:50%;background:#fff;border:2px solid #E0B44C;display:flex;align-items:center;justify-content:center;font-size:22px;}
.cb-ava-sm{width:30px;height:30px;font-size:15px;border-width:1.5px;align-self:flex-end;}
.cb-title{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}
.cb-title strong{font-family:'Montserrat',sans-serif;font-size:16px;font-weight:700;}
.cb-title span{font-size:12px;opacity:.85;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.cb-online{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;flex-shrink:0;}
.cb-icon{background:none;border:none;color:#fff;font-size:18px;width:36px;height:36px;border-radius:50%;cursor:pointer;}
.cb-icon:hover{background:rgba(255,255,255,.12);}
.cb-body{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px;background:#fff;}
.cb-info{align-self:center;text-align:center;background:#f1f3f6;color:#5b6472;font-size:12px;line-height:1.6;padding:8px 14px;border-radius:12px;}
.cb-row{display:flex;gap:8px;align-items:flex-end;}
.cb-me{justify-content:flex-end;}
.cb-msg{max-width:82%;display:flex;flex-direction:column;gap:6px;}
.cb-bubble{white-space:pre-line;font-size:14px;line-height:1.55;padding:10px 13px;border-radius:14px;background:#f3f5f8;border:1px solid #e5e8ee;word-break:break-word;}
.cb-me .cb-bubble{background:var(--blue);color:#fff;border-color:var(--blue);max-width:82%;}
.cb-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0 38px;}
.cb-chip{background:#fff;border:1.5px solid #10233F;color:#10233F;border-radius:20px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;}
.cb-chip:hover{background:#10233F;color:#fff;}
.cb-prods{display:flex;flex-direction:column;gap:6px;}
.cb-prod{display:flex;gap:10px;align-items:center;text-decoration:none;color:var(--text);border:1px solid #e5e8ee;border-radius:10px;padding:6px;background:#fff;}
.cb-prod:hover{border-color:var(--blue);}
.cb-prod img{width:44px;height:44px;object-fit:cover;border-radius:6px;flex-shrink:0;}
.cb-prod span{display:flex;flex-direction:column;font-size:13px;min-width:0;}
.cb-prod b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.cb-prod em{font-style:normal;color:var(--red);font-weight:700;}
.cb-act{align-self:flex-start;text-decoration:none;font-size:13px;font-weight:600;color:var(--blue);border:1.5px solid var(--blue);border-radius:20px;padding:6px 12px;}
.cb-act-zalo{background:#0068FF;border-color:#0068FF;color:#fff;}
.cb-typing{display:flex;gap:4px;align-items:center;}
.cb-typing i{width:7px;height:7px;border-radius:50%;background:#9aa3af;animation:cbdot 1.2s infinite;}
.cb-typing i:nth-child(2){animation-delay:.2s;}.cb-typing i:nth-child(3){animation-delay:.4s;}
@keyframes cbdot{0%,60%,100%{opacity:.3;transform:translateY(0);}30%{opacity:1;transform:translateY(-3px);}}
.cb-foot{border-top:1px solid #e5e8ee;padding:10px 12px 12px;background:#fff;}
.cb-staff{text-align:center;font-size:13px;color:#5b6472;margin-bottom:8px;}
.cb-staff a{color:#10233F;font-weight:600;text-decoration:underline;text-underline-offset:3px;}
.cb-form{display:flex;gap:8px;}
.cb-form input{flex:1;min-width:0;border:2px solid #cfd6e0;border-radius:12px;padding:11px 12px;font-size:16px;font-family:inherit;outline:none;background:#f7f8fa;}
.cb-form input:focus{border-color:var(--blue-light);background:#fff;}
.cb-form button{background:#10233F;color:#fff;border:none;border-radius:12px;padding:0 18px;font-weight:700;font-size:15px;cursor:pointer;font-family:inherit;}
.cb-form button:disabled{opacity:.5;cursor:default;}
@media(max-width:640px){.cb-panel{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0;}}
@keyframes zpulse{from{transform:scale(1);opacity:.8;}to{transform:scale(1.5);opacity:0;}}
@media(max-width:900px){.product-card .modal-img{height:280px;}}
@media(prefers-reduced-motion:reduce){.float-zalo::before{animation:none;}}
/* ===== Trang danh mục dạng kệ hàng ===== */
.shop{max-width:1320px;margin:0 auto;}
.shop-top{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 16px;margin-bottom:20px;}
.shop-crumb{display:flex;align-items:baseline;gap:8px;font-family:'Montserrat',sans-serif;text-transform:uppercase;}
.shop-crumb a{color:#888;text-decoration:none;font-size:17px;font-weight:600;}
.shop-crumb a:hover{color:var(--blue);}
.shop-crumb span{color:#bbb;font-size:17px;}
.shop-crumb h1{font-size:18px;font-weight:800;color:var(--text);}
.shop-count{font-size:14px;color:var(--text);}
.shop-layout{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:28px;align-items:start;}
.shop-empty{text-align:center;padding:50px;color:var(--muted);background:#fff;}
.shelf-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 18px;}
.shop-main{min-width:0;}
.shelf-card{background:#fff;border:1px solid #ececec;border-radius:10px;overflow:hidden;cursor:pointer;min-width:0;display:flex;flex-direction:column;transition:box-shadow .2s,border-color .2s;}
.shelf-card:hover{border-color:var(--blue);box-shadow:0 6px 18px rgba(0,0,0,.1);}
.shelf-img{position:relative;aspect-ratio:1/1;background:#f4f4f4;overflow:hidden;}
.shelf-img a,.shelf-img img{display:block;width:100%;height:100%;}
.shelf-img img{object-fit:cover;transition:transform .4s;}
.shelf-card:hover .shelf-img img{transform:scale(1.04);}
.shelf-off{position:absolute;top:8px;left:8px;background:var(--red);color:#fff;font-size:12px;font-weight:700;padding:3px 7px;border-radius:4px;line-height:1.2;pointer-events:none;}
.shelf-tag{position:absolute;top:8px;right:8px;background:rgba(13,94,175,.92);color:#fff;font-size:10px;font-weight:700;padding:3px 8px;border-radius:3px;text-transform:uppercase;pointer-events:none;}
.shelf-add{position:absolute;right:8px;bottom:8px;width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.95);font-size:16px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .2s;}
.shelf-add:hover{transform:scale(1.1);}
.shelf-body{padding:10px 12px 12px;display:flex;flex-direction:column;flex:1;}
.shelf-name{font-size:15px;font-weight:500;line-height:1.35;color:var(--text);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.7em;}
.shelf-name:hover{color:var(--blue);}
.shelf-code{font-size:12px;color:#888;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.shelf-price{margin-top:auto;padding-top:6px;display:flex;flex-direction:column;gap:1px;}
.shelf-price b{font-size:16px;font-weight:700;color:var(--red);}
.shelf-price s{font-size:12px;color:#999;}
.shelf-more{text-align:center;margin-top:28px;}
.shelf-more-note{font-size:13px;color:var(--muted);margin-bottom:10px;}
.shelf-more button{background:#fff;border:1.5px solid var(--blue);color:var(--blue);padding:12px 28px;border-radius:24px;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;}
.shelf-more button:hover{background:var(--blue);color:#fff;}
.home-shelf{padding-bottom:4px;}
.home-shelf .section-title{font-size:18px;}
.modal-code{display:block;font-family:'Roboto',sans-serif;font-size:14px;font-weight:400;color:var(--muted);margin-top:6px;}
.shop-side-title{font-family:'Montserrat',sans-serif;font-size:15px;font-weight:800;text-transform:uppercase;color:var(--text);padding-bottom:12px;margin-bottom:4px;border-bottom:3px solid var(--border);position:relative;}
.shop-side-title::after{content:'';position:absolute;left:0;bottom:-3px;width:40px;height:3px;background:var(--red);}
.shop-side ul{list-style:none;}
.shop-side li{border-bottom:1px solid var(--border);}
.shop-side li a{display:flex;justify-content:space-between;gap:8px;padding:11px 0;font-size:14px;color:#555;text-decoration:none;}
.shop-side li a span{color:#aaa;font-size:12px;}
.shop-side li a:hover,.shop-side li a.on{color:var(--blue);font-weight:700;}
@media(max-width:1100px){.shelf-grid{grid-template-columns:repeat(3,minmax(0,1fr));}.home-shelf .shelf-card:nth-child(4){display:none;}}
@media(max-width:640px){.home-shelf .shelf-card:nth-child(4){display:flex;}}
@media(max-width:860px){.shop-layout{grid-template-columns:minmax(0,1fr);gap:16px;}.shop-side{order:-1;}.shop-side-title{display:none;}
.shop-side ul{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch;scrollbar-width:none;}
.shop-side ul::-webkit-scrollbar{display:none;}
.shop-side li{border:none;flex:0 0 auto;}
.shop-side li a{padding:8px 14px;border:1px solid var(--border);border-radius:20px;background:#fff;font-size:13px;white-space:nowrap;}
.shop-side li a.on{background:var(--blue);border-color:var(--blue);color:#fff;}
.shop-side li a.on span{color:#dfe9f5;}}
@media(max-width:640px){
.topbar{display:none;}
.header{position:static;flex-wrap:wrap;padding:8px 12px;gap:8px;box-shadow:none;}
.logo{margin-right:auto;}.logo-pic{height:40px;}
.hb-text{display:none;}
.hotline-btn,.cart-btn{width:42px;height:42px;padding:0;border-radius:50%;justify-content:center;font-size:18px;}
.cart-btn{border-width:1.5px;}
.search-wrap{order:3;max-width:100%;width:100%;}
.search-wrap input{padding:9px 12px;font-size:16px;}
.navbar{top:0;}
.nav-item{padding:12px 13px;}
.banner-wrap{height:210px;}.banner-sub{display:none;}.banner-badge{margin-bottom:8px;}
.benefits{padding:10px 12px;gap:8px;}
.benefit-item{min-width:0;flex:1 1 100%;padding:8px 16px;gap:10px;}
.benefit-item>span{font-size:24px!important;}
.benefit-text strong{font-size:12px;}
.section{padding:16px 10px;}
.section-header{margin-bottom:12px;gap:10px;}
.home-shelf .section-title{font-size:15px;}
.see-all{white-space:nowrap;font-size:12px;padding:5px 10px;}
.section.shop{padding:14px 10px;}
.shop-top{margin-bottom:12px;}
.shop-crumb a,.shop-crumb span{display:none;}
.shop-crumb h1{font-size:17px;}
.shop-count{font-size:13px;color:var(--muted);}
.shop-side{display:none;}
.shelf-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}
.shelf-card{border-radius:8px;}
.shelf-off{top:6px;left:6px;font-size:11px;padding:2px 6px;}
.shelf-add{width:32px;height:32px;font-size:14px;right:6px;bottom:6px;}
.shelf-body{padding:8px 9px 10px;}
.shelf-name{font-size:14px;}
.shelf-code{font-size:11px;}
.shelf-price b{font-size:15px;}
.shelf-price s{font-size:11px;}
.shelf-more button{width:100%;}
.float-chat{right:10px;bottom:14px;gap:10px;}
.float-btn{width:48px;height:48px;font-size:12px;}
.product-page{padding:12px 10px;}
.product-card .modal-img,.modal-img{height:auto;aspect-ratio:1/1;background:#f4f4f4;}
.modal-img img{object-fit:contain;}
.modal-info{padding:18px 16px;}
.product-card h1.modal-name{font-size:20px;}
.modal-price .mn{font-size:24px;}
}
/* ===== Mua hàng ===== */
.buy-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.modal-buy{background:var(--red);color:#fff;border:none;padding:13px;border-radius:6px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:700;cursor:pointer;}
.buy-bar{display:none;}
.co-page{max-width:1100px;margin:0 auto;padding:20px;}
.co-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start;}
.co-title{font-family:'Montserrat',sans-serif;font-size:22px;font-weight:800;color:var(--blue);margin-bottom:14px;}
.co-box{background:#fff;border-radius:10px;padding:18px;margin-bottom:14px;box-shadow:0 1px 6px rgba(0,0,0,.05);}
.co-box h2{font-family:'Montserrat',sans-serif;font-size:15px;font-weight:700;margin-bottom:12px;}
.co-side{position:sticky;top:130px;}
.co-item{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--border);}
.co-item:first-of-type{border-top:none;padding-top:0;}
.co-item img{width:64px;height:64px;object-fit:cover;border-radius:6px;flex-shrink:0;background:#f4f4f4;}
.co-item-info{flex:1;min-width:0;}
.co-item-name{font-size:14px;font-weight:500;text-decoration:none;color:var(--text);display:block;}
.co-item-price{color:var(--red);font-weight:700;font-size:14px;margin-top:2px;}
.co-qty{display:flex;align-items:center;gap:8px;margin-top:6px;}
.co-qty .qbtn{width:32px;height:32px;font-size:16px;}
.co-field{display:block;margin-bottom:12px;}
.co-field span{display:block;font-size:13px;font-weight:500;margin-bottom:5px;}
.co-field input,.co-field select,.co-field textarea{width:100%;border:1.5px solid var(--border);border-radius:8px;padding:11px 12px;font-size:16px;font-family:inherit;background:#fff;outline:none;}
.co-field input:focus,.co-field select:focus,.co-field textarea:focus{border-color:var(--blue);}
.co-field textarea{height:80px;resize:vertical;}
.co-field select:disabled{background:#f5f5f5;color:#999;}
.co-hint{display:block;font-size:12px;color:#15803d;margin-top:4px;font-style:normal;}
.co-field em{display:block;color:var(--red);font-size:12px;font-style:normal;margin-top:4px;}
.co-radio{display:flex;gap:10px;align-items:flex-start;border:1.5px solid var(--blue);border-radius:8px;padding:12px;background:#f3f8fd;}
.co-radio input{margin-top:3px;accent-color:var(--blue);}
.co-radio small{display:block;color:var(--muted);font-size:12px;margin-top:2px;}
.co-radio+.co-radio{margin-top:8px;}
.co-radio{cursor:pointer;}
.co-radio.co-off{border-color:#e5e7eb;background:#fff;}
.co-row{display:flex;justify-content:space-between;gap:12px;font-size:14px;color:var(--muted);margin-bottom:8px;}
.co-row span:last-child{text-align:right;}
.co-total{border-top:1px solid var(--border);padding-top:10px;color:var(--text);font-weight:600;}
.co-total b{color:var(--red);font-size:20px;}
.co-note{font-size:12px;color:var(--muted);line-height:1.5;margin-top:10px;}
.co-note a{color:var(--blue);font-weight:600;}
.co-btn{display:block;width:100%;text-align:center;border:none;border-radius:8px;padding:14px;font-family:'Montserrat',sans-serif;font-size:14px;font-weight:700;cursor:pointer;text-decoration:none;margin-top:10px;}
.co-main{background:var(--red);color:#fff;}
.co-zalo{background:#0068FF;color:#fff;}
.co-sms{background:#fff;color:var(--blue);border:1.5px solid var(--blue);}
.co-call{background:#fff;color:var(--text);border:1.5px solid var(--border);}
.co-bar{display:none;}
.co-done,.co-empty{max-width:520px;margin:10px auto;text-align:center;padding:26px 20px;}
.co-done h1,.co-empty h1{font-family:'Montserrat',sans-serif;font-size:20px;color:var(--blue);margin:10px 0 8px;}
.co-done p,.co-empty p{font-size:14px;color:var(--muted);line-height:1.6;margin-bottom:6px;}
.co-done-icon{width:56px;height:56px;border-radius:50%;background:#22c55e;color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center;margin:0 auto;}
.co-label{text-align:left;font-size:13px;font-weight:600;margin:18px 0 6px;}
.co-text{text-align:left;white-space:pre-wrap;font-family:inherit;font-size:13px;line-height:1.6;background:#f6f7f9;border-radius:8px;padding:12px;user-select:all;}
.co-link{background:none;border:none;color:var(--blue);font-size:14px;margin-top:16px;cursor:pointer;font-family:inherit;}
@media(max-width:860px){.co-grid{grid-template-columns:1fr;}.co-side{position:static;}}
@media(max-width:640px){
.co-page{padding:12px 10px 90px;}
.co-title{font-size:19px;}
.co-box{padding:14px;}
.co-side .co-main{display:none;}
.co-bar{display:flex;align-items:center;gap:12px;position:fixed;left:0;right:0;bottom:0;z-index:250;background:#fff;padding:10px 12px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -3px 12px rgba(0,0,0,.1);}
.co-bar div{flex:1;display:flex;flex-direction:column;}
.co-bar small{font-size:11px;color:var(--muted);}
.co-bar b{color:var(--red);font-size:18px;}
.co-bar .co-btn{width:auto;margin:0;padding:13px 26px;}
.product-page{padding-bottom:84px;}
.buy-btns{display:none;}
.buy-bar{display:flex;align-items:center;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:250;background:#fff;padding:10px 12px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -3px 12px rgba(0,0,0,.1);}
.buy-bar-price{flex:1;display:flex;flex-direction:column;min-width:0;}
.buy-bar-price b{color:var(--red);font-size:17px;}
.buy-bar-price s{color:#999;font-size:11px;}
.buy-bar-add{width:46px;height:46px;border-radius:8px;border:1.5px solid var(--blue);background:#fff;font-size:18px;cursor:pointer;}
.buy-bar-buy{height:46px;padding:0 24px;border-radius:8px;border:none;background:var(--red);color:#fff;font-family:'Montserrat',sans-serif;font-weight:700;font-size:14px;cursor:pointer;}
.float-chat.lift{bottom:84px;}
.toast{bottom:90px;}
}
.co-warn-icon{width:56px;height:56px;border-radius:50%;background:#F59E0B;color:#fff;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto;}
.co-done h1{color:#B45309;}
.co-warn{background:#FFF7E6;border:1px solid #F5C26B;border-radius:8px;padding:12px;color:#7a4a00!important;text-align:left;}
.co-steps{text-align:left;font-size:14px;line-height:1.7;margin:12px 0 4px 20px;color:var(--text);}
.co-big{font-size:16px;padding:16px;}
.co-deposit{margin-top:12px;border-top:1px dashed var(--border);padding-top:12px;text-align:left;}
.co-deposit .co-row b{color:var(--red);}
.co-bank{background:#f3f8fd;border-radius:8px;padding:10px 12px;font-size:14px;line-height:1.8;}
.co-qr{display:block;width:100%;max-width:240px;height:auto;margin:4px auto 10px;border-radius:10px;}
.co-bank-row{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid #e1ebf6;}
.co-bank-row span{color:var(--muted);font-size:13px;min-width:92px;}
.co-bank-row b{flex:1;font-size:14px;word-break:break-all;}
.co-copy{background:#fff;border:1px solid var(--blue);color:var(--blue);border-radius:14px;padding:4px 10px;font-size:12px;font-family:inherit;cursor:pointer;flex-shrink:0;}
.co-copied{background:#ecfdf3;border:1px solid #86efac;color:#166534;border-radius:8px;padding:10px 12px;font-size:14px;text-align:left;margin-top:10px;}
.co-how{background:#f0f9ff;border:1px solid #bae6fd;font-size:14px;}
.co-how ol{margin:8px 0 12px 18px;padding:0;line-height:1.6;}
.co-how .co-btn{margin:0;}
.co-proof{margin-top:14px;}
.co-proof-title{font-weight:600;font-size:14px;margin-bottom:8px;}
.co-proof-title small{font-weight:400;color:var(--muted);}
.co-proof-pick{display:block;border:2px dashed #93c5fd;background:#f8fbff;color:#1d4ed8;border-radius:8px;padding:16px;text-align:center;font-weight:600;cursor:pointer;}
.co-proof-has{display:flex;gap:12px;align-items:center;}
.co-proof-has img{width:84px;height:84px;object-fit:cover;border-radius:8px;border:1px solid #e5e7eb;}
.co-proof-has div{display:flex;flex-direction:column;gap:6px;align-items:flex-start;}
.co-proof-has .co-copy{cursor:pointer;}
.co-sent h1{color:#15803d;}
.co-sent-imgs{display:flex;gap:10px;justify-content:center;margin:14px 0 4px;}
.co-sent-imgs img{width:46%;max-height:300px;object-fit:contain;object-position:top;border:1px solid #e5e7eb;border-radius:8px;background:#f6f7f9;}
.co-ready{background:#16a34a;}
@media(max-width:640px){
.co-bar-ready .co-btn{padding:10px 14px;line-height:1.3;max-width:62%;font-size:13px;}
}

/* ===== Thanh ưu đãi đầu trang ===== */
.promo-bar{background:var(--blue-dark);color:#fff;display:flex;align-items:center;gap:16px;padding:0 20px;height:34px;font-size:12.5px;}
.promo-xmas{background:linear-gradient(90deg,#8b1a1a 0%,#0A4A8F 55%);}
.promo-list{position:relative;flex:1;min-width:0;height:100%;overflow:hidden;}
.promo-item{position:absolute;inset:0;display:flex;align-items:center;gap:6px;color:#fff;text-decoration:none;white-space:nowrap;opacity:0;transform:translateY(10px);transition:opacity .45s,transform .45s;pointer-events:none;}
.promo-item.on{opacity:1;transform:none;pointer-events:auto;}
.promo-item:hover{text-decoration:underline;}
.promo-contact{flex-shrink:0;}
.promo-contact a{color:#fff;text-decoration:none;margin-left:14px;opacity:.85;}
.promo-contact a:hover{opacity:1;}
.sr-only{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
/* ===== Chọn theo không gian ===== */
.space-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;}
.space-tile{background:#fff;border:1px solid #ececec;border-radius:12px;overflow:hidden;text-decoration:none;color:var(--text);display:flex;flex-direction:column;transition:border-color .2s,box-shadow .2s;}
.space-tile:hover{border-color:var(--blue);box-shadow:0 6px 18px rgba(0,0,0,.1);}
.space-img{display:block;aspect-ratio:1/1;background:#f4f4f4;overflow:hidden;}
.space-img img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .4s;}
.space-tile:hover .space-img img{transform:scale(1.05);}
.space-name{padding:10px 6px;text-align:center;font-family:'Montserrat',sans-serif;font-weight:700;font-size:14px;line-height:1.3;}
.space-intro{font-size:14px;color:var(--muted);line-height:1.6;margin:-8px 0 14px;max-width:820px;}
.space-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-bottom:16px;padding-bottom:2px;}
.space-chips::-webkit-scrollbar{display:none;}
.space-chips a{flex:0 0 auto;padding:8px 14px;border:1px solid var(--border);border-radius:20px;background:#fff;font-size:13px;color:#444;text-decoration:none;white-space:nowrap;}
.space-chips a.on{background:var(--blue);border-color:var(--blue);color:#fff;font-weight:600;}
/* ===== Tab trang chủ ===== */
.tabs-head{display:flex;gap:4px;margin-bottom:16px;overflow-x:auto;scrollbar-width:none;border-bottom:2px solid var(--border);}
.tabs-head::-webkit-scrollbar{display:none;}
.tab-btn{background:none;border:none;border-bottom:3px solid transparent;margin-bottom:-2px;font-family:'Montserrat',sans-serif;font-weight:800;font-size:17px;color:#9a9a9a;padding:10px 18px;cursor:pointer;text-transform:uppercase;white-space:nowrap;}
.tab-btn.on{color:var(--blue);border-bottom-color:var(--red);}
/* ===== Bộ lọc ===== */
.filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:16px;}
.flt-title{font-size:13px;font-weight:600;color:var(--muted);}
.flt{display:block;flex:0 0 auto;}
.flt select{appearance:none;-webkit-appearance:none;border:1.5px solid var(--border);border-radius:20px;padding:8px 30px 8px 14px;font-size:14px;font-family:inherit;color:var(--text);cursor:pointer;max-width:230px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23666'/%3E%3C/svg%3E") no-repeat right 12px center;}
.flt.on select{border-color:var(--blue);background-color:#eef5fc;color:var(--blue);font-weight:600;}
.flt-sort{margin-left:auto;}
.flt-clear{flex:0 0 auto;background:none;border:none;color:var(--red);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;padding:6px 4px;}
.flt-result{font-size:13px;color:var(--muted);margin:-6px 0 12px;}
.shop-empty a{color:var(--blue);font-weight:600;}
/* ===== Xem clip, chọn hàng ===== */
.vid-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(220px,250px);gap:14px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory;}
.vid-card{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #ececec;scroll-snap-align:start;display:flex;flex-direction:column;}
.vid-frame{aspect-ratio:9/16;background:#000;}
.vid-frame video,.vid-frame iframe{display:block;width:100%;height:100%;border:0;object-fit:cover;}
.vid-title{font-size:13px;font-weight:600;padding:8px 10px 0;line-height:1.4;}
.vid-prod{display:flex;align-items:center;gap:8px;padding:8px 10px;margin-top:auto;}
.vid-prod-link{display:flex;gap:8px;align-items:center;flex:1;min-width:0;text-decoration:none;color:var(--text);}
.vid-prod img{width:44px;height:44px;object-fit:cover;border-radius:6px;flex-shrink:0;background:#f4f4f4;}
.vid-prod span{display:flex;flex-direction:column;min-width:0;font-size:13px;}
.vid-prod b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.vid-prod em{font-style:normal;color:var(--red);font-weight:700;}
.vid-prod button{width:36px;height:36px;flex-shrink:0;border-radius:50%;border:1.5px solid var(--blue);background:#fff;cursor:pointer;}
.vid-empty{display:flex;gap:18px;align-items:center;background:linear-gradient(135deg,#10233F,#0D5EAF);color:#fff;border-radius:14px;padding:22px 24px;}
.vid-empty-icon{width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0;padding-left:4px;}
.vid-empty b{font-family:'Montserrat',sans-serif;font-size:17px;display:block;margin-bottom:6px;}
.vid-empty p{font-size:14px;opacity:.9;line-height:1.6;margin-bottom:14px;max-width:680px;}
.vid-empty-btns{display:flex;gap:10px;flex-wrap:wrap;}
.vid-btn{background:#fff;color:#10233F;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:22px;}
.vid-btn-zalo{background:#0068FF;color:#fff;}
/* ===== Góc ánh sáng ===== */
.post-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;}
.post-card{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #ececec;text-decoration:none;color:var(--text);display:flex;flex-direction:column;transition:border-color .2s,box-shadow .2s;}
.post-card:hover{border-color:var(--blue);box-shadow:0 6px 18px rgba(0,0,0,.08);}
.post-img{display:block;aspect-ratio:16/10;background:#f4f4f4;overflow:hidden;}
.post-img img{display:block;width:100%;height:100%;object-fit:contain;}
.post-body{padding:12px 14px 16px;display:flex;flex-direction:column;gap:6px;}
.post-date{font-size:12px;color:#999;}
.post-title{font-family:'Montserrat',sans-serif;font-weight:700;font-size:15px;line-height:1.4;}
.post-short{font-size:13px;color:var(--muted);line-height:1.55;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;}
.blog-page{max-width:900px;margin:0 auto;padding:30px 20px;}
.post{background:#fff;border-radius:12px;padding:28px 32px;}
.post h1{font-family:'Montserrat',sans-serif;font-size:26px;line-height:1.3;margin-bottom:8px;}
.post-meta{font-size:13px;color:#999;margin-bottom:18px;}
.post-cover{display:block;width:100%;max-width:400px;height:auto;margin:0 auto 22px;border-radius:10px;background:#f4f4f4;}
.post p{font-size:16px;line-height:1.8;color:#333;margin-bottom:14px;}
.post h2{font-family:'Montserrat',sans-serif;font-size:19px;color:var(--blue);margin:26px 0 10px;line-height:1.35;}
.post ul{padding-left:22px;margin-bottom:14px;}
.post li{font-size:16px;line-height:1.75;color:#333;margin-bottom:6px;}
.post-tip{background:#fff8e6;border-left:4px solid #E0B44C;padding:12px 16px;border-radius:6px;font-size:15px;line-height:1.7;margin:18px 0;color:#5b4300;}
.post-tip b{display:block;margin-bottom:2px;}
.post-links{border-top:1px solid var(--border);margin-top:24px;padding-top:16px;display:flex;flex-direction:column;gap:8px;font-size:15px;}
.post-links a{color:var(--blue);font-weight:600;text-decoration:none;}
.post-cta{margin-top:20px;background:#f3f8fd;border-radius:10px;padding:14px 16px;font-size:15px;line-height:1.7;}
.post-cta a{color:var(--blue);font-weight:700;}
/* ===== Ưu đãi ảnh lắp đặt ===== */
.voucher-card{display:flex;align-items:center;gap:16px;background:linear-gradient(120deg,#fff4e5,#ffe9d9);border:1.5px dashed #f59e0b;border-radius:14px;padding:16px 20px;text-decoration:none;color:var(--text);}
.voucher-pct{font-family:'Montserrat',sans-serif;font-weight:800;font-size:30px;color:var(--red);flex-shrink:0;}
.voucher-text{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;}
.voucher-text b{font-family:'Montserrat',sans-serif;font-size:15px;text-transform:uppercase;color:#9a3412;}
.voucher-text span{font-size:14px;color:#57534e;line-height:1.5;}
.voucher-go{background:var(--red);color:#fff;font-weight:700;font-size:13px;padding:9px 16px;border-radius:20px;white-space:nowrap;}
.voucher-hero{background:linear-gradient(120deg,#b45309,#E53935);}
.voucher-page .about-hero h1{font-size:30px;}
.vc-rule{font-size:13px!important;margin-top:12px;}
.vc-photos{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;}
.vc-thumb{position:relative;width:90px;height:90px;flex-shrink:0;}
.vc-thumb img{width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e5e7eb;}
.vc-thumb button{position:absolute;top:-6px;right:-6px;width:24px;height:24px;border-radius:50%;border:none;background:#333;color:#fff;font-size:12px;cursor:pointer;}
.vc-add{display:flex;align-items:center;justify-content:center;min-height:90px;flex:1;min-width:150px;border:2px dashed #93c5fd;background:#f8fbff;color:#1d4ed8;border-radius:8px;font-weight:600;font-size:14px;cursor:pointer;padding:10px;text-align:center;}
.vc-share{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:var(--muted);margin-bottom:12px;line-height:1.5;cursor:pointer;}
.contact-form .vc-share input{width:auto;margin:3px 0 0;flex-shrink:0;}
/* ===== Giáng sinh ===== */
.snow{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:260;}
.xmas-bg{filter:none!important;background:
  radial-gradient(circle at 78% 28%,rgba(255,214,120,.55),transparent 14%),
  radial-gradient(circle at 90% 62%,rgba(255,110,110,.38),transparent 13%),
  radial-gradient(circle at 66% 74%,rgba(130,200,255,.35),transparent 12%),
  radial-gradient(circle at 86% 88%,rgba(255,214,120,.3),transparent 10%),
  linear-gradient(135deg,#0b1d3a 0%,#123a6b 55%,#6b1414 100%);}
.xmas-slide .banner-badge{background:#15803d;}
.xmas-slide .banner-tag{color:#ffd166;}
@media(max-width:1100px){.tab-grid .shelf-card:nth-child(n+7){display:none;}}
@media(max-width:900px){.space-grid{grid-template-columns:repeat(3,minmax(0,1fr));}.post-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
@media(max-width:640px){
.promo-bar{height:32px;padding:0 10px;font-size:12px;}
.promo-contact{display:none;}
.promo-item{justify-content:center;}
.space-grid{gap:8px;}
.space-tile{border-radius:10px;}
.space-name{font-size:12.5px;padding:7px 4px;}
.space-intro{font-size:13px;margin:-4px 0 12px;}
.tab-btn{font-size:14px;padding:9px 12px;}
.tab-grid .shelf-card:nth-child(n+7){display:flex;}
.filters{flex-wrap:nowrap;overflow-x:auto;margin:0 -10px 12px;padding:0 10px 4px;scrollbar-width:none;}
.filters::-webkit-scrollbar{display:none;}
.flt-title{display:none;}
.flt select{font-size:16px;padding:7px 28px 7px 12px;}
.flt-sort{margin-left:0;}
.vid-row{grid-auto-columns:68%;}
.vid-empty{flex-direction:column;align-items:flex-start;padding:18px;gap:12px;}
.vid-empty-icon{width:46px;height:46px;font-size:18px;}
.vid-empty b{font-size:15px;}
.post-grid{grid-template-columns:1fr;gap:10px;}
.post-card{flex-direction:row;}
.post-img{width:108px;aspect-ratio:1/1;flex-shrink:0;}
.post-body{padding:10px 12px;gap:4px;}
.post-title{font-size:14px;}
.post-short{display:none;}
.blog-page{padding:14px 10px;}
.post{padding:18px 16px;}
.post h1{font-size:21px;}
.post p,.post li{font-size:15.5px;}
.post h2{font-size:17px;}
.voucher-card{padding:12px 14px;gap:12px;}
.voucher-pct{font-size:24px;}
.voucher-go{display:none;}
.voucher-text b{font-size:13px;}
.voucher-text span{font-size:13px;}
.voucher-page .about-hero{padding:24px 16px;}
.voucher-page .about-hero h1{font-size:22px;}
.voucher-page .contact-form input,.voucher-page .contact-form textarea{font-size:16px;}
}
/* ===== Giáng sinh: dây đèn, quả châu, sao, tuyết đọng, lời chúc ===== */
.xmas-strip,.xmas-lights{display:flex;overflow:hidden;pointer-events:none;}
.xmas-strip{height:30px;background:linear-gradient(#0A4A8F,#0b3f78);margin-bottom:-2px;}
.xmas-lights{position:absolute;top:0;left:0;right:0;height:30px;z-index:4;}
.gl-tile{flex:0 0 80px;display:block;overflow:visible;}
.gb{animation:gbTw 2.2s ease-in-out infinite alternate;}
.gb-glow{animation:gbGlow 2.2s ease-in-out infinite alternate;animation-delay:inherit;}
@keyframes gbTw{0%{opacity:1;}100%{opacity:.5;}}
@keyframes gbGlow{0%{opacity:1;}100%{opacity:.15;}}
.banner-xmas::after{content:'';position:absolute;left:0;right:0;bottom:-2px;height:26px;z-index:3;pointer-events:none;
  background:radial-gradient(ellipse 46px 15px at 50% 100%,#fff 92%,transparent 100%) 0 100%/72px 22px repeat-x,
  radial-gradient(ellipse 30px 11px at 50% 100%,#fff 92%,transparent 100%) 36px 100%/58px 18px repeat-x,
  linear-gradient(#fff,#fff) 0 100%/100% 7px no-repeat;
  filter:drop-shadow(0 -2px 3px rgba(30,60,110,.25));}
.banner-xmas .banner-dots{bottom:22px;}
.xmas-baubles{position:absolute;top:0;right:0;height:100%;width:190px;z-index:4;pointer-events:none;}
.bauble{position:absolute;top:0;transform-origin:50% 0;animation:bSwing 3.2s ease-in-out infinite alternate;}
.bauble svg{display:block;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35));}
@keyframes bSwing{from{transform:rotate(-5deg);}to{transform:rotate(5deg);}}
.xmas-sparkles{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;}
.xs-star{position:absolute;animation:xsTw 2.8s ease-in-out infinite;filter:drop-shadow(0 0 4px rgba(255,220,140,.9));}
@keyframes xsTw{0%,100%{opacity:.15;transform:scale(.5) rotate(0);}50%{opacity:1;transform:scale(1) rotate(45deg);}}
.xs-meteor{position:absolute;top:12%;left:70%;width:130px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,236,180,0),#fff6d8);transform:rotate(-24deg);opacity:0;animation:xsMeteor 7s ease-in 2s infinite;}
@keyframes xsMeteor{0%{opacity:0;transform:translate(0,0) rotate(-24deg);}4%{opacity:1;}14%{opacity:0;transform:translate(-320px,145px) rotate(-24deg);}100%{opacity:0;transform:translate(-320px,145px) rotate(-24deg);}}
.xmas-slide .banner-title{background:linear-gradient(180deg,#fff7dc 0%,#ffd77a 55%,#e8a93a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 2px 8px rgba(255,190,80,.35));}
.xmas-slide .banner-badge{background:linear-gradient(90deg,#b91c1c,#15803d);letter-spacing:.12em;}
.xmas-slide .banner-tag{color:#ffd166;}
.xmas-slide .banner-sub{color:rgba(255,255,255,.88);}
.xmas-hi{position:fixed;left:14px;bottom:20px;z-index:320;display:flex;align-items:center;gap:10px;max-width:min(420px,calc(100vw - 100px));background:linear-gradient(120deg,#7f1d1d,#b91c1c 55%,#15803d);color:#fff;border-radius:14px;padding:11px 12px 11px 14px;font-size:13.5px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.3);border:1px solid rgba(255,215,120,.55);animation:hiIn .5s ease;}
.xmas-hi b{color:#ffe7a3;}
.xmas-hi-ico{font-size:24px;flex-shrink:0;}
.xmas-hi button{background:rgba(255,255,255,.18);border:none;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;flex-shrink:0;}
@keyframes hiIn{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;}}
/* ===== Tết: dải đèn lồng, đèn lồng lớn, nền đỏ vàng ===== */
.promo-tet{background:linear-gradient(90deg,#9b1111 0%,#c81e1e 60%,#b45309 100%);}
.tet-strip{position:relative;height:30px;background:linear-gradient(#b91c1c,#8f1212);overflow:hidden;border-bottom:1px solid #e8b84a;}
.tet-strip-row{display:flex;pointer-events:none;}
.tl-tile{flex:0 0 64px;display:block;}
.tl-l{transform-origin:32px 0;animation:tlSwing 2.6s ease-in-out infinite alternate;}
@keyframes tlSwing{from{transform:rotate(-6deg);}to{transform:rotate(6deg);}}
.tet-petal-btn{position:absolute;right:8px;top:4px;height:22px;padding:0 10px;border-radius:11px;border:1px solid rgba(255,224,138,.7);background:rgba(90,8,8,.75);color:#ffe7a3;font-size:12px;cursor:pointer;}
.tet-bg{filter:none!important;background:
  radial-gradient(circle at 80% 30%,rgba(255,214,120,.5),transparent 16%),
  radial-gradient(circle at 92% 70%,rgba(255,190,90,.3),transparent 14%),
  radial-gradient(circle at 64% 78%,rgba(255,150,120,.28),transparent 12%),
  linear-gradient(135deg,#5c0a0a 0%,#a51616 50%,#c2410c 100%);}
.tet-slide .banner-badge{background:linear-gradient(90deg,#f2c14e,#e8a93a);color:#7a0c0c;}
.tet-slide .banner-tag{color:#ffe08a;}
.tet-lanterns{position:absolute;top:0;right:0;height:100%;width:170px;z-index:4;pointer-events:none;}
.tet-lantern{position:absolute;top:0;transform-origin:50% 0;animation:bSwing 3.4s ease-in-out infinite alternate;}
.tet-lantern svg{display:block;filter:drop-shadow(0 0 10px rgba(255,120,60,.55));}
.tet-hi{background:linear-gradient(120deg,#7a0c0c,#c81e1e 60%,#b45309);}
@media(max-width:640px){.tet-lanterns{transform:scale(.72);transform-origin:100% 0;}.tet-petal-btn{font-size:11px;padding:0 8px;}}
@media(prefers-reduced-motion:reduce){.tl-l,.tet-lantern{animation:none;}}
@media(prefers-reduced-motion:reduce){.gb,.gb-glow,.bauble,.xs-star,.xs-meteor,.xmas-hi{animation:none;}.xs-star{opacity:.8;}}
@media(max-width:640px){
.xmas-strip{height:26px;}
.xmas-lights{height:26px;}
.gl-tile{flex-basis:70px;width:70px;}
.xmas-baubles{width:120px;transform:scale(.72);transform-origin:100% 0;}
.bauble-3{display:none;}
.banner-xmas::after{height:20px;}
.banner-xmas .banner-dots{bottom:18px;}
.xs-meteor{width:80px;}
.xmas-hi{left:10px;bottom:92px;font-size:12.5px;max-width:calc(100vw - 84px);}
}

.pg{display:flex;flex-direction:column;min-width:0;}
.pg-main{position:relative;height:auto;aspect-ratio:1/1;background:#f4f4f4;}
.pg-main img{object-fit:contain;}
.pg-nav{position:absolute;top:50%;transform:translateY(-50%);width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.85);box-shadow:0 1px 4px rgba(0,0,0,.2);font-size:24px;line-height:1;cursor:pointer;color:#333;}
.pg-prev{left:8px;}.pg-next{right:8px;}
.pg-count{position:absolute;bottom:8px;right:10px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:2px 8px;border-radius:10px;}
.pg-thumbs{display:flex;gap:8px;padding:10px;overflow-x:auto;}
.pg-thumb{flex:0 0 64px;height:64px;padding:0;border:2px solid transparent;border-radius:6px;background:#f4f4f4;cursor:pointer;overflow:hidden;}
.pg-thumb.on{border-color:var(--gold,#c9a227);}
.pg-thumb img{width:100%;height:100%;object-fit:contain;}

.size-pick{margin:4px 0 14px;}
.size-pick-label{font-size:14px;font-weight:600;margin-bottom:8px;color:#333;}
.size-opts{display:flex;flex-wrap:wrap;gap:8px;}
.size-opt{display:flex;flex-direction:column;align-items:flex-start;padding:8px 12px;border:1.5px solid #d6d9de;border-radius:8px;background:#fff;color:#222;text-decoration:none;min-width:96px;}
.size-opt b{font-size:14px;}
.size-opt small{font-size:11.5px;color:#777;margin-top:2px;}
.size-opt.on{border-color:var(--gold,#c9a227);background:#fffaf0;box-shadow:0 0 0 1px var(--gold,#c9a227);}
.shelf-price small{font-size:.7em;font-weight:500;color:#666;}
.shelf-sizes{color:#888;}
`;
