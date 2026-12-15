// Plantillas especializadas en Español: Tela Secadora, Tela de Formación, Banda Espiral y Tela para Filtro de Vacío
const DF = "/qfy-content/uploads/df";
const VF = "/qfy-content/uploads/vf";
const SP = "/qfy-content/uploads/sp";

/* ============================== Tela Secadora ============================== */
function dryerPage(p, PREFIX = "", croBarEs) {
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Tela Secadora</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Cuatro familias en una misma plataforma: bandas secadoras antiestáticas para lavado de lana y tableros MDF/OSB, bandas espirales de alto caudal de aire, mallas cuadradas de secado y transporte, y telas secadoras de hilo plano para máquinas de papel y no tejidos.</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a familia de producto">
      <span class="hj-label">En esta página</span>
      <a href="#fam-anti">Banda Antiestática</a>
      <a href="#fam-spiral">Espiral PPS</a>
      <a href="#fam-square">Malla Cuadrada</a>
      <a href="#fam-paper">Secado de Papel</a>
    </nav>
  </div>
</section>

<figure class="pp-hero">
  <img src="${DF}/hero.jpg" alt="Detalle macro de tela secadora antiestática con monofilamentos conductivos integrados" width="1200" height="525" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Tela secadora antiestática — la familia insignia de la gama Aurora DF.</figcaption>
</figure>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2 id="fam-anti">Familia 1 · Bandas secadoras antiestáticas — nuestra línea insignia</h2>
    <p>La electricidad estática es el enemigo oculto de cualquier secador industrial: atrae polvo y resina hacia el tejido, provoca que la hoja se adhiera a los rodillos y genera descargas constantes a los operarios. Nuestras bandas antiestáticas drenan la carga en el propio hilo y lideran dos aplicaciones clave: <b>secadores de lavado de lana</b> y <b>formación y pre-prensa de tableros MDF/OSB</b>. Tres construcciones disponibles:</p>
    <div class="as-grid">
      <figure class="as-card">
        <img src="${DF}/as-mono.jpg" alt="Banda secadora tejida íntegramente con monofilamentos antiestáticos conductivos" width="466" height="350" loading="lazy" decoding="async">
        <figcaption><b>Monofilamento antiestático</b><span>Hilo conductivo integrado en el tejido — el estándar para lana y tableros MDF/OSB.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="${DF}/as-mixed.jpg" alt="Banda secadora híbrida con hilo antiestático y alambre de cobre entretejido" width="466" height="350" loading="lazy" decoding="async">
        <figcaption><b>Hilo mixto + cobre</b><span>Construcción híbrida para líneas con rápida acumulación electrostática.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="${DF}/as-608b.jpg" alt="Banda secadora antiestática modelo 608B con filamentos de cobre de alta conductividad" width="1080" height="756" loading="lazy" decoding="async">
        <figcaption><b>608B — conductividad en cobre</b><span>Versión íntegra con hilo de cobre para las condiciones estáticas más severas.</span></figcaption>
      </figure>
    </div>

    <div class="app-row app-major">
      <figure class="app-img">
        <img src="${DF}/wood-line.jpg" alt="Línea continua de formación de tableros MDF tipo Dieffenbacher operando con banda antiestática" width="539" height="404" loading="lazy" decoding="async">
        <figcaption>Línea formadora de tableros (tipo Dieffenbacher) — entorno de trabajo de nuestras bandas antiestáticas.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Formación de manta y pre-prensa en tableros MDF / OSB</h3>
        <p class="app-tag">Aplicación principal 1</p>
        <p>En líneas continuas de MDF, OSB y aglomerado, el polvo seco de resina y la alta velocidad electrizan las bandas convencionales hasta manchar el tablero. Nuestro monofilamento antiestático mantiene limpia la superficie y la unión espiral reforzada resiste la presión del nip de pre-prensa.</p>
        <p class="app-links"><a href="${PREFIX}/industries/wood-based-panels/">Soluciones para tableros MDF y OSB →</a></p>
      </div>
    </div>

    <div class="app-row app-minor rev">
      <figure class="app-img">
        <img src="${DF}/4106s.jpg" alt="Banda secadora modelo 4106S con recubrimiento de silicona de alta temperatura para MDF" width="500" height="350" loading="lazy" decoding="async">
        <figcaption>Modelo 4106S — tejido base monocapa con recubrimiento de silicona térmica.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>4106S — banda recubierta de silicona para líneas de tableros</h3>
        <p class="app-tag">Especial para MDF</p>
        <p>Donde las fibras impregnadas de adhesivo deben desprenderse sin dejar residuos, la versión 4106S incorpora una capa de silicona de alta temperatura diseñada específicamente para pre-prensa y transferencia en plantas MDF.</p>
      </div>
    </div>

    <h3 class="vid-h">Véalas trabajar — grabadas en plantas de clientes</h3>
    <div class="vid-grid">
      <figure class="vid-card">
        <video controls preload="metadata" playsinline width="640" height="480" poster="${DF}/hero.jpg">
          <source src="${DF}/prepress.mp4" type="video/mp4">
          Banda pre-prensa antiestática operando en línea MDF.
        </video>
        <figcaption><b>Banda antiestática de pre-prensa en planta MDF</b><span>Operando en la sección de pre-prensa continua de una línea tipo Dieffenbacher.</span></figcaption>
      </figure>
      <figure class="vid-card">
        <video controls preload="metadata" playsinline width="640" height="480" poster="${DF}/silicone.jpg">
          <source src="${DF}/silicon.mp4" type="video/mp4">
          Banda siliconada 4106S en producción continua.
        </video>
        <figcaption><b>Banda recubierta de silicona 4106S en servicio</b><span>Desprendimiento limpio en producción real de tablero MDF.</span></figcaption>
      </figure>
    </div>

    <div class="app-row app-minor">
      <figure class="app-img">
        <img src="${DF}/wool-uni.jpg" alt="Caso real: secador industrial de lavado de lana operando con banda antiestática azul Aurora" width="640" height="480" loading="lazy" decoding="async">
        <figcaption>Caso real en cliente — secador continuo tras lavado de lana sobre nuestra banda antiestática azul.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Secado industrial de lana tras lavado (scouring)</h3>
        <p class="app-tag">Aplicación principal 2 · caso en planta</p>
        <p>La lana húmeda recién lavada se seca en cámaras con altísima carga estática y pelusa en suspensión: el escenario ideal donde nuestra calidad de monofilamento conductivo ofrece mayor vida útil y limpieza constante.</p>
      </div>
    </div>

    <h2 id="fam-spiral">Familia 2 · Bandas espirales — estructura abierta de alto flujo de aire</h2>
    <p>Cuando un tejido convencional resulta demasiado cerrado, entran las bandas espirales: hélices de monofilamento unidas por pasadores que crean una malla abierta (hasta ~1016 CFM), sin desviación lateral y muy fácil de limpiar. Fabricadas en PET estándar, <b>PPS</b> para alta temperatura y grados antiadherentes con <b>PTFE</b>.</p>
    <div class="app-row app-minor">
      <figure class="app-img">
        <img src="${SP}/sp-pps9010.jpg" alt="Banda espiral modelo 9010 fabricada íntegramente en PPS para secado de alta temperatura" width="1000" height="750" loading="lazy" decoding="async">
        <figcaption>Modelo 9010 100% PPS — espirales y relleno en sulfuro de polifenileno.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Bandas espirales en PPS — opción hasta ~240 °C</h3>
        <p class="app-tag">Servicio térmico severo</p>
        <p>Construida íntegramente en PPS para hornos y secadores donde el poliéster se degradaría por temperatura o hidrólisis química, manteniendo la facilidad de reparación eslabón por eslabón en máquina.</p>
        <p class="app-links"><a href="${PREFIX}/spiral-belt/">Ver ficha completa de Banda Espiral →</a></p>
      </div>
    </div>

    <div class="mini-gallery two">
      <figure><img src="${SP}/sp-pet.jpg" alt="Banda espiral estándar de poliéster PET unida por pasadores" width="1000" height="750" loading="lazy" decoding="async"><figcaption>Banda espiral PET estándar</figcaption></figure>
      <figure><img src="${SP}/sp-ptfe.jpg" alt="Banda espiral naranja de PET con aditivo PTFE antiadherente" width="466" height="350" loading="lazy" decoding="async"><figcaption>PET + PTFE antiadherente (color personalizable)</figcaption></figure>
    </div>

    <h2 id="fam-square">Familia 3 · Bandas de malla cuadrada — secado, transporte y tamizado</h2>
    <p>Monofilamento de poliéster tejido 1/1 en aberturas cuadradas exactas: más de 20 aberturas termofijadas desde 200&#8239;µm × 200&#8239;µm hasta 4&#8239;mm × 4&#8239;mm, planas y estables hasta 180&#8239;°C en anchos sin costura longitudinal de hasta 6&#8239;m.</p>
    <div class="seam-grid">
      <figure class="seam-feature">
        <img src="${DF}/sq-sem.jpg" alt="Micrografía electrónica de banda de malla cuadrada azul con aberturas uniformes" width="1400" height="1050" loading="lazy" decoding="async">
        <figcaption><b>Precisión micrométrica</b><span>Vista en microscopio electrónico — cada abertura cuadrada cumple tolerancia.</span></figcaption>
      </figure>
      <figure class="seam-item"><img src="${DF}/sq-white.jpg" alt="Malla cuadrada blanca de tejido plano 1/1 en poliéster" width="1200" height="900" loading="lazy" decoding="async"><figcaption>Malla cuadrada blanca tejido plano</figcaption></figure>
      <figure class="seam-item"><img src="${DF}/sq-blue.jpg" alt="Banda de malla cuadrada azul para secado y transporte" width="1200" height="900" loading="lazy" decoding="async"><figcaption>Malla cuadrada azul industrial</figcaption></figure>
      <figure class="seam-item"><img src="${DF}/sq-small.jpg" alt="Malla cuadrada de abertura fina para soporte de producto" width="500" height="350" loading="lazy" decoding="async"><figcaption>Grado de abertura fina</figcaption></figure>
      <figure class="seam-item"><img src="${DF}/sq-loop.jpg" alt="Unión de autobucle tejida con los propios hilos de la malla cuadrada" width="800" height="600" loading="lazy" decoding="async"><figcaption>Unión de autobucle sin sobre-espesor</figcaption></figure>
    </div>

    <div class="app-row app-minor rev">
      <figure class="app-img">
        <img src="${DF}/sq-fruit.jpg" alt="Vegetales deshidratados sobre banda transportadora de malla cuadrada en línea alimentaria" width="1200" height="900" loading="lazy" decoding="async">
        <figcaption>Aplicación alimentaria — vegetales deshidratados sobre banda de malla cuadrada.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Aplicaciones clave de la malla cuadrada</h3>
        <p class="app-tag">Secado · transporte · cribado</p>
        <p><b>Alimentos:</b> drenaje y deshidratado de vegetales y frutas. <b>Madera y biomasa:</b> secado de astillas, virutas y pellets. <b>No tejidos:</b> soporte de formación y curado. <b>Tamizado:</b> clasificación de 40 a 200 mesh en tamices vibratorios.</p>
        <p class="app-links"><a href="${PREFIX}/products/square-mesh/">Ver ficha de Malla Cuadrada →</a></p>
      </div>
    </div>

    <h2 id="fam-paper">Familia 4 · Telas secadoras para papel y no tejidos — construcciones de hilo plano</h2>
    <p>Las vestiduras clásicas de sequería papelera: más de diez diseños de monofilamento plano y redondo para baterías de cilindros secadores y líneas spunlaid de no tejidos, especificadas por CFM, capas y lisura superficial.</p>

    <div class="app-row app-minor">
      <figure class="app-img">
        <img src="${DF}/double-layer.jpg" alt="Tela secadora doble capa de hilo plano para sección de secado en máquina de papel" width="490" height="368" loading="lazy" decoding="async">
        <figcaption>Tela secadora doble capa de hilo plano.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Hilo plano de doble capa</h3>
        <p class="app-tag">Salida de sección de prensas</p>
        <p>Dos capas de monofilamento plano aportan máxima estabilidad de hoja y cero marcas de contacto en papeles gráficos, estucados y empaque de alta calidad.</p>
      </div>
    </div>

    <div class="app-row app-minor rev">
      <figure class="app-img">
        <img src="${DF}/single-flat.jpg" alt="Tela secadora monocapa de hilo plano para papel y líneas spunlaid de no tejidos" width="466" height="350" loading="lazy" decoding="async">
        <figcaption>Tela secadora monocapa de hilo plano.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Hilo plano monocapa</h3>
        <p class="app-tag">Alta ventilación y spunlaid</p>
        <p>Construcción abierta para grupos de alta evaporación en máquinas de papel y soporte colector en líneas spunbond/meltblown de no tejidos.</p>
        <p class="app-links"><a href="${PREFIX}/forming-fabric/">Vestiduras PMC (Tela de Formación) →</a> · <a href="${PREFIX}/industries/nonwovens/">Sector No Tejidos →</a></p>
      </div>
    </div>

    <h2>Tecnología de uniones y empalmes</h2>
    <p>El empalme suele ser el primer punto de desgaste en cualquier secador; por eso reforzamos anillo por anillo nuestras costuras espirales y fabricamos las uniones de bandas antiestáticas en <b>PEEK</b> — polímero inerte al calor, vapor e hidrólisis — para que la costura dure tanto como la tela.</p>
    <div class="seam-grid">
      <figure class="seam-feature">
        <img src="${DF}/peek-joint.jpg" alt="Detalle de unión espiral en polímero PEEK sobre tela secadora antiestática" width="800" height="599" loading="lazy" decoding="async">
        <figcaption><b>Unión espiral en PEEK</b><span>Anillos resistentes al calor, vapor e hidrólisis en bandas antiestáticas.</span></figcaption>
      </figure>
      <figure class="seam-item"><img src="${DF}/seam-spiral-enhanced.jpg" alt="Costura espiral con refuerzo estructural en borde" width="561" height="421" loading="lazy" decoding="async"><figcaption>Unión espiral reforzada</figcaption></figure>
      <figure class="seam-item"><img src="${DF}/seam-spiral-pin.jpg" alt="Unión espiral simple por pasador en tela secadora" width="466" height="350" loading="lazy" decoding="async"><figcaption>Unión espiral con pasador</figcaption></figure>
      <figure class="seam-item"><img src="${DF}/seam-endless.jpg" alt="Unión tejida sin fin en tela secadora sin escalón" width="465" height="309" loading="lazy" decoding="async"><figcaption>Sin fin (sin costura)</figcaption></figure>
      <figure class="seam-item"><img src="${DF}/seam-double-loop.jpg" alt="Unión de doble bucle entrelazado en tela secadora" width="466" height="350" loading="lazy" decoding="async"><figcaption>Unión de doble bucle</figcaption></figure>
    </div>
    <p class="seam-note">También suministramos grapas metálicas tipo Alligator/Clipper bajo pedido cuando la maquinaria existente así lo requiere.</p>

    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

    <div class="accounting"><span class="ico">Σ</span><p><b>El secado concentra su mayor gasto térmico.</b> Elegir la permeabilidad exacta (CFM) permite que el aire caliente llegue directo a la hoja y mantiene bajo el consumo de vapor entre paradas de lavado. Envíenos tipo de secador, temperatura y velocidad para recomendarle modelo y unión por zona.</p></div>

    <div class="oem-box">
      <h3>Compatibilidad con equipos y plataformas</h3>
      <p>${p.oem.join(" · ")}</p>
    </div>

    <h2>Preguntas Frecuentes</h2>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>

    <div class="related">
      <h2>Páginas Relacionadas</h2>
      <div class="related-grid">
        <a href="${PREFIX}/industries/wood-based-panels/">Industria de Tableros MDF y OSB →</a>
        <a href="${PREFIX}/spiral-belt/">Banda Espiral (alto flujo CFM) →</a>
        <a href="${PREFIX}/blog/spiral-fabric-guide/">Guía: banda espiral vs. tela tejida →</a>
        <a href="${PREFIX}/products/square-mesh/">Bandas de Malla Cuadrada →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de telas secadoras</h2><p>Tipo de secador + temperatura + CFM objetivo = propuesta técnica en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

/* ============================== Tela de Formación ============================== */
function formingPage(p, PREFIX = "", croBarEs) {
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Tela de Formación</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Una plataforma de tejido de precisión para tres procesos de formación continua: líneas de lámina térmica de grafito, sección húmeda de máquinas de papel (vestiduras PMC) y formación de velos no tejidos — en poliéster antihidrólisis.</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a ruta de formación">
      <span class="hj-label">En esta página</span>
      <a href="#fam-paper">Formación de Papel</a>
      <a href="#fam-nonwoven">No Tejidos</a>
      <a href="#fam-graphite">Lámina de Grafito</a>
    </nav>
  </div>
</section>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2 id="fam-paper">Familia 1 · Formación de papel y cartón — buque insignia PMC</h2>
    <p>La tela de formación — llamada tradicionalmente malla formadora — define la retención de fibra, la uniformidad de formación y el drenaje inicial en la mesa húmeda de toda máquina papelera. La serie Aurora FF abarca construcciones de 1 capa, 1,5 capas, 2 capas y 3 capas SSB en monofilamento de poliéster antihidrólisis.</p>
    <div class="app-row app-major">
      <figure class="app-img">
        <div class="duo-imgs">
          <img src="/qfy-content/uploads/2019/09/c77f027fd05a12043ba86232dbdbd87a.jpg" alt="Tela de formación operando en la mesa húmeda de una máquina papelera" width="671" height="386" loading="eager" fetchpriority="high" decoding="async">
          <img src="/qfy-content/uploads/live/forming-g2.jpg" alt="Detalle del tejido de monofilamento blanco con guías azules en una tela de formación" width="800" height="594" loading="lazy" decoding="async">
        </div>
        <figcaption>Tela de formación FF en máquina papelera (izq.) y detalle de estructura tejida (der.).</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Serie FF — vestiduras para máquinas de papel</h3>
        <p class="app-tag">Corrugado y empaque · Impresión · Tisú</p>
        <p>Los modelos 611, 624, 656 y 656A cubren desde la sarga abierta 2/2 para cajas y kraft hasta el satén fino y tricapa SSB para grados de alta lisura — con CFM, tracción y alargamiento ensayados lote por lote.</p>
        <p class="app-links"><a href="${PREFIX}/industries/paper-and-pulp/">Sector Papel y Celulosa →</a></p>
      </div>
    </div>

    <h2 class="spec-h">Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

    <h2 id="fam-nonwoven">Familia 2 · Formación de no tejidos (Nonwovens)</h2>
    <p>La misma precisión de tejido opera en líneas de no tejidos: bandas colectoras spunlaid (spunbond y meltblown) bajo hilera, telas formadoras airlaid y wetlaid, y mallas de hidroentrelazado spunlace — permeables, antiestáticas y de transferencia limpia.</p>
    <div class="app-row app-minor rev">
      <figure class="app-img">
        <img src="${DF}/single-flat.jpg" alt="Tela monocapa de hilo plano empleada como banda colectora en líneas spunbond de no tejidos" width="466" height="350" loading="lazy" decoding="async">
        <figcaption>Tejido monocapa de hilo plano — soporte colector y de secado en líneas spunbond.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Mallas formadoras para no tejidos</h3>
        <p class="app-tag">Spunbond · Airlaid · Spunlace · Wetlaid</p>
        <p>Monofilamento antihidrólisis tejido para garantizar succión uniforme en todo el ancho útil y desprendimiento suave del velo a alta velocidad.</p>
        <p class="app-links"><a href="${PREFIX}/industries/nonwovens/">Sector No Tejidos →</a></p>
      </div>
    </div>

    <h2 id="fam-graphite">Familia 3 · Formación continua de láminas térmicas de grafito</h2>
    <p>Las hojas disipadoras de calor también se forman en continuo sobre telas técnicas: tanto la <b>lámina flexible de grafito expandido</b> (95–99% carbono calandrado sin aglutinantes) como la <b>película sintética de grafito/grafeno</b> requieren bandas formadoras de soporte fino, estabilidad térmica e hilos antiestáticos frente al polvo conductivo de carbono.</p>
    <div class="app-row app-major">
      <figure class="app-img">
        <img src="/qfy-content/uploads/gf/graphite-sheet.jpg" alt="Rollos de lámina flexible de grafito disipadora de calor formada sobre bandas técnicas Aurora" width="800" height="533" loading="lazy" decoding="async">
        <figcaption>Lámina flexible de grafito (95–99% carbono) — formada y transportada sobre nuestras telas calibradas.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Soporte uniforme para calandrado de precisión</h3>
        <p class="app-tag">Lámina de grafito · película térmica</p>
        <p>La uniformidad de espesor antes del calandrado depende directamente de la planitud y capacidad antiadherente de la tela formadora, que luego alimenta el laminado de cámaras de vapor (VC) en electrónica móvil.</p>
      </div>
    </div>

    <div class="accounting"><span class="ico">Σ</span><p>${p.accounting}</p></div>

    <div class="oem-box">
      <h3>Compatibilidad con máquinas y plataformas</h3>
      <p>${p.oem.join(" · ")}</p>
    </div>

    <h2>Preguntas Frecuentes</h2>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>

    <div class="related">
      <h2>Páginas Relacionadas</h2>
      <div class="related-grid">
        <a href="${PREFIX}/dryer-fabric/">Tela Secadora →</a>
        <a href="${PREFIX}/spiral-belt/">Banda Espiral →</a>
        <a href="${PREFIX}/industries/paper-and-pulp/">Sector Papel y Celulosa →</a>
        <a href="${PREFIX}/blog/forming-fabric-guide/">Guía: ¿Qué es una tela de formación? →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de telas de formación</h2><p>Tipo de formador + velocidad + grado de papel = especificación en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

/* ============================== Banda Espiral ============================== */
function spiralPage(p, PREFIX = "", croBarEs) {
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Banda Espiral</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Bandas continuas formadas por hélices de monofilamento unidas por pasadores — una plataforma para dos procesos: bandas secadoras abiertas sin relleno (SP-D) y bandas filtrantes con 2 a 5 hilos de relleno para filtros prensa de banda (SP-P).</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a familia espiral">
      <span class="hj-label">En esta página</span>
      <a href="#fam-spd">Secadora Abierta (SP-D)</a>
      <a href="#fam-spp">Filtro Prensa (SP-P)</a>
      <a href="#fam-special">Materiales Especiales</a>
    </nav>
  </div>
</section>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2 id="fam-spd">SP-D · Bandas espirales secadoras — estructura abierta sin hilos de relleno</h2>
    <p>Sin hilos de relleno, la estructura espiral permanece totalmente abierta: nuestros modelos 6890 y 9010 alcanzan <b>875–1016 CFM</b>, dejando cruzar libremente el aire caliente a través de la banda y el producto. Es la solución preferida en secadores multicapa de hojuelas OSB/tableros, túneles alimentarios y mesas de lavado/enfriamiento, disponible también en versión antiestática y en <b>PPS</b> para servicio continuo en torno a 240&nbsp;°C.</p>
    <div class="app-row app-major">
      <figure class="app-img">
        <img src="/qfy-content/uploads/sp/sp-pet.jpg" alt="Banda espiral abierta de poliéster PET unida mediante pasadores transversales" width="1000" height="750" loading="eager" fetchpriority="high" decoding="async">
        <figcaption>PET estándar abierto — el caballo de batalla de la serie secadora SP-D.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Bandas espirales de secado abierto</h3>
        <p class="app-tag">Secadores de tableros · Papel y alimentos · Transporte</p>
        <p>Los modelos 6890 y 9010 cubren los pasos de espiral estándar en PET virgen, PPS de alta temperatura o PET+PTFE antiadherente donde el producto tiende a pegarse.</p>
      </div>
    </div>

    <table class="spec-table">
      <caption>${p.paramsSPD.caption}</caption>
      <thead><tr>${p.paramsSPD.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.paramsSPD.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

    <h2 id="fam-spp">SP-P · Bandas espirales para filtro prensa — con hilos de relleno</h2>
    <p>Al insertar de 2 a 5 hilos de relleno dentro de las espirales, la malla abierta se transforma en una verdadera banda deshidratadora: aumenta la densidad, la permeabilidad baja hasta <b>325 CFM</b> y los sólidos finos quedan retenidos en la torta. Los rellenos redondos maximizan el drenaje; los rellenos planos brindan una superficie suave ideal para prensado de jugos y aceite de palma.</p>
    <div class="app-row app-minor rev">
      <figure class="app-img">
        <img src="/qfy-content/uploads/sp/sp-9010-4.jpg" alt="Banda espiral modelo 9010-4 con hilos de relleno PET para filtro prensa de banda" width="466" height="350" loading="lazy" decoding="async">
        <figcaption>Modelo 9010-4 con hilos de relleno — construcción SP-P para filtros prensa de banda.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Bandas espirales rellenas para deshidratación</h3>
        <p class="app-tag">Filtros prensa de banda · Lodos · Jugos y palma</p>
        <p>Deshidratación de lodos municipales e industriales, relaves, lavado de arena y extracción de jugos: ajustamos cantidad y geometría del hilo de relleno según su tabla de permeabilidad.</p>
        <p class="app-links"><a href="${PREFIX}/industries/mining/">Minería y Minerales →</a> · <a href="${PREFIX}/press-belt/">Banda Tejida para Filtro Prensa →</a></p>
      </div>
    </div>

    <table class="spec-table">
      <caption>${p.paramsSPP.caption}</caption>
      <thead><tr>${p.paramsSPP.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.paramsSPP.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

    <h2 id="fam-special">Serie de polímeros especiales — más allá del PET estándar</h2>
    <p>Tres formulaciones especiales sobre la misma arquitectura espiral para entornos químicos, húmedos o de alta temperatura:</p>
    <div class="as-grid">
      <figure class="as-card">
        <img src="/qfy-content/uploads/live/teflon-g2.jpg" alt="Banda espiral resistente a la hidrólisis para ambientes ácidos, alcalinos y vapor" width="500" height="350" loading="lazy" decoding="async">
        <figcaption><b>Espiral antihidrólisis</b><span>Estabilizada frente a vapor caliente y medios ácidos o alcalinos.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/sp/sp-pps.jpg" alt="Banda espiral de monofilamento PPS para secadores de hasta 240 grados C" width="466" height="350" loading="lazy" decoding="async">
        <figcaption><b>Espiral 100% PPS</b><span>Trabajo térmico continuo hasta ~240 °C y alta inercia química.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/sp/sp-ptfe.jpg" alt="Banda espiral naranja con aditivo PTFE para desprendimiento antiadherente" width="466" height="350" loading="lazy" decoding="async">
        <figcaption><b>Espiral con PTFE</b><span>Superficie antiadherente de fácil descarga — colores personalizables.</span></figcaption>
      </figure>
    </div>

    <div class="accounting"><span class="ico">Σ</span><p>${p.accounting}</p></div>

    <div class="oem-box">
      <h3>Compatibilidad con equipos y plataformas</h3>
      <p>${p.oem.join(" · ")}</p>
    </div>

    <h2>Preguntas Frecuentes</h2>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>

    <div class="related">
      <h2>Páginas Relacionadas</h2>
      <div class="related-grid">
        <a href="${PREFIX}/dryer-fabric/">Tela Secadora →</a>
        <a href="${PREFIX}/press-belt/">Banda para Filtro Prensa →</a>
        <a href="${PREFIX}/blog/spiral-fabric-guide/">Guía: banda espiral vs. tela tejida →</a>
        <a href="${PREFIX}/blog/ptfe-belt-joint-types/">Guía: tipos de unión en bandas PTFE →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de bandas espirales</h2><p>Aplicación + CFM objetivo + ancho y largo = modelo exacto en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

/* ============================== Tela para Filtro de Vacío ============================== */
function vacuumPage(p, PREFIX = "", croBarEs) {
  return `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Tela para Filtro de Vacío</span></nav>
    <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
    <h1>${p.h1}</h1>
    <p class="lede">Telas y bandas para filtros horizontales de banda al vacío diseñadas modelo por modelo — desde deshidratación de yeso FGD hasta ácido fosfórico y concentrados mineros de cobre, oro, hierro y litio.</p>
    ${croBarEs()}
  </div>
</section>

<figure class="pp-hero">
  <img src="${VF}/strip.jpg" alt="Esquema de operación mostrando cómo trabaja la banda filtrante en un filtro horizontal al vacío" width="960" height="255" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Esquema operativo — recorrido continuo de la tela en un filtro horizontal de banda al vacío.</figcaption>
</figure>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2>Selección por proceso — las cinco familias principales</h2>
    <div class="model-list">

      <div class="model-row">
        <figure class="model-img"><img src="${VF}/m623a.jpg" alt="Vista lateral de tela para filtro de vacío modelo 623A con trama cableada 100% monofilamento" width="640" height="480" loading="eager" decoding="async"><figcaption>623A — vista lateral: trama cableada 100% monofilamento</figcaption></figure>
        <div class="model-txt">
          <h3>623A <span class="chip">Minería y alta precisión</span></h3>
          <p>Evolución de la estructura 623 con <b>trama íntegra de monofilamentos cableados</b> para incrementar la resistencia a la tracción transversal y la precisión de captura en concentrados minerales finos.</p>
          <p class="m-tags">Trama 100% mono · Alta tracción · Concentrados mineros</p>
        </div>
      </div>

      <div class="model-row rev">
        <figure class="model-img"><img src="${VF}/m623.jpg" alt="Tela para filtro de vacío modelo 623 con superficie 100% monofilamento para yeso FGD" width="466" height="350" loading="lazy" decoding="async"><figcaption>623 — superficie limpia de monofilamento, multifilamento protegido atrás</figcaption></figure>
        <div class="model-txt">
          <h3>623 <span class="chip">Yeso FGD — larga duración</span></h3>
          <p>Cara de contacto <b>100% monofilamento</b> con el hilo multifilamento oculto en el reverso: la torta de yeso descarga limpiamente, soporta la abrasión del raspador y supera ampliamente la campaña del modelo 617.</p>
          <p class="m-tags">Cara monofilamento · Resistente al raspador · Mayor campaña</p>
        </div>
      </div>

      <div class="model-row">
        <figure class="model-img"><img src="${VF}/m617.jpg" alt="Tela para filtro de vacío modelo 617 con trama multifilamento de baja permeabilidad" width="466" height="350" loading="lazy" decoding="async"><figcaption>617 — trama multifilamento, baja permeabilidad</figcaption></figure>
        <div class="model-txt">
          <h3>617 <span class="chip">Yeso FGD — estándar económico</span></h3>
          <p>Su trama multifilamento ajusta la permeabilidad a 33–41 CFM, ideal para <b>deshidratación de yeso FGD</b> y lodos de ceniza volante en filtros con holguras reducidas.</p>
          <p class="m-tags">Trama MF · 33–41 CFM · Yeso FGD y cenizas</p>
        </div>
      </div>

      <div class="model-row rev">
        <figure class="model-img"><img src="${VF}/m620.jpg" alt="Tela doble capa calandrada modelo 620 para filtración química al vacío" width="466" height="350" loading="lazy" decoding="async"><figcaption>620 — doble capa con superficie calandrada</figcaption></figure>
        <div class="model-txt">
          <h3>620 <span class="chip">Química — máxima versatilidad</span></h3>
          <p>Estructura de <b>doble capa</b> con cara superior fina calandrada y capa inferior drenante: excelente desprendimiento de torta y amplio rango de variantes para procesos químicos e hidrometalúrgicos.</p>
          <p class="m-tags">Doble capa · CFM calibrado por calandra · Excelente descarga</p>
        </div>
      </div>

      <div class="model-row">
        <figure class="model-img"><img src="${VF}/m610.jpg" alt="Tela para filtro de vacío modelo 610 en poliéster azul para ácido fosfórico" width="466" height="350" loading="lazy" decoding="async"><figcaption>610 — ligamento satén en PET azul para ácido fosfórico</figcaption></figure>
        <div class="model-txt">
          <h3>610 <span class="chip">Ácido fosfórico</span></h3>
          <p>Tejido satén de monofilamento en PET azul ampliamente probado en plantas de <b>ácido fosfórico</b> y lavado químico ácido sobre filtros horizontales de banda.</p>
          <p class="m-tags">Ligamento satén · PET azul · Servicio H₃PO₄</p>
        </div>
      </div>

    </div>

    <h2>Yeso FGD: ¿cuándo elegir 617 o 623?</h2>
    <div class="duo-compare">
      <div class="duo">
        <h3>Elija 617 cuando…</h3>
        <ul><li>El presupuesto inicial manda o el filtro tiene holguras estrechas (617 es más delgada)</li><li>Deshidratación estándar de yeso con presión moderada de raspador</li><li>Procesa lodos finos de ceniza volante que piden baja permeabilidad</li></ul>
      </div>
      <div class="duo">
        <h3>Suba a 623 cuando…</h3>
        <ul><li>El desgaste por raspador y la adherencia de torta dominan sus paradas</li><li>Busca campañas más largas entre cambios de banda</li><li>Necesita mantener filtrado limpio a altas cargas de alimentación</li></ul>
      </div>
    </div>
    <div class="accounting"><span class="ico">Σ</span><p>${p.accounting}</p></div>

    <h2>Empalmes — grapa Clipper inoxidable y grapa con solapa</h2>
    <p>Confeccionamos la unión según el diseño del filtro: la <b>grapa Clipper en acero inoxidable</b> es el estándar rápido y seguro, mientras que la <b>grapa cubierta con solapa</b> protege los ganchos frente al roce directo en zonas de desgaste. También suministramos bandas tejidas sin fin bajo pedido.</p>
    <div class="mini-gallery two">
      <figure><img src="/qfy-content/uploads/vf/vf-joint-clipper.jpg" alt="Unión de grapa metálica inoxidable Clipper en tela para filtro de vacío" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>Grapa Clipper inoxidable</b> — cierre estándar de alta resistencia</figcaption></figure>
      <figure><img src="/qfy-content/uploads/vf/vf-joint-flap.jpg" alt="Unión Clipper protegida con solapa textil para bandas de vacío" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>Clipper con solapa protectora</b> — evita desgaste prematuro del empalme</figcaption></figure>
    </div>

    <div class="oem-box">
      <h3>Compatibilidad con equipos y plataformas</h3>
      <p>${p.oem.join(" · ")}</p>
    </div>

    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
    <p class="table-note">La serie PP MD en polipropileno (retención nominal de 8 a 120 µm, ancho hasta 3500 mm) cubre aplicaciones ácidas y alcalinas finas — solicite ficha completa.</p>

    <h2>Preguntas Frecuentes</h2>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>

    <div class="related">
      <h2>Páginas Relacionadas</h2>
      <div class="related-grid">
        <a href="${PREFIX}/industries/mining/">Industria Minera y Concentrados →</a>
        <a href="${PREFIX}/industries/power-generation-fgd/">Generación Eléctrica y FGD →</a>
        <a href="${PREFIX}/press-fabric/">Tela y Lona para Filtro Prensa →</a>
        <a href="${PREFIX}/products/square-mesh/">Malla Cuadrada de Poliéster →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de telas para filtro de vacío</h2><p>Marca/modelo del filtro + tipo de pulpa + CFM = recomendación técnica en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

module.exports = { dryerPage, vacuumPage, formingPage, spiralPage };
