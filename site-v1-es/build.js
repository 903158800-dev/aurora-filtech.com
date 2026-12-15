// site-v1-es 主构建 —— 生成全套 26 页西语特制版、JSON-LD(es)、双向 hreflang、sitemap、llms.txt 与 /api/rfq
// 用法:
//   独立站点构建: node site-v1-es/build.js           (输出至 site-v1-es/)
//   挂载主站构建: node site-v1-es/build.js --mount-es (输出至 site-v1/es/)
const fs = require("fs");
const path = require("path");
const crypto = require("node:crypto");
const { BASE, BASE_ES, IMG, homeCards, products } = require("./data-products");
const { industries, applications, posts, glossary } = require("./data-site");
const { CSS, APP_JS, layout, geoFactsHtml, croBarEs, rfqSection, prodLink, PREFIX, MOUNT_ES } = require("./design");
const { dryerPage, vacuumPage, formingPage, spiralPage } = require("./pages-df-vf");
const { squareMeshPage, pressFabricPage, pressBeltPage, filterCartridgePage } = require("./pages-sm");
const { aboutPage } = require("./pages-eq");

const parentDir = path.join(__dirname, "../site-v1");
const OUT = MOUNT_ES ? path.join(parentDir, "es") : __dirname;
const datesPath = path.join(parentDir, "content-dates.json");
const dates = fs.existsSync(datesPath) ? JSON.parse(fs.readFileSync(datesPath, "utf8")) : { default: "2026-12-15", pages: {} };
const TODAY = dates.esDefault || dates.default;
const EN_DATE = dates.default;
const OG = `/qfy-content/uploads/2019/12/711b4e3ef611d676aa22b38c17cf53e4.jpg`;
const minifyCss = s => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*([{:;,}])\s*/g, "$1").replace(/;}/g, "}").replace(/\s+/g, " ").trim();
const sharedStyleContent = MOUNT_ES ? `/* Aurora Filtech V1.1 */${minifyCss(require("../site-v1/design").CSS)}` : `/* Aurora Filtech site-v1-es V1.2 */${minifyCss(CSS)}`;
const assetHash = s => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);
const assetUrls = {
  css: MOUNT_ES ? `/assets/versioned/style.${assetHash(sharedStyleContent)}.css` : `/assets/versioned/style-es.${assetHash(sharedStyleContent)}.css`,
  js: `/assets/versioned/app-es.${assetHash(APP_JS)}.js`
};
const manifestPath = path.join(parentDir, "media-manifest.json");
const media = MOUNT_ES && fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
function imageSizes(rel, tag = "", before = "") {
  const isHigh = /\bfetchpriority="high"/i.test(tag);
  if (rel === "index.html") {
    return isHigh
      ? "(max-width: 640px) calc(100vw - 32px), (max-width: 1060px) calc(100vw - 48px), 560px"
      : "(max-width: 640px) calc(100vw - 32px), (max-width: 1060px) 46vw, 380px";
  }
  if (isHigh || /class="(?:pp-hero|page-banner|eq-strip)"/.test(before)) {
    return "(max-width: 640px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 960px";
  }
  if (/class="(?:as-card|mini-gallery|duo-imgs|gallery|seam-card)/.test(before)) {
    return "(max-width: 640px) calc(100vw - 32px), (max-width: 860px) 46vw, 420px";
  }
  return "(max-width: 640px) calc(100vw - 32px), (max-width: 860px) calc(100vw - 36px), 480px";
}
function optimizeHtml(content, rel) {
  if (!MOUNT_ES) return content;
  return content
    .replace(`href="${PREFIX}/assets/style.css"`, `href="${assetUrls.css}"`)
    .replace(`src="${PREFIX}/assets/app.js"`, `src="${assetUrls.js}"`)
    .replace(/<img\b[^>]*>/g, (tag, offset, full) => {
      const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
      const entry = media[src];
      if (!entry) return tag;
      const before = full.slice(Math.max(0, offset - 120), offset);
      const sizes = imageSizes(rel, tag, before);
      const srcset = entry.variants.map(v => `${v.url} ${v.width}w`).join(", ");
      const fallbackWidth = sizes.includes("960px") ? 960 : 640;
      const fallback = entry.variants.find(v => v.width >= fallbackWidth) || entry.variants.at(-1);
      return tag.replace(`src="${src}"`, `src="${fallback.url}" data-source="${src}" srcset="${srcset}" sizes="${sizes}"`);
    })
    .replace(/<link rel="preload" as="image"[^>]*>/g, tag => {
      const url = tag.match(/href="([^"]+)"/)?.[1];
      const entry = media[url];
      if (!entry) return tag;
      const sizes = imageSizes(rel, 'fetchpriority="high"', "");
      const fallback = entry.variants.find(v => v.width >= (rel === "index.html" ? 640 : 960)) || entry.variants.at(-1);
      return tag.replace(`href="${url}"`, `href="${fallback.url}" imagesrcset="${entry.variants.map(v => `${v.url} ${v.width}w`).join(", ")}" imagesizes="${sizes}" type="image/webp"`);
    });
}

const renderedPages = [];
function write(rel, content, pageUrl = null) {
  const cleanRel = rel.replace(/^\/+/, "");
  if (cleanRel.endsWith(".html")) {
    content = optimizeHtml(content, cleanRel);
  }
  const fp = path.join(OUT, cleanRel);
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, content);
  if (pageUrl) renderedPages.push({ url: pageUrl, html: content });
  console.log("wrote", (MOUNT_ES ? "site-v1/es/" : "site-v1-es/") + cleanRel);
}

// ---------- JSON-LD (Español) ----------
const orgNode = {
  "@type": "Organization", "@id": `${BASE}/#organization`,
  name: "Aurora Filtech Co., Ltd", alternateName: "Aurora Filtech", url: `${BASE_ES}/`,
  logo: { "@type": "ImageObject", url: `${BASE}/aurora-logo.png`, width: 192, height: 192 },
  foundingDate: "1996",
  areaServed: "Worldwide",
  knowsAbout: [
    "Vestiduras para Máquinas de Papel (PMC)",
    "Telas de Formación",
    "Telas Secadoras Antiestáticas",
    "Bandas Espirales Filtrantes",
    "Telas para Filtros de Banda al Vacío",
    "Telas y Lonas para Filtro Prensa",
    "Malla Cuadrada de Poliéster",
    "Mangas Filtrantes para Colectores de Polvo"
  ],
  description: "Fabricante directo de vestiduras para máquinas de papel (PMC), telas filtrantes industriales, bandas espirales y mallas técnicas para papel, tableros MDF/OSB, minería, energía, alimentación y farmacéutica.",
  email: "johnson@aurora-filtech.com", telephone: "+8615206119266",
  address: [
    { "@type": "PostalAddress", streetAddress: "8 Standard Road", addressLocality: "London", postalCode: "NW10 6EU", addressCountry: "GB" },
    { "@type": "PostalAddress", streetAddress: "Room 1103, Guanhe East Rd, Tianning District", addressLocality: "Changzhou", addressCountry: "CN" }
  ],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: "johnson@aurora-filtech.com", telephone: "+8615206119266", availableLanguage: ["Spanish", "English", "Chinese"] }]
};

