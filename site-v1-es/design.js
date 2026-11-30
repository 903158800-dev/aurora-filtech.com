// site-v1-es 设计层 —— 基于 V1(编辑风·墨青暖调)为西语区(西班牙+拉美)深度定制:
// 1) 抗西语词长膨胀(+25%)导航与标题字号微调
// 2) 顶栏/底栏 EN | ES 语言切换器 + 双向 hreflang(en / es / x-default)
// 3) 右下角常驻 WhatsApp Business 悬浮按钮(.wa-float)
// 4) 全西语 CRO 转化栏与工程 RFQ 表单(对接同源 /api/rfq + Resend)
const { industries } = require("./data-site");

const MOUNT_ES = process.argv.includes("--mount-es");
const PREFIX = MOUNT_ES ? "/es" : "";
const BASE_ORIGIN = "https://www.aurora-filtech.com";

const CSS = `
:root{
  --bg:#FAF7F2; --bg-soft:#F2EDE4; --surface:#FFFFFF; --ink:#1C2B33; --ink-soft:#4A5B64;
  --teal:#0F6E66; --teal-deep:#0B4F4A; --gold:#C4A265; --gold-soft:#E7D9BC; --line:#E3DCCC;
  --shadow:0 10px 40px rgba(28,43,51,.08); --radius:14px;
  --serif:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif;
  --sans:"Segoe UI",-apple-system,BlinkMacSystemFont,Roboto,"Helvetica Neue",Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--sans);background:var(--bg);color:var(--ink);line-height:1.7;font-size:16.5px;overflow-x:clip}
a{color:var(--teal);text-decoration:none}
a:hover{text-decoration:underline}
a:focus-visible,button:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.skip-link{position:absolute;left:-9999px;top:0;z-index:200;background:var(--teal-deep);color:#fff;padding:10px 18px;font-weight:700;border-radius:0 0 8px 0}
.skip-link:focus{left:8px;top:8px;text-decoration:none}
img{max-width:100%;height:auto;display:block}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}

.site-header{position:sticky;top:0;z-index:50;background:rgba(250,247,242,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:18px;padding:14px 0}
.nav-logo{display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:1.3rem;font-weight:700;color:var(--ink);letter-spacing:.02em;white-space:nowrap}
.nav-logo svg{flex:none}
.nav-menu{display:flex;gap:4px;margin-left:auto;align-items:center;flex-wrap:wrap}
.nav-menu>a,.nav-menu .has-sub>a{display:inline-block;padding:8px 11px;border-radius:999px;color:var(--ink-soft);font-size:.86rem;font-weight:600;letter-spacing:.03em;white-space:nowrap}
.nav-menu>a:hover,.nav-menu .has-sub>a:hover{background:var(--bg-soft);color:var(--teal-deep);text-decoration:none}
.nav-menu .has-sub{position:relative}
.nav-menu .has-sub>.sub{display:none;position:absolute;top:100%;left:0;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);padding:10px;min-width:270px;z-index:60}
.nav-menu .has-sub:hover>.sub,.nav-menu .has-sub:focus-within>.sub{display:block}
.nav-menu .has-sub>.sub a{display:block;padding:8px 12px;border-radius:8px;color:var(--ink);font-size:.88rem}
.nav-menu .has-sub>.sub a:hover{background:var(--bg-soft);text-decoration:none}
.nav-cta{background:var(--teal);color:#fff !important;padding:8px 16px !important}
.nav-cta:hover{background:var(--teal-deep) !important}
.lang-switch{display:inline-flex;align-items:center;border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:2px;font-size:.76rem;font-weight:700;margin:0 4px}
.lang-switch a,.lang-switch span{padding:4px 9px;border-radius:999px;line-height:1.1;text-decoration:none !important}
.lang-switch a{color:var(--ink-soft)}
.lang-switch a:hover{color:var(--teal-deep);background:var(--bg-soft)}
.lang-switch .active{background:var(--gold-soft);color:var(--ink)}
.nav-burger{display:none}

/* hero(西语词长适配) */
.hero{padding:68px 0 60px;background:radial-gradient(1200px 500px at 85% -10%,rgba(196,162,101,.16),transparent 60%),radial-gradient(900px 420px at -10% 110%,rgba(15,110,102,.10),transparent 60%),var(--bg)}
.hero-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:48px;align-items:center}
.kicker{display:inline-flex;align-items:center;gap:10px;font-size:.76rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.kicker::before{content:"";width:30px;height:1px;background:var(--gold);flex:none}
.hero h1{font-family:var(--serif);font-size:clamp(2.05rem,3.9vw,3.05rem);line-height:1.14;margin:16px 0 18px}
.hero h1 em{font-style:normal;color:var(--teal)}
.hero .lede{font-size:1.05rem;color:var(--ink-soft);max-width:36em}
.hero-stats{display:flex;margin-top:30px;border-top:1px solid var(--line);padding-top:20px}
.hero-stats div{padding:0 24px;border-left:1px solid var(--line)}
.hero-stats div:first-child{padding-left:0;border-left:none}
.hero-stats b{display:block;font-family:var(--serif);font-size:1.45rem;color:var(--teal-deep)}
.hero-stats span{font-size:.76rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft)}
.hero-photo{border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);border:1px solid var(--line)}
.hero-photo figcaption{font-size:.85rem;color:var(--ink-soft);padding:12px 16px;background:var(--surface)}
.hero-cta{margin-top:28px;display:flex;gap:12px;flex-wrap:wrap}
.hero-trust{margin-top:16px;display:flex;flex-wrap:wrap;gap:8px 16px;font-size:.8rem;font-weight:600;color:var(--ink-soft)}
.hero-trust span{display:inline-flex;align-items:center;gap:5px}
.btn{display:inline-block;padding:13px 24px;border-radius:999px;font-weight:700;font-size:.93rem;letter-spacing:.02em}
.btn-primary{background:var(--teal);color:#fff}
.btn-primary:hover{background:var(--teal-deep);text-decoration:none}
.btn-ghost{border:1.5px solid var(--ink);color:var(--ink)}
.btn-ghost:hover{background:var(--ink);color:var(--surface);text-decoration:none}

/* sections */
section{padding:76px 0}
.sec-head{max-width:780px;margin-bottom:46px}
.sec-head .kicker{margin-bottom:10px}
h2.sec-title{font-family:var(--serif);font-size:clamp(1.65rem,2.9vw,2.2rem);line-height:1.22}
.sec-head p{margin-top:14px;color:var(--ink-soft)}

.why{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.why-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:34px;align-items:center}
.why-photo figcaption{font-size:.74rem;padding:7px 12px;color:var(--ink-soft)}
.why-photo{border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);box-shadow:var(--shadow);max-width:640px;justify-self:end}
.why-photo img{width:100%;height:auto;object-fit:cover}
.why h2{font-family:var(--serif);font-size:1.65rem;margin-bottom:10px}
.why p{color:var(--ink-soft);margin-bottom:10px;font-size:.92rem;line-height:1.6}
.feature-list{display:grid;grid-template-columns:repeat(5,1fr);gap:10px 14px;margin-top:20px}
.feature{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.feature b{display:block;font-family:var(--serif);font-size:.9rem;margin-bottom:4px}
.feature span{display:block;font-size:.78rem;color:var(--ink-soft);line-height:1.35}

/* home cards */
.solutions{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.solution-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}
.solution-card:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.solution-card figure{position:relative;overflow:hidden;aspect-ratio:671/386;background:var(--bg-soft)}
.solution-card figure img{width:100%;height:100%;object-fit:cover}
.solution-card figcaption{position:absolute;inset:auto 0 0 0;background:linear-gradient(transparent 0%,rgba(11,79,74,.8) 36%,rgba(11,79,74,.96) 100%);color:#fff;font-size:.79rem;line-height:1.42;padding:38px 16px 12px}
.card-body{padding:22px 22px 24px;display:flex;flex-direction:column;gap:12px;flex:1}
.card-body h2{font-family:var(--serif);font-size:1.12rem;letter-spacing:.01em;line-height:1.28}
.card-body h2 a{color:var(--ink)}
.card-body h2 a::after{content:"\\00a0→";color:var(--gold);white-space:nowrap}
.card-body>p{font-size:.91rem;color:var(--ink-soft);line-height:1.55}
.card-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:auto;padding-top:14px;border-top:1px dashed var(--line)}
.card-cols h3{font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.card-cols ul{list-style:none}
.card-cols li{font-size:.83rem;color:var(--ink-soft);padding:2px 0;line-height:1.35}

/* industry strip on home */
.ind-strip{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:34px}
.ind-strip a{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:10px 10px;text-align:center;font-size:.8rem;font-weight:700;color:var(--ink);display:flex;align-items:center;justify-content:center;line-height:1.25}
.ind-strip a:hover{border-color:var(--gold);text-decoration:none;color:var(--teal-deep)}

/* ===== 产品页 ===== */
.page-hero{background:linear-gradient(180deg,var(--bg-soft),var(--bg));border-bottom:1px solid var(--line);padding:52px 0 44px}
.crumbs{font-size:.83rem;color:var(--ink-soft);margin-bottom:16px}
.crumbs a{color:var(--ink-soft)}
.page-hero h1{font-family:var(--serif);font-size:clamp(1.85rem,3.4vw,2.55rem);max-width:22em;line-height:1.18}
.series-chip{display:inline-flex;gap:8px;align-items:center;background:var(--surface);border:1px solid var(--gold);color:var(--teal-deep);border-radius:999px;padding:6px 16px;font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:14px}
.page-hero .lede{margin-top:14px;color:var(--ink-soft);max-width:48em;font-size:1.03rem}
.article{max-width:860px}
.article h2{font-family:var(--serif);font-size:1.55rem;margin:40px 0 14px;scroll-margin-top:96px;line-height:1.25}
.article p{color:var(--ink-soft);margin-bottom:14px;max-width:58em}
.article p a{font-weight:600}
.page-banner{margin:44px auto 0;max-width:1180px;padding:0 24px}
.page-banner figure{border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);box-shadow:var(--shadow);margin:0 auto}
.page-banner img{width:100%;height:auto;display:block}
.page-banner figure img{aspect-ratio:4/3;object-fit:cover}
.page-banner figcaption{font-size:.85rem;color:var(--ink-soft);padding:12px 16px;background:var(--surface);border:1px solid var(--line);border-top:none}
/* 规格表 */
.spec-table{width:100%;border-collapse:collapse;margin:18px 0;background:var(--surface);font-size:.9rem}
.spec-table caption{text-align:left;font-family:var(--serif);font-size:1.06rem;font-weight:700;padding-bottom:10px;color:var(--ink)}
.spec-table th{background:var(--teal-deep);color:#fff;text-align:left;padding:10px 13px;font-size:.78rem;letter-spacing:.05em;text-transform:uppercase}
.spec-table td{border:1px solid var(--line);padding:10px 13px;color:var(--ink-soft)}
.spec-table td:first-child{font-weight:700;color:var(--ink);white-space:nowrap}
/* 成本算账卡 */
.accounting{display:flex;gap:16px;background:var(--bg-soft);border-left:4px solid var(--gold);border-radius:12px;padding:20px 24px;margin:26px 0;align-items:flex-start}
.accounting .ico{flex:none;font-family:var(--serif);font-size:1.6rem;color:var(--gold);line-height:1}
.accounting p{margin:0;font-size:.96rem;color:var(--ink-soft)}
.accounting p b{color:var(--ink)}
/* OEM 列表 */
.oem-box{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px 22px;margin:20px 0}
.oem-box h3{font-size:.75rem;letter-spacing:.13em;text-transform:uppercase;color:var(--teal-deep);margin-bottom:10px}
.oem-box p{font-size:.9rem;color:var(--ink-soft);margin:0}
.apps-list{list-style:none;display:grid;gap:12px;margin:18px 0}
.apps-list li{background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--gold);border-radius:10px;padding:14px 18px;font-size:.95rem;color:var(--ink-soft)}
.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px;margin:32px 0}
.gallery figure{border-radius:12px;overflow:hidden;border:1px solid var(--line);background:var(--surface);margin:0 auto}
.gallery figure img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
.gallery figcaption{font-size:.83rem;color:var(--ink-soft);padding:10px 14px}
.spec-list{list-style:none;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:8px 24px;margin:18px 0}
.spec-list li{padding:11px 0;border-bottom:1px dashed var(--line);font-size:.95rem;color:var(--ink-soft)}
.spec-list li:last-child{border-bottom:none}
.faq{margin-top:16px}
.faq details{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px 22px;margin-bottom:12px}
.faq summary{cursor:pointer;font-weight:700;font-family:var(--serif);font-size:1.04rem}
.faq details p{margin-top:10px;color:var(--ink-soft)}
.cta-band{margin-top:52px;background:linear-gradient(120deg,var(--teal-deep),var(--teal));color:#fff;border-radius:var(--radius);padding:34px 38px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.cta-band h2{font-family:var(--serif);font-size:1.45rem;color:#fff;margin:0}
.cta-band p{color:rgba(255,255,255,.85);margin:6px 0 0}
.cta-band .btn{background:#fff;color:var(--teal-deep);white-space:nowrap}
.cta-band .btn:hover{background:var(--gold-soft)}
.related{margin-top:46px}
.related h2{font-family:var(--serif);font-size:1.38rem;margin-bottom:18px}
.related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.related-grid a{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;font-weight:700;color:var(--ink)}
.related-grid a:hover{border-color:var(--gold);text-decoration:none}

/* ===== 行业页/应用页 ===== */
.ind-hero{background:linear-gradient(180deg,var(--bg-soft),var(--bg));border-bottom:1px solid var(--line);padding:52px 0 42px}
.ind-hero h1{font-family:var(--serif);font-size:clamp(1.8rem,3.3vw,2.45rem);line-height:1.18}
.ind-hero .lede{margin-top:14px;color:var(--ink-soft);max-width:48em;font-size:1.02rem}
.proc-list{display:grid;gap:16px;margin:32px 0}
.proc-item{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px 24px}
.proc-item h3{font-family:var(--serif);font-size:1.14rem;margin-bottom:6px}
.proc-item h3 a{color:var(--teal-deep)}
.proc-item p{font-size:.93rem;color:var(--ink-soft);margin:0}
.oem-note{background:var(--bg-soft);border-left:4px solid var(--teal);border-radius:12px;padding:18px 22px;font-size:.93rem;color:var(--ink-soft);margin:24px 0}

/* ===== 博客 ===== */
.post-meta{display:flex;gap:14px;align-items:center;font-size:.85rem;color:var(--ink-soft);margin-bottom:8px}
.post-meta .tag{background:var(--bg-soft);border:1px solid var(--line);color:var(--teal-deep);border-radius:999px;padding:3px 12px;font-weight:700;font-size:.74rem;letter-spacing:.06em;text-transform:uppercase}
.post-body h2{font-family:var(--serif);font-size:1.42rem;margin:34px 0 12px}
.post-body p{color:var(--ink-soft);margin-bottom:14px;max-width:58em}
.post-body ul{margin:0 0 16px 4px;list-style:none;display:grid;gap:8px}
.post-body ul li{padding-left:20px;position:relative;color:var(--ink-soft)}
.post-body ul li::before{content:"—";position:absolute;left:0;color:var(--gold)}
.blog-index{display:grid;gap:18px}
.blog-index a{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:22px 24px;display:block}
.blog-index a:hover{border-color:var(--gold);text-decoration:none}
.blog-index h2{font-family:var(--serif);font-size:1.2rem;margin-bottom:6px}
.blog-index p{font-size:.9rem;color:var(--ink-soft);margin:0}

/* ===== 术语表 ===== */
.gloss{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.gloss dt{font-family:var(--serif);font-weight:700;font-size:1rem;color:var(--teal-deep)}
.gloss dd{font-size:.9rem;color:var(--ink-soft);margin:4px 0 0}
.gloss>div{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 20px}

/* ===== RFQ 询价表单 ===== */
.rfq{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:36px}
.rfq h2,.rfq h3{font-family:var(--serif);font-size:1.3rem;margin-bottom:6px}
.rfq .hint{font-size:.88rem;color:var(--ink-soft);margin-bottom:22px}
.rfq .row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.rfq .row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px}
label{display:block;font-size:.76rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);margin:0 0 6px}
input,select,textarea{width:100%;padding:13px 16px;border:1px solid var(--line);border-radius:10px;background:var(--bg);font:inherit;color:var(--ink)}
input:focus,select:focus,textarea:focus{outline:2px solid var(--gold-soft);border-color:var(--gold)}
.field{margin-bottom:18px}
.rfq .btn{border:none;cursor:pointer}

/* footer */
.site-footer{background:var(--ink);color:#B9C6CC}
.footer-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:38px;padding:62px 0 38px}
.site-footer h3{color:#fff;font-family:var(--serif);font-size:1.02rem;margin-bottom:16px;letter-spacing:.04em}
.site-footer a{color:#B9C6CC;font-size:.89rem;display:block;padding:3px 0}
.site-footer a:hover{color:var(--gold)}
.site-footer ul{list-style:none}
.footer-note{font-size:.85rem;line-height:1.8}
.footer-bottom{border-top:1px solid rgba(255,255,255,.12);padding:20px 0 28px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:.82rem}

/* 常驻右下角 WhatsApp Business 悬浮按钮 (西语市场核心转化组件) */
.wa-float{position:fixed;right:20px;bottom:20px;z-index:85;display:inline-flex;align-items:center;gap:9px;padding:11px 18px;border-radius:999px;background:#1F7A4C;color:#fff !important;font-weight:700;font-size:.88rem;letter-spacing:.01em;box-shadow:0 8px 26px rgba(28,43,51,.24);border:1.5px solid rgba(255,255,255,.22);text-decoration:none !important;transition:transform .2s,background .2s}
.wa-float:hover{background:#165B38;transform:translateY(-2px);text-decoration:none !important}
.wa-float svg{width:20px;height:20px;fill:currentColor;flex:none}

@media(max-width:1060px){
  .hero-grid,.why-grid{grid-template-columns:1fr}
  .feature-list{grid-template-columns:repeat(2,1fr)}
  .solutions{grid-template-columns:1fr 1fr}
  .footer-grid{grid-template-columns:1fr 1fr}
  .nav-menu{display:none}
  .nav-menu.open{display:flex;position:absolute;top:100%;left:0;right:0;background:var(--surface);flex-direction:column;padding:14px 24px 18px;border-bottom:1px solid var(--line);align-items:stretch;gap:6px}
  .nav-menu .has-sub>.sub{display:block;position:static;box-shadow:none;border:none;min-width:0;padding:0 0 0 16px}
  .lang-switch{align-self:flex-start;margin:6px 0}
  .nav-burger{display:block;margin-left:auto;background:none;border:1px solid var(--line);border-radius:8px;padding:8px 12px;font:inherit;color:var(--ink)}
  .ind-strip{grid-template-columns:1fr 1fr 1fr}
  .gloss{grid-template-columns:1fr}
  .rfq .row,.rfq .row3{grid-template-columns:1fr}
}
@media(max-width:1000px){
  .spec-table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;white-space:nowrap}
  .spec-table td,.spec-table th{white-space:nowrap}
}
@media(max-width:640px){
  .card-cols{grid-template-columns:1fr}.solutions{grid-template-columns:1fr}.hero-stats{flex-wrap:nowrap;gap:0;margin-top:22px;padding-top:16px}.hero-stats div{flex:1;min-width:0;padding:0 10px}.hero-stats div:first-child{padding-left:0}.hero-stats div:last-child{padding-right:0}.hero-stats b{font-size:1.2rem;line-height:1.15}.hero-stats span{display:block;font-size:.68rem;letter-spacing:.03em;line-height:1.25;margin-top:2px}.ind-strip{grid-template-columns:1fr 1fr}.spec-table{font-size:.8rem}.spec-table td,.spec-table th{padding:8px 8px}
  .wa-float{right:14px;bottom:14px;padding:10px 14px;font-size:.82rem}
  .footer-bottom{padding-bottom:68px}
}

/* ===== 旗舰产品页版式 ===== */
.pp-hero{max-width:1180px;margin:44px auto 0;padding:0 24px}
.pp-hero figure,.pp-hero img{width:100%}
.pp-hero figure{border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);box-shadow:var(--shadow)}
.pp-hero figcaption{font-size:.85rem;color:var(--ink-soft);padding:12px 16px;background:var(--surface);border:1px solid var(--line);border-top:none;border-radius:0 0 var(--radius) var(--radius)}
.hero-flex{display:flex;gap:28px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap}
.hero-main{flex:1;min-width:0}
.hero-jumps{display:flex;flex-direction:column;gap:8px;padding:8px 0 4px;min-width:200px}
.hj-label{font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-soft)}
.hero-jumps a{display:block;font-size:.83rem;font-weight:700;color:var(--teal-deep);background:var(--surface);border:1px solid var(--gold);border-radius:999px;padding:7px 16px;text-align:center;text-decoration:none}
.hero-jumps a:hover{background:var(--teal);border-color:var(--teal);color:#fff}
.as-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:24px 0}
.as-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.as-card img{width:100%;height:auto;object-fit:cover;aspect-ratio:10/7}
.as-card figcaption{padding:14px 16px;display:flex;flex-direction:column;gap:4px}
.as-card figcaption b{font-family:var(--serif);font-size:1rem}
.as-card figcaption span{font-size:.85rem;color:var(--ink-soft)}
.duo-imgs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.duo-imgs img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border:1px solid var(--line);border-radius:10px}
.vid-h{margin-top:34px}
.vid-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:24px 0}
.vid-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.vid-card video{width:100%;display:block;background:#0d1517;aspect-ratio:4/3;object-fit:cover}
.vid-card figcaption{padding:14px 16px;display:flex;flex-direction:column;gap:4px}
.vid-card figcaption b{font-family:var(--serif);font-size:1rem}
.vid-card figcaption span{font-size:.85rem;color:var(--ink-soft)}
/* GEO Answer-First Quick-Specs Card */
.geo-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0 28px;background:var(--bg-soft);border:1px solid var(--line);border-left:4px solid var(--teal);border-radius:12px;padding:16px 20px}
.geo-facts>div{min-width:0}
.geo-facts dt{font-size:.7rem;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--teal-deep);margin-bottom:3px}
.geo-facts dd{font-size:.87rem;color:var(--ink);font-weight:600;line-height:1.4;margin:0}
.hero-grid>*,.why-grid>*,.solutions>*,.app-row>*,.model-row>*{min-width:0}
@media(max-width:760px){.geo-facts{grid-template-columns:1fr 1fr;gap:12px 16px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition-duration:.01ms !important;animation-duration:.01ms !important}}
.app-row{display:grid;grid-template-columns:1.05fr .95fr;gap:32px;align-items:center;padding:26px 0;border-top:1px dashed var(--line)}
.app-row.rev{grid-template-columns:.95fr 1.05fr}
.app-row.rev .app-img{order:2}
.app-major .app-img{position:relative}
.app-major .app-img img{border:2px solid var(--gold);border-radius:12px}
.app-minor .app-img img{border:1px solid var(--line);border-radius:12px}
.app-img img{width:100%;height:auto}
.app-img.sm img{max-width:64%}
.eq-step{margin:30px 0;padding-top:22px;border-top:1px dashed var(--line)}
.eq-step .app-txt{max-width:62em}
.eq-strip{max-width:1080px;margin:12px auto 0;border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.eq-strip img{width:100%;display:block}
.eq-strip.half{max-width:640px}
.eq-strip figcaption{font-size:.82rem;color:var(--ink-soft);padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
.ind-banner{max-width:920px;width:fit-content;margin:30px auto 0}
.ind-banner img{width:auto;max-width:100%;height:auto;display:block;margin:0 auto}
.fc-compact{font-size:15px;letter-spacing:-0.01em}
.fc-compact p,.fc-compact li{font-size:0.95em;letter-spacing:-0.01em}
.fc-compact ul.li-list{line-height:1.55}
.fc-compact .app-txt h3{font-size:1.18rem}
.fc-compact .app-tag{margin-bottom:6px}
@media(max-width:480px){
  .fc-compact{font-size:14px}
  .fc-compact p,.fc-compact li{font-size:14px}
  .fc-compact .app-txt h3{font-size:1.08rem}
  .fc-compact .app-img.sm img{max-width:80%}
}
.app-img.sm{justify-items:center}
.app-img video{width:100%;display:block;background:#0d1517;aspect-ratio:4/3;object-fit:cover;border:1px solid var(--line);border-radius:12px}
.app-img figcaption{font-size:.82rem;color:var(--ink-soft);padding-top:8px}
.app-txt h3{font-family:var(--serif);font-size:1.28rem;margin-bottom:6px}
.app-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
.app-txt p{font-size:.95rem;color:var(--ink-soft)}
.app-links a{font-weight:700;font-size:.9rem}
.mini-gallery{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:26px 0}
.mini-gallery figure{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface)}
.mini-gallery img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
.mini-gallery figcaption{font-size:.78rem;color:var(--ink-soft);padding:7px 10px}
.mini-gallery.two{grid-template-columns:1fr 1fr;max-width:640px}
.mini-gallery.three{grid-template-columns:repeat(3,1fr);margin:18px 0 14px}
.mini-gallery.compact{max-width:620px;margin:18px auto}
.seam-grid{display:grid;grid-template-columns:1.35fr 1fr 1fr;grid-template-rows:auto auto;gap:14px;margin:24px 0}
.seam-feature{grid-row:1/3;border:2px solid var(--gold);border-radius:12px;overflow:hidden;background:var(--surface);display:flex;flex-direction:column}
.seam-feature img{width:100%;height:100%;object-fit:cover;flex:1}
.seam-feature figcaption{padding:12px 14px;display:flex;flex-direction:column;gap:3px}
.seam-feature figcaption b{font-family:var(--serif)}
.seam-feature figcaption span{font-size:.83rem;color:var(--ink-soft)}
.seam-item{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface)}
.seam-item img{width:100%;aspect-ratio:4/3;object-fit:cover}
.seam-item figcaption{font-size:.8rem;color:var(--ink-soft);padding:7px 10px}
.seam-note{font-size:.88rem;color:var(--ink-soft)}
.model-list{display:flex;flex-direction:column;gap:0;margin:24px 0}
.model-row{display:grid;grid-template-columns:.8fr 1.2fr;gap:28px;align-items:center;padding:24px 0;border-top:1px dashed var(--line)}
.model-row:first-child{border-top:none;padding-top:8px}
.model-row.rev .model-img{order:2}
.model-img img{width:100%;border-radius:12px;border:1px solid var(--line)}
.model-row:first-child .model-img img{border:2px solid var(--gold)}
.model-img figcaption{font-size:.82rem;color:var(--ink-soft);padding-top:8px}
.model-txt h3{font-family:var(--serif);font-size:1.32rem;margin-bottom:8px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.model-txt p{font-size:.95rem;color:var(--ink-soft);max-width:38em}
.chip{font-family:var(--sans);font-size:.68rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:var(--teal);border-radius:999px;padding:4px 12px;white-space:nowrap}
.m-tags{font-size:.8rem;color:var(--teal-deep);font-weight:600;letter-spacing:.02em}
.duo-compare{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:20px 0}
.duo{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px 24px}
.duo:last-child{border:2px solid var(--gold)}
.duo h3,.duo h4{font-family:var(--serif);font-size:1.05rem;margin-bottom:10px}
.duo ul{list-style:none}
.duo li{font-size:.9rem;color:var(--ink-soft);padding:5px 0 5px 20px;position:relative}
.duo li::before{content:"—";position:absolute;left:0;color:var(--gold)}
.table-note{font-size:.85rem;color:var(--ink-soft)}
@media(max-width:860px){
  .hero-jumps{flex-direction:row;flex-wrap:wrap;justify-content:center;min-width:0}
  .hj-label{width:100%;text-align:center}
  .as-grid{grid-template-columns:1fr 1fr}.as-card:last-child{grid-column:1/3}
  .vid-grid{grid-template-columns:1fr}
  .app-row,.app-row.rev{grid-template-columns:1fr}.app-row.rev .app-img{order:0}
  .mini-gallery{grid-template-columns:1fr 1fr}
  .seam-grid{grid-template-columns:1fr 1fr}.seam-feature{grid-row:auto;grid-column:1/3}
  .model-row,.model-row.rev{grid-template-columns:1fr}.model-row.rev .model-img{order:0}
  .duo-compare{grid-template-columns:1fr}
}

/* ===== Google Ads CRO Action Bar & Online Lead Form ===== */
.cro-bar{margin-top:20px;padding-top:16px;border-top:1px dashed var(--line);display:flex;flex-direction:column;gap:10px}
.cro-btns{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.cro-btn-pri{display:inline-flex;align-items:center;padding:10px 22px;border-radius:999px;background:var(--teal);color:#fff !important;font-weight:700;font-size:.89rem;text-decoration:none !important;box-shadow:0 4px 14px rgba(15,110,102,.2)}
.cro-btn-pri:hover{background:var(--teal-deep)}
.cro-btn-sec{display:inline-flex;align-items:center;padding:9px 18px;border-radius:999px;background:var(--surface);border:1.5px solid var(--gold);color:var(--ink) !important;font-weight:700;font-size:.87rem;text-decoration:none !important}
.cro-btn-sec:hover{background:var(--gold-soft)}
.cro-btn-wa{display:inline-flex;align-items:center;padding:9px 16px;border-radius:999px;background:#EFFAF3;border:1px solid #95D5B2;color:#1B4332 !important;font-weight:700;font-size:.86rem;text-decoration:none !important}
.cro-btn-wa:hover{background:#D8F3DC}
.cro-trust{display:flex;flex-wrap:wrap;gap:16px;font-size:.8rem;font-weight:600;color:var(--ink-soft)}
.cro-trust span{display:inline-flex;align-items:center;gap:4px}
.rfq-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:6px}
.rfq-direct{font-size:.86rem;color:var(--ink-soft)}
.rfq-direct a{font-weight:700;color:var(--teal-deep)}
.cro-form-status{display:none;margin-top:16px;padding:16px 20px;border-radius:12px;background:#EFFAF3;border:1px solid #74C69D;color:#1B4332;font-size:.9rem}
.cro-form-status--warn{background:#FFF8EB;border-color:#F59E0B;color:#78350F}
.cro-status-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
.cro-status-actions a,.cro-status-actions button{display:inline-block;padding:8px 16px;border-radius:999px;font-weight:700;font-size:.84rem;font-family:inherit;text-decoration:none !important;cursor:pointer}
.cro-st-wa{background:#2D6A4F;color:#fff !important;border:1px solid #2D6A4F}
.cro-st-mail,.cro-st-copy{background:#fff;border:1px solid #2D6A4F;color:#1B4332 !important}
.cro-form-status--warn .cro-st-mail,.cro-form-status--warn .cro-st-copy{border-color:#D97706;color:#78350F !important}
.cro-status-note{margin-top:8px;font-size:.78rem;opacity:.85}

@media(max-width:860px){
  html{font-size:15.5px}
  body{font-size:15.5px;line-height:1.6}
  section{padding:50px 0}
  .hero{padding:46px 0 42px}
  .wrap{padding:0 18px}
  .page-hero,.ind-hero{padding:36px 0 30px}
  .page-hero .lede,.ind-hero .lede{margin-top:10px;font-size:.97rem}
  .article{max-width:100%}
  .article h2{font-size:1.34rem;margin:28px 0 10px}
  .article p{margin-bottom:10px}
  .proc-list{gap:12px;margin:22px 0}
  .proc-item{padding:16px 18px}
  .proc-item p{font-size:.9rem}
  .app-row,.app-row.rev{gap:18px;padding:18px 0}
  .as-grid,.vid-grid,.seam-grid,.model-list{margin:18px 0}
  .as-grid{gap:12px}
  .vid-grid{gap:12px}
  .mini-gallery{gap:10px;margin:18px 0}
  .faq details{padding:14px 16px;margin-bottom:10px}
  .faq summary{font-size:1rem}
  .cta-band{margin-top:34px;padding:24px 22px;gap:14px}
  .related{margin-top:32px}
  .related-grid a{padding:14px 16px;font-size:.92rem}
  .oem-note{padding:14px 16px;margin:18px 0;font-size:.88rem}
  .rfq{padding:26px 20px}
  .accounting{margin:18px 0}
  .duo-compare{gap:12px}
  .duo{padding:16px 18px}
}
@media(max-width:480px){
  html{font-size:15px}
  body{font-size:15px;line-height:1.58}
  section{padding:40px 0}
  .hero{padding:36px 0 32px}
  .wrap{padding:0 14px}
  .page-hero,.ind-hero{padding:28px 0 24px}
  .crumbs{margin-bottom:10px;font-size:.78rem}
  .series-chip{font-size:.69rem;padding:5px 12px;margin-bottom:10px}
  .article h2{font-size:1.22rem;margin:22px 0 8px}
  .app-txt h3{font-size:1.12rem}
  .proc-item h3{font-size:1.03rem}
  .as-grid{grid-template-columns:1fr}.as-card:last-child{grid-column:auto}
  .mini-gallery{grid-template-columns:1fr 1fr}
  .mini-gallery.three{grid-template-columns:1fr 1fr 1fr;gap:6px}
  .mini-gallery.three figcaption{font-size:.7rem;padding:5px 7px}
  .duo-imgs{gap:6px}
  .btn{padding:11px 20px;font-size:.88rem}
  .hero-jumps a{font-size:.78rem;padding:6px 12px}
  .nav-logo{font-size:1.15rem}
  .card-body{padding:16px 16px 20px}
  .cta-band{padding:20px 18px}
  .cta-band h2{font-size:1.22rem}
}
`;