function productJsonld(p, extra = {}) {
  const graph = [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: extra.crumbs || [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: p.h1.split(" (")[0], item: p.url }] },
  ];
  if (p.banner) graph.push({ "@type": "ImageObject", "@id": p.url + `#image`, contentUrl: BASE + p.banner.url, encodingFormat: "image/jpeg", width: String(p.banner.w), height: String(p.banner.h), name: p.h1.split(" (")[0], caption: p.banner.caption, inLanguage: "es" });
  const prod = {
    "@type": "Product", "@id": p.url + "#product", name: p.h1.split(" (")[0], alternateName: p.altNames, description: p.pdesc, url: p.url,
    brand: { "@id": `${BASE}/#organization` }, manufacturer: { "@id": `${BASE}/#organization` },
    category: p.category || "Telas filtrantes industriales", keywords: p.keywords,
    inLanguage: "es",
    additionalProperty: (p.specs || []).map(s => {
      const idx = s.indexOf(":");
      return {
        "@type": "PropertyValue",
        name: idx > 0 ? s.slice(0, idx).trim() : "Especificación",
        value: idx > 0 ? s.slice(idx + 1).trim() : s
      };
    })
  };
  if (p.banner) prod.image = { "@id": p.url + "#image" };
  graph.push(prod);
  if (extra.videos && extra.videos.length) graph.push(...extra.videos);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

// ---------- 首页 ----------
function card(pcard) {
  return `<div class="solution-card">
  <figure>
    <a href="${PREFIX}/${pcard.slug}/"><img src="${pcard.img}" alt="${pcard.alt}" width="${pcard.w}" height="${pcard.h}" loading="lazy" decoding="async"></a>
    <figcaption>${pcard.caption}</figcaption>
  </figure>
  <div class="card-body">
    <h2><a href="${PREFIX}/${pcard.slug}/">${pcard.h2}</a></h2>
    <p>${pcard.first}</p>
    <div class="card-cols">
      <div><h3>Equipos</h3><ul>${pcard.equipment.map(e => `<li><strong>${e}</strong></li>`).join("")}</ul></div>
      <div><h3>Aplicaciones</h3><ul>${pcard.applications.map(a => `<li>${a}</li>`).join("")}</ul></div>
    </div>
  </div>
</div>`;
}

const homeJsonld = { "@context": "https://schema.org", "@graph": [orgNode,
  { "@type": "WebSite", "@id": `${BASE_ES}/#website`, url: `${BASE_ES}/`, name: "Aurora Filtech Español", publisher: { "@id": `${BASE}/#organization` }, inLanguage: "es" },
  {
    "@type": "ItemList",
    "@id": `${BASE_ES}/#solutions-list`,
    name: "Telas Filtrantes Industriales y Vestiduras PMC Aurora Filtech",
    itemListElement: homeCards.map((c, idx) => {
      const p = products[c.slug];
      return {
        "@type": "ListItem",
        position: idx + 1,
        name: p ? p.h1.split(" (")[0] : c.h2,
        url: p ? p.url : `${BASE_ES}/${c.slug}/`,
        description: p ? p.pdesc : c.first
      };
    })
  },
  ...homeCards.flatMap(c => {
    const p = products[c.slug]; if (!p) return [];
    return [
      { "@type": "ImageObject", "@id": `${BASE_ES}/#img-${c.slug.replace(/\//g, "-")}`, contentUrl: BASE + c.img, encodingFormat: "image/jpeg", width: String(c.w), height: String(c.h), name: p.h1.split(" (")[0], caption: c.caption.split(" — ")[0], description: `${c.alt}, fabricado por Aurora Filtech.`, inLanguage: "es" }
    ];
  })] };

const homeBody = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="kicker">Vestiduras PMC y Telas Filtrantes Industriales</span>
      <h1>Filtración Industrial de <em>Alta Precisión.</em></h1>
      <p class="lede">Telas de formación, telas secadoras antiestáticas, bandas espirales y lonas para filtro prensa — tejidas a la medida exacta de su máquina para papeleras, plantas de tableros MDF/OSB, minería e industria alimentaria.</p>
      <div class="hero-stats">
        <div><b>30+</b><span>Años de Exp.</span></div>
        <div><b>3</b><span>Fábricas</span></div>
        <div><b>Global</b><span>Estándar ISO/OEM</span></div>
      </div>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#solutions">Ver Soluciones</a>
        <a class="btn btn-ghost" href="#rfq">Solicitar Cotización</a>
      </div>
      <div class="hero-trust">
        <span>✓ Oficina en Londres (Reino Unido)</span>
        <span>✓ Telares Dornier alemanes hasta 6.000 mm</span>
        <span>✓ Ex-fabricante OEM para marcas europeas</span>
      </div>
    </div>
    <figure class="hero-photo">
      <img src="${IMG.h1}" alt="Telares industriales Dornier tejiendo telas filtrantes en la planta de Aurora Filtech" width="2048" height="772" loading="eager" fetchpriority="high" decoding="async" style="aspect-ratio:2048/772;object-fit:cover">
      <figcaption>Planta de tejido climatizada de Aurora Filtech — telares alemanes Dornier de gran ancho.</figcaption>
    </figure>
  </div>
</section>

<section id="why-us" class="why">
  <div class="wrap why-grid">
    <div>
      <span class="kicker">Por Qué Elegirnos</span>
      <h2 style="margin-top:12px">Calidad europea directa de fábrica, de la extrusión a la costura</h2>
      <p>Aurora Filtech combina más de 30 años de experiencia textil técnica con tecnología de tejido alemana para fabricar medios filtrantes de mayor vida útil y estabilidad dimensional. Desde la extrusión propia de monofilamentos hasta el termofijado, corte láser y empalme automatizado, controlamos cada etapa en nuestras 3 plantas. También fabricamos bajo marca privada (OEM/ODM) para distribuidores regionales y fabricantes de equipos en España y América Latina.</p>
    </div>
    <figure class="why-photo">
      <img src="/qfy-content/uploads/live/peek-yarn.jpg" alt="Bobina de monofilamento PEEK de extrusión propia en Aurora Filtech" width="700" height="291" loading="lazy" decoding="async">
      <figcaption>Extrusión propia de monofilamentos (PET, PPS, PEEK, PA66) — trazabilidad total desde el hilo.</figcaption>
    </figure>
  </div>
  <div class="wrap">
    <div class="feature-list">
      <div class="feature"><b>Monofilamento propio</b><span>Extrusión interna para garantizar diámetro y tenacidad uniformes.</span></div>
      <div class="feature"><b>Tecnología alemana</b><span>Telares Dornier y termofijado de precisión hasta 6.000 mm de ancho.</span></div>
      <div class="feature"><b>Uniones de alta resistencia</b><span>Costuras espirales PEEK, pasador, Clipper o bandas sin fin listas para montar.</span></div>
      <div class="feature"><b>Experiencia OEM europea</b><span>Histórico proveedor OEM para casas europeas — mismas tolerancias, precio directo.</span></div>
      <div class="feature"><b>Cadena integral en planta</b><span>Hilatura, urdido, tejido Dornier, termofijado, corte láser y confección. <a href="${PREFIX}/about/">Ver línea de producción →</a></span></div>
    </div>
  </div>
</section>

<section id="solutions">
  <div class="wrap">
    <div class="sec-head">
      <span class="kicker">Catálogo Técnico</span>
      <h2 class="sec-title" style="margin-top:10px">NUESTRAS SOLUCIONES</h2>
      <p>Telas filtrantes, vestiduras para papel, bandas espirales y mallas cuadradas diseñadas para cada equipo de proceso. Cada línea incluye tabla de ensayos de fábrica y garantía de ajuste OEM.</p>
    </div>
    <div class="solutions">
${homeCards.map(card).join("\n")}
    </div>
    <div class="ind-strip">
      ${Object.values(industries).map(i => `<a href="${PREFIX}${i.url}">${i.name}</a>`).join("")}
    </div>
  </div>
</section>
${rfqSection}`;

// ---------- 通用产品页模板 ----------
function prodParams(p) {
  return `<table class="spec-table">
<caption>${p.params.caption}</caption>
<thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
<tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
</table>`;
}

function productPage(p) {
  const bannerBlock = p.banner
    ? `<div class="page-banner" style="margin:36px auto 0;padding:0 24px;max-width:${p.banner.maxW}px"><figure><img src="${p.banner.url}" alt="${p.banner.alt}" width="${p.banner.w}" height="${p.banner.h}" loading="eager" fetchpriority="high" decoding="async"><figcaption>${p.banner.caption}</figcaption></figure></div>`
    : "";

  return `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>${p.h1.split(" (")[0]}</span></nav>
    <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
    <h1>${p.h1}</h1>
    <p class="lede">${p.pdesc}</p>
    ${croBarEs()}
  </div>
</section>
<section>
  <div class="wrap article">
    <p>${p.intro}</p>
    ${bannerBlock}
    ${p.gallery && p.gallery.length ? `<div class="gallery" style="margin-top:30px">${p.gallery.map(g => `<figure style="max-width:${g.maxW || 800}px"><img src="${g.url}" alt="${g.alt}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"><figcaption>${g.caption}</figcaption></figure>`).join("")}</div>` : ""}
    ${p.note ? `<div class="oem-note">${p.note}</div>` : ""}
    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    ${prodParams(p)}
    <div class="accounting"><span class="ico">Σ</span><p><b>Criterio de costo operativo.</b> ${p.accounting}</p></div>
    <h2>Aplicaciones principales</h2>
    <ul class="apps-list">${p.apps.map(a => `<li>${a}</li>`).join("")}</ul>
    <div class="oem-box">
      <h3>Compatibilidad con equipos y plataformas OEM</h3>
      <p>${p.oem.join(" · ")}</p>
    </div>
    <h2>Especificaciones de suministro</h2>
    <ul class="spec-list">${p.specs.map(s => `<li>${s}</li>`).join("")}</ul>
    <p>Explorar por industria: ${p.industries.map(i => `<a href="${PREFIX}/industries/${i}/">${industries[i].name}</a>`).join(" · ")}. Relacionados: ${p.related.map(r => `<a href="${PREFIX}/${r}/">${prodLink[r] || r}</a>`).join(" · ")}.</p>
    <h2>Preguntas Frecuentes</h2>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>
    <div class="related">
      <h2>Productos y Guías Relacionadas</h2>
      <div class="related-grid">
        ${p.related.map(r => `<a href="${PREFIX}/${r}/">${prodLink[r] || r} →</a>`).join("")}
        ${p.industries.slice(0, 1).map(i => `<a href="${PREFIX}/industries/${i}/">Sector ${industries[i].name} →</a>`).join("")}
      </div>
    </div>
    <div class="cta-band">
      <div><h2>Solicite cotización de ${p.h1.split(" (")[0].toLowerCase()}</h2><p>Envíe modelo de equipo, medidas y condiciones de operación — respuesta técnica en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>
${rfqSection}`;
}

// ---------- 行业页 ----------
const NW_DIMS = {
  "nw-diag-spunlaid.jpg":[524,333], "nw-diag-airlaid.jpg":[524,333], "nw-diag-drylaid.jpg":[524,333], "nw-diag-wetlaid.jpg":[524,333],
  "nw-pr-spunlaid.jpg":[300,210], "nw-pr-airlaid.jpg":[300,210], "nw-pr-drylaid.jpg":[302,212], "nw-pr-wetlaid.jpg":[278,209],
  "nw-seam-single.jpg":[300,210], "nw-seam-double.jpg":[292,210], "nw-seam-endless.jpg":[281,186],
};
const nwDim = f => { const d = NW_DIMS[f.split("/").pop()]; return d ? ` width="${d[0]}" height="${d[1]}"` : ""; };

function industryPage(key) {
  const ind = industries[key];
  return `
<section class="ind-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/industries/">Industrias</a> › <span>${ind.name}</span></nav>
    <span class="kicker">${ind.kicker}</span>
    <h1 style="margin-top:12px">${ind.name}</h1>
    <p class="lede">${ind.title.split("|")[0].trim()} — telas, bandas y mallas adaptadas a cada etapa del proceso productivo.</p>
    ${croBarEs()}
  </div>