const slugTitle = s => s.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());

const prodLink = {
  "forming-fabric": "Tela de Formación",
  "dryer-fabric": "Tela Secadora",
  "vacuum-fabric": "Tela para Filtro de Vacío",
  "press-fabric": "Tela para Filtro Prensa",
  "press-belt": "Banda para Filtro Prensa",
  "products/filter-bag": "Manga Filtrante",
  "products/filter-cartridge": "Cartucho Filtrante",
  "spiral-belt": "Banda Espiral",
  "products/square-mesh": "Malla Cuadrada de Poliéster",
  "blog/forming-fabric-guide": "Guía: ¿Qué es una tela de formación?",
  "blog/spiral-fabric-guide": "Guía: Banda espiral vs. tela tejida",
  "blog/ptfe-belt-joint-types": "Guía: Tipos de unión en bandas PTFE",
  "industries/wood-based-panels/mesh-belts": "Bandas de Malla para Tableros y Biomasa",
  "industries/wood-flour-sifting": "Tamizado de Harina de Madera y WPC",
  "industries/food-and-pharma": "Alimentación y Farmacéutica",
};

function croBarEs() {
  return `<div class="cro-bar">
      <div class="cro-btns">
        <a class="cro-btn-pri" href="#rfq" data-prefill="Cotización Técnica">Solicitar Cotización en 24h →</a>
        <a class="cro-btn-sec" href="#rfq" data-prefill="Muestra Gratis">Pedir Muestra Gratis</a>
        <a class="cro-btn-wa" href="https://wa.me/8615206119266?text=Hola%20Aurora%20Filtech%2C%20solicito%20cotizaci%C3%B3n%20t%C3%A9cnica%20o%20muestra%20para%20" target="_blank" rel="noopener">💬 Ingeniero por WhatsApp</a>
      </div>
      <div class="cro-trust">
        <span>✓ Fábrica Directa OEM/ODM</span>
        <span>✓ Anchos hasta 6.000 mm</span>
        <span>✓ Ajuste a Plano / CAD en 24h</span>
      </div>
    </div>`;
}