</section>
${ind.banner ? `
<figure class="pp-hero ind-banner">
  <img src="${ind.banner.img}" alt="${ind.banner.alt}" width="${ind.banner.w}" height="${ind.banner.h}" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>${ind.banner.cap}</figcaption>
</figure>` : ""}
<section>
  <div class="wrap article">
    <p>${ind.intro}</p>
    <h2>Soluciones por etapa del proceso</h2>
    <div class="proc-list">
      ${ind.processes.map((pr, i) => pr.vid ? `
      <div class="app-row app-minor${i % 2 ? " rev" : ""}">
        <figure class="app-img">
          <video controls preload="metadata" playsinline width="640" height="480" poster="${pr.poster}"><source src="${pr.vid}" type="video/mp4">${pr.t}</video>
          <figcaption>${pr.cap}</figcaption>
        </figure>
        <div class="app-txt">
          <h3>${pr.t}</h3>
          ${pr.tag ? `<p class="app-tag">${pr.tag}</p>` : ""}
          <p>${pr.txt}</p>
          <p class="app-links"><a href="${PREFIX}/${pr.link}/">${prodLink[pr.link] || "Ver producto"} →</a></p>
        </div>
      </div>` : pr.gallery ? `
      <div class="proc-item">
        <h3>${pr.t}</h3>
        <div class="mini-gallery three">
          ${pr.gallery.map(g => `<figure><img src="${g.src}" alt="${g.alt}"${nwDim(g.src)} loading="lazy" decoding="async"><figcaption>${g.cap || ""}</figcaption></figure>`).join("\n          ")}
        </div>
        <p>${pr.txt}</p>
      </div>` : pr.imgs ? `
      <div class="app-row app-minor${i % 2 ? " rev" : ""}">
        <figure class="app-img">
          <div class="duo-imgs">
            ${pr.imgs.map((im, k) => `<img src="${im}" alt="${pr.alts[k] || pr.t}"${nwDim(im)} loading="lazy" decoding="async">`).join("\n            ")}
          </div>
          <figcaption>${pr.cap}</figcaption>
        </figure>
        <div class="app-txt">
          <h3>${pr.t}</h3>
          ${pr.tag ? `<p class="app-tag">${pr.tag}</p>` : ""}
          <p>${pr.txt}</p>
          <p class="app-links"><a href="${PREFIX}/${pr.link}/">${prodLink[pr.link] || "Ver producto"} →</a></p>
        </div>
      </div>` : pr.img ? `
      <div class="app-row app-minor${i % 2 ? " rev" : ""}">
        <figure class="app-img">
          <img src="${pr.img}" alt="${pr.alt}" width="${pr.w}" height="${pr.h}" loading="lazy" decoding="async">
          <figcaption>${pr.cap}</figcaption>
        </figure>
        <div class="app-txt">
          <h3>${pr.t}</h3>
          ${pr.tag ? `<p class="app-tag">${pr.tag}</p>` : ""}
          <p>${pr.txt}</p>
          <p class="app-links"><a href="${PREFIX}/${pr.link}/">${prodLink[pr.link] || "Ver producto"} →</a></p>
        </div>
      </div>` : `
      <div class="proc-item">
        <h3><a href="${PREFIX}/${pr.link}/">${pr.t}</a></h3>
        <p>${pr.txt}</p>
      </div>`).join("\n      ")}
    </div>
    <div class="oem-note"><strong>Compatibilidad de plataforma.</strong> ${ind.oemNote}</div>
    <div class="related">
      <h2>Productos para esta industria</h2>
      <div class="related-grid">${ind.related.map(r => `<a href="${PREFIX}/${r}/">${prodLink[r] || r} →</a>`).join("")}</div>
    </div>
    <div class="cta-band">
      <div><h2>Solicite el paquete de telas para ${ind.name.toLowerCase()}</h2><p>Modelo de línea + condiciones de trabajo = especificación lista en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>
${rfqSection}`;
}

// ---------- 应用页 ----------
function appPage(key) {
  const ap = applications[key];
  const parent = key === "wood-mesh-belts" ? "wood-based-panels" : null;
  return `
<section class="ind-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/industries/">Industrias</a>${parent ? ` › <a href="${PREFIX}/industries/${parent}/">${industries[parent].name}</a>` : ""} › <span>${ap.name}</span></nav>
    <span class="kicker">${ap.kicker}</span>
    <h1 style="margin-top:12px">${ap.name}</h1>
    <p class="lede">${ap.title.split("|")[0].trim()} — selección de mallas y bandas técnicas para esta aplicación.</p>
    ${croBarEs()}
  </div>
</section>
<section>
  <div class="wrap article">
    <p>${ap.intro}</p>
    <h2>Selección por función</h2>
    <div class="proc-list">
      ${ap.sections.map(s => `<div class="proc-item">
        <h3><a href="${PREFIX}/${s.link}/">${s.t}</a></h3>
        <p>${s.txt}</p>
      </div>`).join("\n      ")}
    </div>
    <div class="oem-note"><strong>Compatibilidad OEM.</strong> ${ap.oemNote}</div>
    <div class="related">
      <h2>Productos para esta aplicación</h2>
      <div class="related-grid">${ap.related.map(r => `<a href="${PREFIX}/${r}/">${prodLink[r] || r} →</a>`).join("")}</div>
    </div>
    <div class="cta-band">
      <div><h2>Envíenos los datos de su banda actual</h2><p>Plano, etiqueta técnica o fotografía — cotizamos el equivalente directo de fábrica.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>
${rfqSection}`;
}

// ---------- 博客 ----------
function blogBody() {
  return `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/resources/glossary/">Recursos</a> › <span>Blog</span></nav>
    <h1>Blog y Guías Técnicas</h1>
    <p class="lede">Guías prácticas de selección y criterios de mantenimiento redactados por nuestros ingenieros a partir de consultas reales en planta.</p>
  </div>
</section>
<section>
  <div class="wrap article">
    <div class="blog-index">
      ${Object.entries(posts).map(([slug, post]) => `<a href="${PREFIX}${post.url}">
        <div class="post-meta"><span class="tag">${post.tag}</span><time datetime="${post.date}">${post.date}</time></div>
        <h2>${post.title}</h2>
        <p>${post.desc}</p>
      </a>`).join("\n      ")}
    </div>
  </div>
</section>
${rfqSection}`;
}

function postPage(slug) {
  const post = posts[slug];
  const jsonld = { "@context": "https://schema.org", "@graph": [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: "Blog y Guías", item: `${BASE_ES}/blog/` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${BASE_ES}${post.url}` }] },
    { "@type": "Article", headline: post.title, description: post.desc, image: `${BASE}${OG}`, datePublished: `${post.date}T08:00:00+08:00`, dateModified: `${TODAY}T08:00:00+08:00`,
      author: { "@id": `${BASE}/#organization` }, publisher: { "@id": `${BASE}/#organization` }, inLanguage: "es", mainEntityOfPage: `${BASE_ES}${post.url}` },
  ] };
  const rewriteInternalLinks = htmlStr => htmlStr.replace(/href="\/(forming-fabric|dryer-fabric|spiral-belt|vacuum-fabric|press-fabric|press-belt|products\/[^"]+|industries\/[^"]+|blog\/[^"]+|about\/|resources\/[^"]+)"/g, `href="${PREFIX}/$1"`);
  return { jsonld: JSON.stringify(jsonld), body: `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/blog/">Blog</a> › <span>${post.tag}</span></nav>
    <div class="post-meta"><span class="tag">${post.tag}</span><time datetime="${post.date}">${post.date}</time></div>
    <h1 style="max-width:24em">${post.title}</h1>
  </div>
</section>
<section>
  <div class="wrap article post-body">
    ${post.body.map(([t, c]) => t === "h2" ? `<h2>${c}</h2>` : t === "p" ? `<p>${rewriteInternalLinks(c)}</p>` : `<ul>${c.map(li => `<li>${rewriteInternalLinks(li)}</li>`).join("")}</ul>`).join("\n    ")}
    ${post.related && post.related.length ? `<div class="related">
      <h2>Productos y Guías Relacionadas</h2>
      <div class="related-grid">
        ${post.related.map(r => `<a href="${PREFIX}/${r}/">${prodLink[r] || r} →</a>`).join("")}
      </div>
    </div>` : ""}
    <div class="cta-band">
      <div><h2>¿Necesita especificar esta tela para su equipo?</h2><p>Nuestros ingenieros ajustan construcción, permeabilidad (CFM) y tipo de unión a su proceso.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>
${rfqSection}` };
}

// ---------- 术语表 ----------
const rewriteGlossLinks = s => s.replace(/href="\/([^"]+)"/g, `href="${PREFIX}/$1"`);
const glossBody = `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/resources/glossary/">Recursos</a> › <span>Glosario</span></nav>
    <h1>Glosario de Filtración Industrial y Vestiduras PMC</h1>
    <p class="lede">Terminología técnica en español para España y América Latina — telas de formación, bandas espirales, lonas de filtro prensa y colectores de polvo.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <h2 class="sec-title" style="margin-bottom:24px;font-size:1.5rem">Términos Clave de Filtración y Tejido Técnico (A–Z)</h2>
    <dl class="gloss">
      ${glossary.map(([t, d]) => `<div><dt>${t}</dt><dd>${rewriteGlossLinks(d)}</dd></div>`).join("\n      ")}
    </dl>
  </div>
</section>
${rfqSection}`;

// ---------- 输出 ----------
if (MOUNT_ES) {
  const verDir = path.join(parentDir, "assets/versioned");
  fs.mkdirSync(verDir, { recursive: true });
  fs.writeFileSync(path.join(parentDir, assetUrls.js.slice(1)), APP_JS);
  fs.rmSync(path.join(OUT, "assets"), { recursive: true, force: true });
} else {
  write("assets/style.css", sharedStyleContent);
  write("assets/app.js", APP_JS);
}
write("index.html", layout({
  url: `${BASE_ES}/`,
  title: "Aurora Filtech | Telas Filtrantes y Vestiduras PMC",
  desc: "Fabricante directo de telas de formación, telas secadoras antiestáticas, bandas espirales, lonas para filtro prensa y mangas filtrantes. 30+ años, OEM/ODM.",
  type: "website", jsonld: JSON.stringify(homeJsonld), body: homeBody, activeNav: "home", og: IMG.h1, preload: IMG.h1
}), `${BASE_ES}/`);

for (const [slug, p] of Object.entries(products)) {
  let body;
  if (slug === "dryer-fabric") body = dryerPage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "forming-fabric") body = formingPage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "spiral-belt") body = spiralPage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "products/square-mesh") body = squareMeshPage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "press-fabric") body = pressFabricPage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "press-belt") body = pressBeltPage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "products/filter-cartridge") body = filterCartridgePage(p, PREFIX, croBarEs) + rfqSection;
  else if (slug === "vacuum-fabric") body = vacuumPage(p, PREFIX, croBarEs) + rfqSection;
  else body = productPage(p);
  // Rewrite any internal root links inside p.intro to honour PREFIX
  body = body.replace(/href="\/(forming-fabric|dryer-fabric|spiral-belt|vacuum-fabric|press-fabric|press-belt|products\/[^"]+|industries\/[^"]+|blog\/[^"]+|about\/)"/g, `href="${PREFIX}/$1"`);
  const artIdx = body.indexOf('class="wrap article"');
  if (artIdx !== -1) {
    const closeP = body.indexOf("</p>", artIdx);
    if (closeP !== -1) {
      body = body.slice(0, closeP + 4) + "\n    " + geoFactsHtml(p) + body.slice(closeP + 4);
    }
  }
  const extra = slug === "dryer-fabric" ? {
    videos: [
      { "@type": "VideoObject", name: "Banda pre-prensa antiestática operando en línea MDF", description: "Banda secadora antiestática Aurora operando en la sección de pre-prensa de una planta de tableros MDF tipo Dieffenbacher.", thumbnailUrl: `${BASE}/qfy-content/uploads/df/hero.jpg`, contentUrl: `${BASE}/qfy-content/uploads/df/prepress.mp4`, uploadDate: "2026-09-10T08:00:00+08:00", inLanguage: "es" },
      { "@type": "VideoObject", name: "Banda recubierta de silicona 4106S en producción de tableros", description: "Banda secadora 4106S con recubrimiento de silicona de alta temperatura en producción continua de MDF.", thumbnailUrl: `${BASE}/qfy-content/uploads/df/silicone.jpg`, contentUrl: `${BASE}/qfy-content/uploads/df/silicon.mp4`, uploadDate: "2026-09-10T08:00:00+08:00", inLanguage: "es" },
    ]
  } : {};
  write(`${slug}/index.html`, layout({ url: p.url, title: p.title, desc: p.desc, type: "product", jsonld: productJsonld(p, extra), body, activeNav: "products", og: p.banner ? p.banner.url : "", preload: p.banner ? p.banner.url : "" }), p.url);
}

write("about/index.html", layout({
  url: `${BASE_ES}/about/`,
  title: "Nosotros | Fabricante de Telas Filtrantes | Aurora Filtech",
  desc: "Aurora Filtech: más de 30 años tejiendo vestiduras PMC y telas filtrantes en 3 plantas propias. Extrusión de hilo, telares alemanes Dornier y corte láser.",
  type: "website",
  og: "/qfy-content/uploads/eq/eq-hero.jpg",
  jsonld: JSON.stringify({ "@context": "https://schema.org", "@graph": [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: "Nosotros", item: `${BASE_ES}/about/` }] },
    { "@type": "AboutPage", name: "Sobre Aurora Filtech", url: `${BASE_ES}/about/`, inLanguage: "es", dateModified: `${TODAY}T08:00:00+08:00`, publisher: { "@id": `${BASE}/#organization` } }] }),
  body: aboutPage(PREFIX) + rfqSection, activeNav: "about"
}), `${BASE_ES}/about/`);

for (const key of Object.keys(industries)) {
  const ind = industries[key];
  const indGraph = [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: "Industrias", item: `${BASE_ES}/industries/` },
      { "@type": "ListItem", position: 3, name: ind.name, item: `${BASE_ES}${ind.url}` }] },
    { "@type": "CollectionPage", name: ind.name, description: ind.desc, url: `${BASE_ES}${ind.url}`, inLanguage: "es", dateModified: `${TODAY}T08:00:00+08:00`, publisher: { "@id": `${BASE}/#organization` } }
  ];
  if (key === "wood-based-panels") {
    indGraph.push({ "@type": "VideoObject", name: "Banda pre-prensa antiestática filmada en planta MDF", description: "Banda antiestática Aurora trabajando en la pre-prensa continua de una planta MDF tipo Dieffenbacher.", thumbnailUrl: `${BASE}/qfy-content/uploads/df/as-mono.jpg`, contentUrl: `${BASE}/qfy-content/uploads/df/prepress.mp4`, uploadDate: "2026-09-10T08:00:00+08:00", inLanguage: "es" });
  }
  write(`${ind.url}index.html`, layout({ url: `${BASE_ES}${ind.url}`, title: ind.title, desc: ind.desc, type: "website",
    og: ind.banner ? ind.banner.img : "",
    jsonld: JSON.stringify({ "@context": "https://schema.org", "@graph": indGraph }),
    body: industryPage(key), activeNav: "industries" }), `${BASE_ES}${ind.url}`);
}