const navProducts = `<a href="${PREFIX}/forming-fabric/">Tela de Formación</a>
<a href="${PREFIX}/dryer-fabric/">Tela Secadora</a>
<a href="${PREFIX}/spiral-belt/">Banda Espiral</a>
<a href="${PREFIX}/products/square-mesh/">Malla Cuadrada de Poliéster</a>
<a href="${PREFIX}/vacuum-fabric/">Tela para Filtro de Vacío</a>
<a href="${PREFIX}/press-fabric/">Tela para Filtro Prensa</a>
<a href="${PREFIX}/press-belt/">Banda para Filtro Prensa</a>
<a href="${PREFIX}/products/filter-bag/">Manga Filtrante</a>
<a href="${PREFIX}/products/filter-cartridge/">Cartucho Filtrante</a>`;

const navIndustries = Object.values(industries).map(i => `<a href="${PREFIX}${i.url}">${i.name}</a>`).join("\n");

function relPathFromEsUrl(url) {
  let p = url.replace(BASE_ORIGIN, "");
  if (p.startsWith("/es/")) p = p.slice(3);
  else if (p === "/es") p = "/";
  if (!p.startsWith("/")) p = "/" + p;
  return p;
}

function layout({ url, title, desc, type = "website", jsonld = "", body, activeNav = "", og = "", preload = "", noindex = false }) {
  const ogImg = og ? (og.startsWith("http") ? og : BASE_ORIGIN + og) : BASE_ORIGIN + "/qfy-content/uploads/2019/12/711b4e3ef611d676aa22b38c17cf53e4.jpg";
  const relPath = relPathFromEsUrl(url);
  const enCanonical = `${BASE_ORIGIN}${relPath}`;
  const esCanonical = `${BASE_ORIGIN}/es${relPath}`;
  const enSwitchHref = MOUNT_ES ? relPath : enCanonical;
  const hreflangTags = noindex ? "" : `<link rel="alternate" hreflang="es" href="${esCanonical}">
<link rel="alternate" hreflang="en" href="${enCanonical}">
<link rel="alternate" hreflang="x-default" href="${enCanonical}">
`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? `<meta name="robots" content="noindex, follow">\n` : ""}<link rel="canonical" href="${esCanonical}">
${hreflangTags}<meta property="og:site_name" content="Aurora Filtech">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${esCanonical}">
<meta property="og:image" content="${ogImg}">
<meta property="og:locale" content="es_ES">
<meta property="og:locale:alternate" content="es_MX">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${ogImg}">
<link rel="icon" href="${PREFIX}/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${PREFIX}/favicon-48x48.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="${PREFIX}/apple-touch-icon.png">
${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high">\n` : ""}<link rel="stylesheet" href="${PREFIX}/assets/style.css">
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ""}
</head>
<body>
<a class="skip-link" href="#main">Saltar al contenido principal</a>
<header class="site-header">
  <div class="wrap nav">
    <a class="nav-logo" href="${PREFIX}/"><svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0F6E66"/><path d="M12 44c8-2 10-24 20-24s10 22 20 24" stroke="#C4A265" stroke-width="5" fill="none" stroke-linecap="round"/></svg>Aurora Filtech</a>
    <button class="nav-burger" type="button" aria-expanded="false" aria-label="Abrir menú">☰ Menú</button>
    <nav class="nav-menu" aria-label="Navegación principal">
      <a href="${PREFIX}/"${activeNav === "home" ? ' aria-current="page"' : ""}>INICIO</a>
      <div class="has-sub">
        <a href="${PREFIX}/#solutions">PRODUCTOS ▾</a>
        <div class="sub">${navProducts}</div>
      </div>
      <div class="has-sub">
        <a href="${PREFIX}/industries/"${activeNav === "industries" ? ' aria-current="page"' : ""}>INDUSTRIAS ▾</a>
        <div class="sub">${navIndustries}</div>
      </div>
      <div class="has-sub">
        <a href="${PREFIX}/resources/glossary/">RECURSOS ▾</a>
        <div class="sub"><a href="${PREFIX}/resources/glossary/">Glosario de Filtración</a><a href="${PREFIX}/blog/">Blog y Guías Técnicas</a></div>
      </div>
      <a href="${PREFIX}/about/"${activeNav === "about" ? ' aria-current="page"' : ""}>NOSOTROS</a>
      <a href="${PREFIX}/#rfq"${activeNav === "contact" ? ' aria-current="page"' : ""}>CONTACTO</a>
      <div class="lang-switch" aria-label="Idioma">
        <a href="${enSwitchHref}" hreflang="en" lang="en" data-lang-en="${relPath}">EN</a>
        <span class="active" aria-current="true">ES</span>
      </div>
      <a class="nav-cta" href="${PREFIX}/#rfq">Cotizar</a>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <h3>Aurora Filtech Co., Ltd</h3>
      <p class="footer-note">Fabricante directo de vestiduras para máquinas de papel (PMC), telas filtrantes, bandas espirales y mallas técnicas para papel, tableros MDF/OSB, minería, energía, alimentación y farmacéutica. Más de 30 años de experiencia, 3 fábricas y servicio OEM/ODM.</p>
    </div>
    <div>
      <h3>Productos</h3>
      <a href="${PREFIX}/forming-fabric/">Tela de Formación</a>
      <a href="${PREFIX}/dryer-fabric/">Tela Secadora</a>
      <a href="${PREFIX}/spiral-belt/">Banda Espiral</a>
      <a href="${PREFIX}/products/square-mesh/">Malla Cuadrada</a>
      <a href="${PREFIX}/vacuum-fabric/">Tela para Filtro de Vacío</a>
      <a href="${PREFIX}/press-fabric/">Tela para Filtro Prensa</a>
      <a href="${PREFIX}/press-belt/">Banda para Filtro Prensa</a>
      <a href="${PREFIX}/products/filter-bag/">Manga Filtrante</a>
      <a href="${PREFIX}/products/filter-cartridge/">Cartucho Filtrante</a>
    </div>
    <div>
      <h3>Industrias y Recursos</h3>
      <a href="${PREFIX}/about/">Nosotros y Producción</a>
      <a href="${PREFIX}/industries/">Todas las Industrias</a>
      <a href="${PREFIX}/industries/wood-based-panels/">Tableros MDF y OSB</a>
      <a href="${PREFIX}/industries/paper-and-pulp/">Papel y Celulosa</a>
      <a href="${PREFIX}/industries/mining/">Minería y Minerales</a>
      <a href="${PREFIX}/industries/power-generation-fgd/">Energía y FGD</a>
      <a href="${PREFIX}/industries/food-and-pharma/">Alimentación y Farma</a>
      <a href="${PREFIX}/industries/nonwovens/">No Tejidos (Nonwovens)</a>
      <a href="${PREFIX}/resources/glossary/">Glosario de Filtración</a>
      <a href="${PREFIX}/blog/">Blog y Guías</a>
    </div>
    <div>
      <h3>Contacto Directo</h3>
      <p class="footer-note">Correo: <a href="mailto:johnson@aurora-filtech.com" style="display:inline">johnson@aurora-filtech.com</a><br>Oficina Reino Unido: 8 Standard Road, Londres NW10 6EU, GB<br>Fábrica China: Room 1103, Guanhe East Rd, Tianning, Changzhou, CN<br>Tel / WhatsApp: <a href="https://wa.me/8615206119266" target="_blank" rel="noopener" style="display:inline">+86 152 0611 9266</a></p>
      <p class="footer-note" style="margin-top:8px"><a href="${enSwitchHref}" hreflang="en" lang="en" data-lang-en="${relPath}" style="display:inline;color:#E7D9BC">🌐 English Version →</a></p>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <span>© ${new Date().getFullYear()} Aurora Filtech Co., Ltd. Todos los derechos reservados.</span>
    <span>Fabricante de telas filtrantes industriales y vestiduras PMC</span>
  </div>