write("industries/index.html", layout({
  url: `${BASE_ES}/industries/`,
  title: "Industrias que Atendemos | Telas Filtrantes | Aurora Filtech",
  desc: "Telas filtrantes y bandas técnicas por sector industrial: tableros MDF y OSB, papel y celulosa, minería, energía FGD, alimentación, farma y no tejidos.",
  type: "website",
  activeNav: "industries",
  jsonld: JSON.stringify({ "@context": "https://schema.org", "@graph": [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: "Industrias", item: `${BASE_ES}/industries/` }] },
    { "@type": "CollectionPage", name: "Industrias que Atendemos", description: "Telas filtrantes y bandas por sector industrial: tableros MDF/OSB, papel y celulosa, minería, energía FGD, alimentación y no tejidos.", url: `${BASE_ES}/industries/`, inLanguage: "es", dateModified: `${TODAY}T08:00:00+08:00`, publisher: { "@id": `${BASE}/#organization` } }
  ] }),
  body: `<section class="page-hero"><div class="wrap"><nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <span>Industrias</span></nav><h1>Industrias que Atendemos</h1><p class="lede">Telas filtrantes, vestiduras y bandas diseñadas para cada etapa crítica de su sector productivo.</p></div></section>
<section><div class="wrap"><h2 class="sec-title" style="margin-bottom:20px;font-size:1.5rem">Sectores Industriales y Aplicaciones Específicas</h2><div class="related-grid">${Object.values(industries).map(i => `<a href="${PREFIX}${i.url}">${i.name} →</a>`).join("")}${Object.values(applications).map(a => `<a href="${PREFIX}${a.url}">${a.name} →</a>`).join("")}</div></div></section>${rfqSection}`
}), `${BASE_ES}/industries/`);

for (const key of Object.keys(applications)) {
  const ap = applications[key];
  const parent = key === "wood-mesh-belts" ? industries["wood-based-panels"] : null;
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
    { "@type": "ListItem", position: 2, name: "Industrias", item: `${BASE_ES}/industries/` },
  ];
  if (parent) {
    crumbs.push({ "@type": "ListItem", position: 3, name: parent.name, item: `${BASE_ES}${parent.url}` });
    crumbs.push({ "@type": "ListItem", position: 4, name: ap.name, item: `${BASE_ES}${ap.url}` });
  } else {
    crumbs.push({ "@type": "ListItem", position: 3, name: ap.name, item: `${BASE_ES}${ap.url}` });
  }
  write(`${ap.url}index.html`, layout({ url: `${BASE_ES}${ap.url}`, title: ap.title, desc: ap.desc, type: "website",
    og: "/qfy-content/uploads/df/sq-sem.jpg",
    jsonld: JSON.stringify({ "@context": "https://schema.org", "@graph": [
      orgNode,
      { "@type": "BreadcrumbList", itemListElement: crumbs },
      { "@type": "CollectionPage", name: ap.name, description: ap.desc, url: `${BASE_ES}${ap.url}`, inLanguage: "es", dateModified: `${TODAY}T08:00:00+08:00`, publisher: { "@id": `${BASE}/#organization` } }] }),
    body: appPage(key), activeNav: "industries" }), `${BASE_ES}${ap.url}`);
}

write("blog/index.html", layout({
  url: `${BASE_ES}/blog/`,
  title: "Blog y Guías | Filtración y Vestiduras PMC | Aurora Filtech",
  desc: "Guías prácticas de selección de telas de formación, bandas espirales, uniones PTFE y filtración industrial escritas por los ingenieros de Aurora Filtech.",
  type: "website",
  jsonld: JSON.stringify({ "@context": "https://schema.org", "@graph": [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: "Blog y Guías", item: `${BASE_ES}/blog/` }] },
    { "@type": "Blog", name: "Blog Técnico Aurora Filtech", description: "Guías prácticas de selección de vestiduras PMC y telas filtrantes industriales.", url: `${BASE_ES}/blog/`, inLanguage: "es", dateModified: `${TODAY}T08:00:00+08:00`, publisher: { "@id": `${BASE}/#organization` } }
  ] }),
  body: blogBody()
}), `${BASE_ES}/blog/`);

for (const slug of Object.keys(posts)) {
  const { jsonld, body } = postPage(slug);
  write(`${posts[slug].url}index.html`, layout({ url: `${BASE_ES}${posts[slug].url}`, title: posts[slug].seoTitle || `${posts[slug].title} | Aurora Filtech`, desc: posts[slug].desc, type: "article", jsonld, body }), `${BASE_ES}${posts[slug].url}`);
}

write("resources/glossary/index.html", layout({
  url: `${BASE_ES}/resources/glossary/`,
  title: "Glosario de Filtración y PMC en Español | Aurora Filtech",
  desc: "Glosario técnico de filtración industrial y vestiduras PMC: tela de formación, permeabilidad CFM, hilos de relleno, lona para filtro prensa y manga filtrante.",
  type: "website", jsonld: JSON.stringify({ "@context": "https://schema.org", "@graph": [
    orgNode,
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${BASE_ES}/` },
      { "@type": "ListItem", position: 2, name: "Glosario de Filtración", item: `${BASE_ES}/resources/glossary/` }] },
    {
      "@type": "DefinedTermSet",
      name: "Glosario de Filtración Industrial y Vestiduras PMC",
      url: `${BASE_ES}/resources/glossary/`,
      inLanguage: "es",
      dateModified: `${TODAY}T08:00:00+08:00`,
      publisher: { "@id": `${BASE}/#organization` },
      hasDefinedTerm: glossary.map(([t, d]) => ({
        "@type": "DefinedTerm",
        name: t,
        description: d.replace(/<[^>]+>/g, "")
      }))
    }
  ] }),
  body: glossBody
}), `${BASE_ES}/resources/glossary/`);

const mdTable = t => {
  if (!t || !t.head || !t.rows) return "";
  return [
    t.caption ? `**${t.caption}**\n` : "",
    "| " + t.head.join(" | ") + " |",
    "| " + t.head.map(() => "---").join(" | ") + " |",
    ...t.rows.map(r => "| " + r.join(" | ") + " |")
  ].filter(Boolean).join("\n");
};

const llmsCore = `# Aurora Filtech Co., Ltd — Edición en Español (${BASE_ES}/)

> Fabricante directo de telas filtrantes industriales, vestiduras para máquinas de papel (PMC), bandas espirales y mallas técnicas. Más de 30 años de experiencia, 3 fábricas en China y oficina en Londres (Reino Unido), extrusión propia de monofilamentos, telares alemanes Dornier (anchos hasta 6.000 mm), termofijado, corte láser y uniones automatizadas. Servicio OEM/ODM para España y América Latina.

## Catálogo Técnico Completo para IA
- [Catálogo Completo de Ingeniería y Tablas de Ensayo](${BASE_ES}/llms-full.txt): Todos los modelos, permeabilidad al aire (CFM), diámetros de hilo, compatibilidad OEM y glosario técnico en español.

## Líneas Principales de Producto
- [Tela de Formación (Malla Formadora)](${BASE_ES}/forming-fabric/): Construcciones de 1 capa a 3 capas SSB en poliéster antihidrólisis para máquinas de papel, no tejidos y lámina de grafito flexible.
- [Tela Secadora (Banda Secadora Antiestática)](${BASE_ES}/dryer-fabric/): Bandas antiestáticas (lavado de lana y tableros MDF/OSB, modelos 12804TK y 16804K), banda siliconada 4106S, bandas espirales, malla cuadrada y telas secadoras de hilo plano.
- [Banda Espiral (Tela Espiral)](${BASE_ES}/spiral-belt/): Bandas secadoras abiertas SP-D (875–1016 CFM, sin hilos de relleno) y bandas filtrantes SP-P (325–783 CFM, 2–5 hilos de relleno redondos o planos) en PET, PPS (~240 °C) y grados con PTFE.
- [Malla Cuadrada de Poliéster](${BASE_ES}/products/square-mesh/): Malla plana 1/1 termofijada de monofilamento PET (aberturas de 400–2100 µm, hasta 1750 CFM, estable hasta 180 °C) y mallas de tamizado 40–200 mesh.
- [Tela para Filtro de Vacío](${BASE_ES}/vacuum-fabric/): Bandas y paños para filtros horizontales de banda al vacío, filtros de discos y tambor (modelos 610, 617, 620, 623, 623A y serie PP MD) para yeso FGD, ácido fosfórico y concentrados mineros.
- [Tela para Filtro Prensa (Lona / Paño Filtrante)](${BASE_ES}/press-fabric/): Telas, lonas y paños de monofilamento, multifilamento y algodón (serie Z, 1–200 µm) para filtros prensa de cámaras, placas de membrana y filtros verticales tipo Larox (hasta 16 bar).
- [Banda para Filtro Prensa (Banda Deshidratadora)](${BASE_ES}/press-belt/): Bandas tejidas de deshidratación (modelos 601, 603, 604, 608, 613, 626, 656 poliamida PA66, 701) para filtros prensa de banda.
- [Manga Filtrante (Colector de Polvo)](${BASE_ES}/products/filter-bag/): Mangas para filtros de mangas en PET, PPS, Nomex, P84 y membrana de PTFE.
- [Cartucho Filtrante Industrial](${BASE_ES}/products/filter-cartridge/): Cartuchos plisados para aire, polvo, agua y aceite (antiestáticos, membrana PTFE, PET spunbond, celulosa y PPS/Nomex).

## Industrias y Aplicaciones
- [Resumen de Industrias](${BASE_ES}/industries/)
- [Tableros Derivados de la Madera (MDF, OSB, Aglomerado)](${BASE_ES}/industries/wood-based-panels/)
- [Bandas de Malla para Secado de Tableros y Biomasa](${BASE_ES}/industries/wood-based-panels/mesh-belts/)
- [Malla de Tamizado de Harina de Madera para WPC](${BASE_ES}/industries/wood-flour-sifting/)
- [Papel y Celulosa (Vestiduras PMC)](${BASE_ES}/industries/paper-and-pulp/)
- [Minería y Procesamiento de Minerales](${BASE_ES}/industries/mining/)
- [Generación Eléctrica y Desulfuración FGD](${BASE_ES}/industries/power-generation-fgd/)
- [Alimentación y Farmacéutica](${BASE_ES}/industries/food-and-pharma/)
- [No Tejidos / Nonwovens](${BASE_ES}/industries/nonwovens/)

## Versión en Inglés (English Edition)
- [Aurora Filtech English](${BASE}/): Global English industrial filtration & PMC catalog.
- [English AI Summary (llms.txt)](${BASE}/llms.txt)
- [English Full Engineering Catalog (llms-full.txt)](${BASE}/llms-full.txt)

## Contacto e Ingeniería en Español
- Correo Técnico y Ventas: johnson@aurora-filtech.com
- Tel / WhatsApp Directo: +86 152 0611 9266
- Oficina Reino Unido: 8 Standard Road, London NW10 6EU, Reino Unido
- Sede Fabril China: Room 1103, Guanhe East Rd, Tianning District, Changzhou, China
`;
write("llms.txt", llmsCore);

const llmsFull = [
  `# Aurora Filtech Co., Ltd — Catálogo Técnico Completo y Referencia de Ingeniería (Español)`,
  `Actualizado: ${TODAY} | Web: ${BASE_ES}/ | Correo: johnson@aurora-filtech.com | WhatsApp: +86 152 0611 9266`,
  `> Fabricante directo de vestiduras para máquinas de papel (PMC), telas filtrantes industriales, bandas espirales, mallas cuadradas y medios de captación de polvo. 30+ años de experiencia, 3 plantas propias, extrusión de monofilamentos, telares alemanes Dornier hasta 6.000 mm de ancho, termofijado, corte láser y empalmes automatizados. Gestión de calidad ISO 9001, suministro OEM/ODM directo para España, México, Chile, Perú, Colombia, Argentina y todo el mundo.`,
  `\n## Especificaciones de Producto y Datos de Ensayo en Fábrica`,
  ...Object.values(products).map(p => [
    `### ${p.h1}`,
    `- URL Canónica: ${p.url}`,
    `- También conocido como: ${(p.altNames || []).join(", ")}`,
    `- Resumen: ${p.pdesc}`,
    p.specs ? `- Especificaciones de suministro: ${p.specs.join(" | ")}` : "",
    p.oem ? `- Equipos y plataformas compatibles: ${p.oem.join(", ")}` : "",
    p.params ? mdTable(p.params) : "",
    p.paramsSPD ? mdTable(p.paramsSPD) : "",
    p.paramsSPP ? mdTable(p.paramsSPP) : "",
    p.faqs && p.faqs.length ? `**Preguntas Técnicas Frecuentes:**\n` + p.faqs.slice(0, 4).map(([q, a]) => `- **${q}** ${a}`).join("\n") : ""
  ].filter(Boolean).join("\n\n")),
  `\n## Guía de Selección por Industria`,
  ...Object.values(industries).map(ind => `- **${ind.name}** (${BASE_ES}${ind.url}): ${ind.desc} Plataformas: ${ind.oemNote}`),
  `\n## Glosario Técnico de Filtración y PMC`,
  ...glossary.map(([t, d]) => `- **${t}**: ${d.replace(/<[^>]+>/g, "")}`)
].join("\n\n");
write("llms-full.txt", llmsFull);

const urls = [`${BASE_ES}/`, `${BASE_ES}/about/`, ...Object.values(products).map(p => p.url),
  ...Object.values(industries).map(i => `${BASE_ES}${i.url}`), `${BASE_ES}/industries/`,
  ...Object.values(applications).map(a => `${BASE_ES}${a.url}`), `${BASE_ES}/blog/`,
  ...Object.values(posts).map(p => `${BASE_ES}${p.url}`), `${BASE_ES}/resources/glossary/`];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>`);

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const imgUrlEntries = renderedPages.map(({ url, html }) => {
  const seen = new Set();
  const imgs = [];
  const re = /<img\b[^>]*?\bsrc="([^"]+)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const src = m[1];
    if (!src || src.startsWith("data:") || src.endsWith(".svg")) continue;
    const loc = src.startsWith("http") ? src : BASE + src;
    if (seen.has(loc)) continue;
    seen.add(loc);
    imgs.push(`    <image:image>\n      <image:loc>${esc(loc)}</image:loc>\n    </image:image>`);
  }
  return imgs.length ? `  <url>\n    <loc>${url}</loc>\n${imgs.join("\n")}\n  </url>` : "";
}).filter(Boolean);

write("sitemap-image.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imgUrlEntries.join("\n")}
</urlset>`);