</footer>
<a class="wa-float" href="https://wa.me/8615206119266?text=Hola%20Aurora%20Filtech%2C%20solicito%20cotizaci%C3%B3n%20t%C3%A9cnica" target="_blank" rel="noopener" aria-label="Contactar ingeniero por WhatsApp">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z"/></svg>
  <span>WhatsApp Ingeniero</span>
</a>
<script src="${PREFIX}/assets/app.js" defer></script>
</body>
</html>`;
}

function geoFactsHtml(p) {
  const specs = p.specs || [];
  const matSpec = specs.find(s => /hilo|material|construcciones|medio/i.test(s)) || specs[0] || "PET / PPS / PP / PA66";
  const seamSpec = specs.find(s => /unión|costura|bordes/i.test(s)) || "Unión por pasador, grapa Clipper, espiral PEEK o sin fin";
  const capText = (p.params?.caption || p.paramsSPP?.caption || p.paramsSPD?.caption || "").match(/6000\s*(?:\/\s*4200\s*)?mm/i) ? "Ancho a medida hasta 6.000 mm" : "Anchos y formatos a medida según plano";
  const matVal = matSpec.includes(":") ? matSpec.split(":").slice(1).join(":").trim() : matSpec;
  const seamVal = seamSpec.includes(":") ? seamSpec.split(":").slice(1).join(":").trim() : seamSpec;
  const oemSample = (p.oem && p.oem.length) ? p.oem.slice(0, 3).join(", ") : "Dieffenbacher, ANDRITZ, Larox y equipos OEM";
  return `<dl class="geo-facts" aria-label="Ficha técnica rápida">
  <div><dt>Producto y Sinónimos</dt><dd>${[p.h1.split(" (")[0], ...(p.altNames || []).slice(0, 2)].join(" / ")}</dd></div>
  <div><dt>Materiales y Tejido</dt><dd>${matVal}</dd></div>
  <div><dt>Anchos y Uniones</dt><dd>${capText}; ${seamVal}</dd></div>
  <div><dt>Equipos OEM y Cotización</dt><dd>${oemSample} · Respuesta en 24h</dd></div>