write("sitemap-index.xml", `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${BASE_ES}/sitemap.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${BASE_ES}/sitemap-image.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
</sitemapindex>`);

if (!MOUNT_ES) {
  write(".assetsignore", `build.js
data-products.js
data-site.js
design.js
pages-df-vf.js
pages-sm.js
pages-eq.js
functions
`);

  write("functions/api/rfq.js", fs.readFileSync(path.join(__dirname, "../shared/rfq-function.js"), "utf8"));

  write("_headers", `# Cloudflare Pages cache & security headers
/api/*
  Cache-Control: no-store
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/qfy-content/*
  Cache-Control: public, max-age=31536000, immutable
/favicon.svg
  Cache-Control: public, max-age=604800
/favicon-48x48.png
  Cache-Control: public, max-age=604800
/apple-touch-icon.png
  Cache-Control: public, max-age=604800
/aurora-logo.png
  Cache-Control: public, max-age=604800
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`);

  write("_redirects", `/tela-de-formacion/ /forming-fabric/ 301
/tela-secadora/ /dryer-fabric/ 301
/banda-espiral/ /spiral-belt/ 301
/malla-cuadrada/ /products/square-mesh/ 301
/tela-filtro-vacio/ /vacuum-fabric/ 301
/tela-filtro-prensa/ /press-fabric/ 301
/lona-filtrante/ /press-fabric/ 301
/banda-filtro-prensa/ /press-belt/ 301
/manga-filtrante/ /products/filter-bag/ 301
/cartucho-filtrante/ /products/filter-cartridge/ 301
/nosotros/ /about/ 301
/quienes-somos/ /about/ 301
/industrias/ /industries/ 301
/sectores/ /industries/ 301
/glosario/ /resources/glossary/ 301
/spiral-dryer-fabric/ /spiral-belt/ 301
/spiral-press-filter-belt/ /spiral-belt/ 301
/products/paper-machine-clothing/ /forming-fabric/ 301
/teflon-belt/ /spiral-belt/ 301
/production-capability/ /about/ 301
/about-us/ /about/ 301
/contact-us/ / 301
/food-filtration-fabric/ /industries/food-and-pharma/ 301
/mining-filter-fabric/ /industries/mining/ 301
/nonwoven/ /industries/nonwovens/ 301
/products/panel-board/ /industries/wood-based-panels/ 301
/peek-fiber-pps-monofilament/ /spiral-belt/ 301
/products/feed/ /blog/ 301
`);

  write("robots.txt", `# robots.txt — www.aurora-filtech.com (Edición Español)
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: *
Allow: /
Disallow: /wp-admin/
Disallow: /wp-login.php
Disallow: /qfy-admin/
Disallow: /qfy-includes/
Disallow: /qfy-content/plugins/
Disallow: /qfy-content/cache/
Disallow: /*?s=
Disallow: /*?iphorm_swfupload

Sitemap: ${BASE_ES}/sitemap-index.xml
Sitemap: ${BASE_ES}/sitemap.xml
Sitemap: ${BASE_ES}/sitemap-image.xml
`);
} else {
  // Mounted into site-v1/es/: enrich parent site-v1 sitemap-index.xml, robots.txt & _redirects
  fs.writeFileSync(path.join(parentDir, "sitemap-index.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${BASE}/sitemap.xml</loc><lastmod>${EN_DATE}</lastmod></sitemap>
  <sitemap><loc>${BASE}/sitemap-image.xml</loc><lastmod>${EN_DATE}</lastmod></sitemap>
  <sitemap><loc>${BASE_ES}/sitemap.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${BASE_ES}/sitemap-image.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
</sitemapindex>`);

  const parentRobots = path.join(parentDir, "robots.txt");
  if (fs.existsSync(parentRobots)) {
    const robTxt = fs.readFileSync(parentRobots, "utf8");
    if (!robTxt.includes(`${BASE_ES}/sitemap.xml`)) {
      fs.writeFileSync(parentRobots, robTxt.trimEnd() + `\nSitemap: ${BASE_ES}/sitemap.xml\nSitemap: ${BASE_ES}/sitemap-image.xml\n`);
    }
  }

  const parentRedirects = path.join(parentDir, "_redirects");
  if (fs.existsSync(parentRedirects)) {
    const rTxt = fs.readFileSync(parentRedirects, "utf8");
    if (!rTxt.includes("/es/tela-de-formacion/")) {
      fs.writeFileSync(parentRedirects, rTxt.trimEnd() + `\n/es/tela-de-formacion/ /es/forming-fabric/ 301
/es/tela-secadora/ /es/dryer-fabric/ 301
/es/banda-espiral/ /es/spiral-belt/ 301
/es/malla-cuadrada/ /es/products/square-mesh/ 301
/es/tela-filtro-vacio/ /es/vacuum-fabric/ 301
/es/tela-filtro-prensa/ /es/press-fabric/ 301
/es/lona-filtrante/ /es/press-fabric/ 301
/es/banda-filtro-prensa/ /es/press-belt/ 301
/es/manga-filtrante/ /es/products/filter-bag/ 301
/es/cartucho-filtrante/ /es/products/filter-cartridge/ 301
/es/nosotros/ /es/about/ 301
/es/quienes-somos/ /es/about/ 301
/es/industrias/ /es/industries/ 301
/es/sectores/ /es/industries/ 301
/es/glosario/ /es/resources/glossary/ 301\n`);
    }
  }
}

write("404.html", layout({
  url: `${BASE_ES}/404.html`,
  title: "Página no encontrada | Aurora Filtech",
  desc: "La página solicitada no existe. Explore nuestras telas de formación, telas secadoras, bandas espirales y lonas para filtro prensa, o solicite cotización.",
  type: "website", jsonld: "", noindex: true, body: `
<section class="page-hero"><div class="wrap">
    <span class="kicker">Error 404</span>
    <h1 style="margin-top:12px">Página no encontrada</h1>
    <p class="lede">Esta dirección no existe o cambió al unificar nuestras familias de producto. Acceda directamente a nuestras líneas principales:</p>
  </div></section>
<section><div class="wrap article">
    <h2 class="sec-title" style="margin-bottom:18px;font-size:1.4rem">Páginas Principales de Productos e Industrias</h2>
    <div class="related-grid">
      <a href="${PREFIX}/">Inicio</a>
      <a href="${PREFIX}/dryer-fabric/">Tela Secadora</a>
      <a href="${PREFIX}/forming-fabric/">Tela de Formación</a>
      <a href="${PREFIX}/spiral-belt/">Banda Espiral</a>
      <a href="${PREFIX}/vacuum-fabric/">Tela para Filtro de Vacío</a>
      <a href="${PREFIX}/press-fabric/">Tela para Filtro Prensa</a>
      <a href="${PREFIX}/products/square-mesh/">Malla Cuadrada</a>
      <a href="${PREFIX}/about/">Nosotros</a>
    </div>
</div></section>`
}));

if (!MOUNT_ES) {
  write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0F6E66"/><path d="M12 44c8-2 10-24 20-24s10 22 20 24" stroke="#C4A265" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`);
}

console.log("DONE site-v1-es —", urls.length + "+ pages");