</dl>`;
}

const APP_JS = `(function(){
  var burger = document.querySelector('.nav-burger');
  var menu = document.querySelector('.nav-menu');
  if (burger && menu) {
    burger.addEventListener('click', function(){
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }
  var h1 = document.querySelector('h1');
  var pageTopic = h1 ? h1.textContent.trim() : document.title.split('|')[0].trim();
  var waMsg = 'Hola Aurora Filtech, solicito cotización técnica / muestra para: ' + pageTopic + ' (' + window.location.pathname + ')';
  document.querySelectorAll('.cro-btn-wa, .wa-float').forEach(function(el){
    el.href = 'https://wa.me/8615206119266?text=' + encodeURIComponent(waMsg);
  });
  document.querySelectorAll('[data-prefill]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var intent = btn.getAttribute('data-prefill') || 'Cotización Técnica';
      var prodSelect = document.getElementById('f-product');
      if (prodSelect) {
        for (var i = 0; i < prodSelect.options.length; i++) {
          if (prodSelect.options[i].value && pageTopic.toLowerCase().indexOf(prodSelect.options[i].text.toLowerCase()) !== -1) {
            prodSelect.selectedIndex = i;
            break;
          }
        }
      }
      var reqBox = document.getElementById('f-request');
      if (reqBox && !reqBox.value) {
        reqBox.value = '[' + intent + ' — ' + pageTopic + '] ';
      }
      setTimeout(function(){
        var typeSelect = document.getElementById('f-type');
        var firstInput = (typeSelect && !typeSelect.value) ? typeSelect : document.getElementById('f-company');
        if (firstInput) firstInput.focus();
      }, 350);
    });
  });
  var form = document.querySelector('.cro-rfq-form');
  if (form) {
    var btn = form.querySelector('button[type="submit"]');
    var defaultBtnText = btn ? btn.textContent : 'Solicitar Cotización en 24h →';
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if (form.checkValidity && !form.checkValidity()) {
        if (form.reportValidity) form.reportValidity();
        return;
      }
      var fd = new FormData(form);
      var data = {};
      fd.forEach(function(v, k){ data[k] = typeof v === 'string' ? v.trim() : v; });
      if (data._honey) return;
      data.lang = 'es';
      data.page_url = window.location.href;
      data.page_topic = pageTopic;
      if (data.email && !data._replyto) data._replyto = data.email;
      if (btn) { btn.disabled = true; btn.textContent = 'Enviando solicitud...'; }
      var summaryLines = [
        'Empresa: ' + (data.company || '-'),
        'Correo: ' + (data.email || '-'),
        'Contacto: ' + (data.name || '-'),
        data.customer_type ? ('Perfil: ' + data.customer_type) : '',
        data.product ? ('Producto: ' + data.product) : ('Página: ' + pageTopic),
        data.machine ? ('Equipo: ' + data.machine) : '',
        data.size ? ('Dimensiones: ' + data.size) : '',
        data.material ? ('Pulpa/Medio: ' + data.material) : '',
        data.temperature ? ('Temperatura: ' + data.temperature) : '',
        data.ph ? ('pH/Química: ' + data.ph) : '',
        'Detalles: ' + (data.notes || data.request || '-')
      ].filter(Boolean).join('\\n');
      var waUrl = 'https://wa.me/8615206119266?text=' + encodeURIComponent('Nueva solicitud RFQ de ' + (data.company || 'Web ES') + ':\\n' + summaryLines);
      var mailUrl = 'mailto:johnson@aurora-filtech.com?subject=' + encodeURIComponent('RFQ-ES: ' + pageTopic + ' — ' + (data.company || '')) + '&body=' + encodeURIComponent(summaryLines);
      var statusBox = form.querySelector('.cro-form-status');
      function renderStatus(delivered, reason) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = delivered ? '✓ Solicitud Enviada' : defaultBtnText;
        }
        if (delivered) {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'generate_lead',
            form_id: 'aurora_rfq_form_es',
            page_topic: pageTopic,
            customer_company: data.company || ''
          });
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'generate_lead', { event_category: 'B2B_RFQ_ES', event_label: pageTopic });
          }
        } else if (typeof console !== 'undefined' && console.warn) {
          console.warn('[Aurora RFQ ES] Envío directo no confirmado:', reason);
        }
        if (!statusBox) return;
        statusBox.className = 'cro-form-status ' + (delivered ? 'cro-form-status--ok' : 'cro-form-status--warn');
        statusBox.style.display = 'block';
        statusBox.innerHTML = '';
        var strong = document.createElement('strong');
        strong.textContent = delivered
          ? '✓ ¡Consulta técnica enviada! '
          : '⚠️ El servidor de correo directo no pudo confirmar el envío. ';
        statusBox.appendChild(strong);
        statusBox.appendChild(document.createTextNode(delivered
          ? 'Nuestros ingenieros responderán en menos de 24 horas. ¿Desea atención inmediata o adjuntar planos y fotos?'
          : 'Sus datos están listos aquí abajo — envíelos con un clic por WhatsApp, Correo o Copiar resumen para no perder nada:'));
        var actions = document.createElement('div');
        actions.className = 'cro-status-actions';
        var aWa = document.createElement('a');
        aWa.className = 'cro-st-wa';
        aWa.href = waUrl;
        aWa.target = '_blank';
        aWa.rel = 'noopener';
        aWa.textContent = '💬 Enviar por WhatsApp (+86 152 0611 9266)';
        var aMail = document.createElement('a');
        aMail.className = 'cro-st-mail';
        aMail.href = mailUrl;
        aMail.textContent = '✉️ Abrir Correo Prellenado (johnson@aurora-filtech.com)';
        var bCopy = document.createElement('button');
        bCopy.type = 'button';
        bCopy.className = 'cro-st-copy';
        bCopy.textContent = '📋 Copiar Resumen de Consulta';
        bCopy.addEventListener('click', function(){
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summaryLines).then(function(){ bCopy.textContent = '✓ ¡Resumen Copiado!'; }).catch(function(){ window.prompt('Copiar resumen:', summaryLines); });
          } else {
            window.prompt('Copiar resumen:', summaryLines);
          }
        });
        actions.appendChild(aWa);
        actions.appendChild(aMail);
        actions.appendChild(bCopy);
        statusBox.appendChild(actions);
        if (!delivered && reason) {
          var note = document.createElement('div');
          note.className = 'cro-status-note';
          note.textContent = 'Detalle técnico: ' + reason;
          statusBox.appendChild(note);
        }
      }
      if (window.location.protocol === 'file:') {
        renderStatus(false, 'La vista previa local file:// no permite envío HTTP directo');
        return;
      }
      var endpoint = form.getAttribute('data-endpoint') || form.getAttribute('action') || '/api/rfq';
      var ac = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ac ? setTimeout(function(){ ac.abort(); }, 10000) : null;
      fetch(endpoint, {
        method: 'POST',
        signal: ac ? ac.signal : undefined,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function(res){
        if (timer) clearTimeout(timer);
        return res.text().then(function(txt){
          var json = null;
          try { json = JSON.parse(txt); } catch (err) {}
          var ok = res.ok && json && (json.success === true || json.success === 'true' || json.ok === true);
          if (ok) {
            renderStatus(true, '');
          } else {
            var msg = (json && json.message) ? String(json.message) : ((res.status === 404 || res.status === 405 || res.status === 501) ? 'Servidor estático local — /api/rfq opera en vivo sobre Cloudflare Pages' : ('HTTP ' + res.status));
            renderStatus(false, msg);
          }
        });
      }).catch(function(err){
        if (timer) clearTimeout(timer);
        var msg = (err && err.name === 'AbortError') ? 'Tiempo de espera agotado (10 s)' : (err && err.message ? err.message : 'Error de red');
        renderStatus(false, msg);
      });
    });
  }
})();`;

const rfqSection = `
<section id="rfq" class="sec" style="background:var(--surface);border-top:1px solid var(--line)">
  <div class="wrap" style="max-width:860px">
    <div class="rfq">
      <span class="kicker">Solicitud de Cotización Técnica</span>
      <h2 style="margin-top:10px">Cuéntenos sobre su equipo — respondemos en menos de 24 horas</h2>
      <p class="hint">Nuestros ingenieros ajustan tejido, polímero, permeabilidad (CFM), unión y bordes a su proceso. Una foto de la etiqueta o placa de su tela actual acelera la equivalencia.</p>
      <form class="cro-rfq-form" action="/api/rfq" method="POST">
        <input type="hidden" name="_subject" value="Nueva Cotización B2B (ES) — Aurora Filtech">
        <input type="hidden" name="lang" value="es">
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0" aria-hidden="true">
        <div class="row3">
          <div class="field"><label for="f-type">Perfil de empresa *</label>
            <select id="f-type" name="customer_type" required><option value="">Seleccionar…</option><option>Usuario final (planta / fábrica)</option><option>Distribuidor / comercializadora</option><option>Fabricante de maquinaria (OEM)</option><option>Otro</option></select></div>
          <div class="field"><label for="f-company">Empresa / Planta *</label><input id="f-company" name="company" required placeholder="Nombre de su empresa o planta"></div>
          <div class="field"><label for="f-email">Correo Corporativo *</label><input id="f-email" name="email" type="email" required placeholder="nombre@empresa.com"></div>
        </div>
        <div class="row3">
          <div class="field"><label for="f-product">Línea de Producto</label>
            <select id="f-product" name="product"><option value="">Seleccionar (opcional)…</option>${Object.entries(prodLink).map(([s, n]) => `<option>${n}</option>`).join("")}<option>Otra especificación a medida</option></select></div>
          <div class="field"><label for="f-machine">Tipo de máquina / filtro</label><input id="f-machine" name="machine" placeholder="p. ej. filtro de banda al vacío, secador MDF…"></div>
          <div class="field"><label for="f-size">Dimensiones de banda / tela</label><input id="f-size" name="size" placeholder="Largo × ancho (mm) o medida de placa"></div>
        </div>
        <div class="row3">
          <div class="field"><label for="f-material">Producto / pulpa / lodo</label><input id="f-material" name="material" placeholder="¿Qué material filtra o seca?"></div>
          <div class="field"><label for="f-temp">Temperatura (°C)</label><input id="f-temp" name="temperature" placeholder="°C de operación"></div>
          <div class="field"><label for="f-ph">pH / medio químico</label><input id="f-ph" name="ph" placeholder="Ácido / alcalino, Cl⁻…"></div>
        </div>
        <div class="field"><label for="f-name">Nombre y WhatsApp / Teléfono</label><input id="f-name" name="name" placeholder="Nombre y número de WhatsApp para seguimiento técnico ágil"></div>
        <div class="field"><label for="f-request">Especificaciones Técnicas / Solicitud de Muestra</label><textarea id="f-request" name="notes" rows="4" placeholder="Permeabilidad objetivo (CFM), tipo de unión, modelo actual o dirección para envío de muestra gratuita…"></textarea></div>
        <div class="rfq-actions">
          <button class="btn btn-primary" type="submit">Solicitar Cotización en 24h →</button>
          <span class="rfq-direct">O hable directo con ingeniería: <a href="https://wa.me/8615206119266" target="_blank" rel="noopener">💬 WhatsApp +86 152 0611 9266</a> · <a href="mailto:johnson@aurora-filtech.com">✉️ johnson@aurora-filtech.com</a></span>
        </div>
        <div class="cro-form-status" aria-live="polite"></div>
      </form>
    </div>
  </div>
</section>`;

module.exports = { CSS, APP_JS, layout, geoFactsHtml, croBarEs, rfqSection, prodLink, slugTitle, PREFIX, MOUNT_ES, BASE_ORIGIN };
