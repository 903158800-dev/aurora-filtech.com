// Plantillas especializadas II en Español: Malla Cuadrada, Tela/Lona Filtro Prensa, Banda Filtro Prensa y Cartucho Filtrante

function squareMeshPage(p, PREFIX = "", croBarEs) {
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Malla Cuadrada</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Monofilamento de poliéster tejido 1/1 en aberturas cuadradas precisas — bandas secadoras termofijadas y paños de tamizado desde 400 × 400 µm hasta 2100 × 2100 µm, hasta 1750 CFM y estables a 180 °C.</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a sección de malla cuadrada">
      <span class="hj-label">En esta página</span>
      <a href="#sm-structure">Estructura Tejida</a>
      <a href="#sm-family">Gama a Medida</a>
      <a href="#sm-seams">Tipos de Unión</a>
      <a href="#sm-apps">Aplicaciones</a>
    </nav>
  </div>
</section>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2 id="sm-structure">Calibrada al micrómetro</h2>
    <p>Cada abertura nace del cruce exacto urdimbre sobre trama y se fija térmicamente para no deformarse bajo tensión ni temperatura. Bajo el microscopio electrónico se aprecia la regularidad de nuestros telares Dornier: poros cuadrados limpios, sin recubrimientos que se desprendan.</p>
    <div class="as-grid">
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/sq-sem.jpg" alt="Micrografía electrónica de malla cuadrada azul de poliéster con aberturas uniformes" width="1400" height="1050" loading="eager" fetchpriority="high" decoding="async">
        <figcaption><b>Malla cuadrada azul (vista SEM)</b><span>Aberturas cuadradas uniformes y cruces limpios de monofilamento.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/sq-sem-white.jpg" alt="Micrografía electrónica de malla cuadrada blanca tejido plano 1/1" width="1200" height="900" loading="lazy" decoding="async">
        <figcaption><b>Tejido plano blanco (vista SEM)</b><span>Ligamento 1/1 termofijado para mantener geometría constante.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/sq-small.jpg" alt="Malla cuadrada blanca de abertura fina para soporte y tamizado" width="500" height="350" loading="lazy" decoding="async">
        <figcaption><b>Grados de abertura fina</b><span>Soporte delicado de producto y clasificación de polvos.</span></figcaption>
      </figure>
    </div>

    <h2 id="sm-family">Plana, estable y tejida a su especificación</h2>
    <p>Nueve aberturas estándar de 400 × 400 µm a 2100 × 2100 µm en blanco o azul, sin costura longitudinal hasta 6 m de ancho — suministradas como bandas con empalme, bandas sin fin o paneles cortados por láser:</p>
    <div class="duo-compare">
      <div class="duo">
        <h3>Personalización directa en telar</h3>
        <ul><li><b>Abertura</b> — desde mallas finas de tamizado (40–200 mesh) hasta bandas abiertas de 2 mm+</li><li><b>Diámetro de hilo</b> — hilos gruesos para mayor resistencia al desgaste, finos para mayor área libre</li><li><b>Polímero</b> — PET estándar; PPS, PET+PTFE y grados antiestáticos bajo pedido</li></ul>
      </div>
      <div class="duo">
        <h3>Estabilidad dimensional garantizada</h3>
        <ul><li><b>Alta planitud</b> — acabado termofijado sin ondulaciones en todo el ancho de 6 m</li><li><b>Bloqueo mecánico</b> — el cruce 1/1 estabilizado evita desplazamientos de hilo en servicio</li><li><b>Resistencia térmica</b> — mantiene la abertura cuadrada en trabajo continuo hasta 180 °C</li></ul>
      </div>
    </div>

    <h2 id="sm-seams">Uniones — adaptadas a cada máquina</h2>
    <p>Entregamos las bandas listas para montar con cuatro opciones de cierre de espesor controlado:</p>
    <div class="as-grid">
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/joint-loop.jpg" alt="Unión de autobucle tejida con los propios hilos de la malla cuadrada" width="500" height="350" loading="lazy" decoding="async">
        <figcaption><b>Unión de autobucle</b><span>Formada con los propios hilos de urdimbre — empalme estándar plano.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/joint-reinforced.jpg" alt="Unión espiral reforzada en banda de malla cuadrada" width="500" height="350" loading="lazy" decoding="async">
        <figcaption><b>Bucle espiral reforzado</b><span>Mayor resistencia para bandas anchas y tensiones elevadas.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/joint-clipper.jpg" alt="Empalme de grapa metálica Clipper en banda de malla" width="500" height="350" loading="lazy" decoding="async">
        <figcaption><b>Grapa Clipper (Alligator)</b><span>Instalación rápida cuando la línea especifica grapa metálica.</span></figcaption>
      </figure>
      <figure class="as-card">
        <img src="/qfy-content/uploads/df/joint-endless.jpg" alt="Unión tejida sin fin sin marca en banda de malla cuadrada" width="500" height="350" loading="lazy" decoding="async">
        <figcaption><b>Sin fin (sin costura)</b><span>Tejida sin discontinuidad para productos ultrasensibles al marcado.</span></figcaption>
      </figure>
    </div>

    <h2 id="sm-apps">Aplicaciones principales en planta</h2>
    <div class="app-row app-minor rev">
      <figure class="app-img sm">
        <img src="/qfy-content/uploads/df/sq-fruit.jpg" alt="Vegetales deshidratados sobre banda de malla cuadrada grado alimentario" width="1200" height="900" loading="lazy" decoding="async">
        <figcaption>Alimentación — drenaje y secado de vegetales sobre malla cuadrada PET.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Industria alimentaria — lavado, drenaje y secado</h3>
        <p class="app-tag">Contacto alimentario</p>
        <p>Transportadores de drenaje y secadores de banda para hortalizas, frutas, pastas y productos agroindustriales en PET virgen de fácil higienización.</p>
        <p class="app-links"><a href="${PREFIX}/industries/food-and-pharma/">Alimentación y Farmacéutica →</a></p>
      </div>
    </div>
    <div class="app-row app-minor">
      <figure class="app-img sm">
        <img src="/qfy-content/uploads/df/sq-screen.jpg" alt="Paño de malla cuadrada de poliéster para tamizado de harina de madera y WPC" width="1200" height="900" loading="lazy" decoding="async">
        <figcaption>Tamizado — malla clasificadora para harina de madera y compuestos WPC.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Madera y biomasa — secado y tamizado WPC</h3>
        <p class="app-tag">Bandas secadoras + paños de tamiz</p>
        <p>Bandas para secadores de astillas, aserrín y pellets compatibles con equipos europeos OEM, además de paños de 40 a 140 mesh para tamices vibratorios de harina de madera.</p>
        <p class="app-links"><a href="${PREFIX}/industries/wood-based-panels/mesh-belts/">Bandas Secadoras de Biomasa →</a> · <a href="${PREFIX}/industries/wood-flour-sifting/">Tamizado Harina de Madera WPC →</a></p>
      </div>
    </div>

    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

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
        <a href="${PREFIX}/spiral-belt/">Banda Espiral →</a>
        <a href="${PREFIX}/industries/wood-based-panels/mesh-belts/">Bandas de Malla para Biomasa →</a>
        <a href="${PREFIX}/industries/wood-flour-sifting/">Tamizado de Harina de Madera →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de malla cuadrada</h2><p>Abertura (µm o mesh) + ancho + aplicación = cotización en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

function pressFabricPage(p, PREFIX = "", croBarEs) {
  const LF = "/qfy-content/uploads/live";
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Tela para Filtro Prensa</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Telas, lonas y paños filtrantes para filtros prensa de cámaras, placas de membrana, prensas verticales automáticas y filtros de tambor o discos — monofilamento para descarga limpia y multifilamento para filtrado cristalino.</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a sección de filtro prensa">
      <span class="hj-label">En esta página</span>
      <a href="#pf-weaves">Tipos de Lona</a>
      <a href="#pf-vertical">Prensa Vertical</a>
      <a href="#pf-equipment">Equipos</a>
      <a href="#pf-fittings">Accesorios</a>
    </nav>
  </div>
</section>

<figure class="pp-hero">
  <img src="${LF}/pressfabric-dc4e3b5377d3d0f15ffd465b29b79700.jpg" alt="Filtro prensa de cámaras operando con lonas filtrantes Aurora PF" width="1920" height="834" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Lonas y paños filtrantes Aurora PF en servicio sobre un filtro prensa industrial.</figcaption>
</figure>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2 id="pf-weaves">Tres familias de tejido — algodón, monofilamento y antiestática</h2>
    <p>El tipo de filamento y el calandrado determinan la velocidad de ciclo y la humedad final de la torta:</p>
    <div class="as-grid">
      <figure class="as-card"><img src="/qfy-content/uploads/pf/pf-cotton.jpg" alt="Lona filtrante de algodón para prensado de aceites comestibles grado alimentario" width="1200" height="675" loading="lazy" decoding="async"><figcaption><b>Lona de algodón</b><span>Prensado alimentario tradicional — aceites vegetales, oliva, semillas y extractos.</span></figcaption></figure>
      <figure class="as-card"><img src="/qfy-content/uploads/pf/pf-mono.jpg" alt="Paño filtrante de monofilamento con excelente desprendimiento de torta" width="1182" height="887" loading="lazy" decoding="async"><figcaption><b>Paño de monofilamento</b><span>Descarga rápida de torta y mínima colmatación en placas de prensa y sectores de disco.</span></figcaption></figure>
      <figure class="as-card"><img src="${LF}/pressfabric-a4a0aa94d7ad188559cfe8cbe4570249.jpg" alt="Tela para filtro prensa con filamentos antiestáticos en la trama" width="591" height="392" loading="lazy" decoding="async"><figcaption><b>Tela antiestática</b><span>Filamentos conductivos en trama para solventes o pulpas inflamables.</span></figcaption></figure>
    </div>

    <h2 id="pf-vertical">Filtros prensa verticales de torre — la banda caminante de 16 bar</h2>
    <p>Las prensas automáticas verticales (tipo Larox / Metso Outotec) apilan cámaras horizontales y hacen recorrer <b>una única tela continua de hasta ~55 m en zigzag</b> a través de todo el paquete de placas, exprimiendo con membranas a <b>16 bar</b> y lavando a alta presión en cada ciclo. Es el servicio más exigente de la filtración minera: nuestra banda caminante mantiene estabilidad dimensional sin arrugas ni desviaciones, sellado exacto en bordes y desprendimiento instantáneo de torta.</p>
    <div class="app-row app-major">
      <figure class="app-img sm">
        <div class="duo-imgs">
          <img src="/qfy-content/uploads/pf/pf-vertical.jpg" alt="Filtro prensa vertical automático de torre para concentrados mineros" width="474" height="266" loading="lazy" decoding="async">
          <img src="${LF}/pressfabric-g3.jpg" alt="Tejido dimensionalmente estable para banda caminante de prensa vertical" width="500" height="350" loading="lazy" decoding="async">
        </div>
        <figcaption>Filtro prensa vertical de torre (izq.) y nuestro tejido estabilizado de alta tracción (der.).</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Bandas continuas para prensas tipo Larox</h3>
        <p class="app-tag">Minería e industria química · hasta 16 bar</p>
        <p>Calandradas para liberación limpia y terminadas exactamente según el plano de su torre vertical en polipropileno o poliéster de alta tenacidad.</p>
      </div>
    </div>

    <h2 id="pf-equipment">Equipos que vestimos</h2>
    <p>Además de filtros prensa de placas y membrana, la misma plataforma equipa tambores rotativos, discos al vacío y torres verticales:</p>
    <div class="mini-gallery three">
      <figure><img src="/qfy-content/uploads/pf/pf-drum.jpg" alt="Filtro rotativo de tambor al vacío revestido con tela filtrante" width="1200" height="800" loading="lazy" decoding="async"><figcaption><b>Filtro de tambor al vacío</b> — paño continuo perimetral</figcaption></figure>
      <figure><img src="/qfy-content/uploads/pf/pf-disc.jpg" alt="Filtro horizontal de discos al vacío con sectores de monofilamento" width="1280" height="720" loading="lazy" decoding="async"><figcaption><b>Filtro de discos</b> — sectores abanico cortados por láser</figcaption></figure>
      <figure><img src="/qfy-content/uploads/pf/pf-vertical.jpg" alt="Prensa vertical automática de alta presión" width="474" height="266" loading="lazy" decoding="async"><figcaption><b>Prensa vertical de torre</b> — banda continua a 16 bar</figcaption></figure>
    </div>

    <div class="app-row app-minor">
      <figure class="app-img sm">
        <div class="duo-imgs">
          <img src="/qfy-content/uploads/pf/pf-site1.jpg" alt="Paño filtrante de 1,5 metros de ancho instalado en prensa de cliente, vista 1" width="1200" height="900" loading="lazy" decoding="async">
          <img src="/qfy-content/uploads/pf/pf-site2.jpg" alt="Paño filtrante de 1,5 metros de ancho instalado en prensa de cliente, vista 2" width="1200" height="900" loading="lazy" decoding="async">
        </div>
        <figcaption>Lonas de 1,5 m de ancho trabajando en planta de cliente — sin uniones intermedias en el área útil.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Tejido de gran ancho, cero costuras en zona filtrante</h3>
        <p class="app-tag">Caso en planta</p>
        <p>Tejer en telares anchos permite cubrir placas grandes de 1500 × 1500 mm y 2000 × 2000 mm de una sola pieza, eliminando fugas y tiempos muertos de montaje.</p>
      </div>
    </div>

    <h2 id="pf-fittings">Acabados de placa — cuellos, ojales y sellos</h2>
    <p>Cada lona o paño sale terminado de nuestro taller de confección según su plano de placa: cintas de amarre, cuello barril central, anillos elastoméricos y ojales de latón o acero inoxidable.</p>
    <div class="mini-gallery compact">
      <figure><img src="${LF}/pressfabric-18c03ae3d80b0f015c20e834573e9a52.jpg" alt="Cintas esquineras de sujeción en paño para filtro prensa" width="375" height="245" loading="lazy" decoding="async"><figcaption><b>Amarre esquinero</b> — fijación firme a la placa</figcaption></figure>
      <figure><img src="${LF}/pressfabric-29db0c8745e1b8c6d8e536ddb216cccc.jpg" alt="Cuello de alimentación central cortado por láser en lona de filtro prensa" width="375" height="245" loading="lazy" decoding="async"><figcaption><b>Alimentación central</b> — corte láser sellado</figcaption></figure>
      <figure><img src="${LF}/pressfabric-66153bcbd4a8fbf457dd3486d2c713b9.jpg" alt="Anillo de caucho vulcanizado en perforación de paño filtrante" width="375" height="245" loading="lazy" decoding="async"><figcaption><b>Anillo de caucho</b> — sello estanco sin desgaste</figcaption></figure>
      <figure><img src="${LF}/pressfabric-fdd3ca35bb35625310c5badb33eae602.jpg" alt="Ojales metálicos de latón con refuerzo perimetral en lona filtrante" width="375" height="245" loading="lazy" decoding="async"><figcaption><b>Ojales de latón + refuerzo</b> — borde de alta tracción</figcaption></figure>
    </div>

    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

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
        <a href="${PREFIX}/press-belt/">Banda para Filtro Prensa →</a>
        <a href="${PREFIX}/vacuum-fabric/">Tela para Filtro de Vacío →</a>
        <a href="${PREFIX}/industries/mining/">Minería y Relaves →</a>
        <a href="${PREFIX}/industries/power-generation-fgd/">Generación Eléctrica y FGD →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de lonas y paños para filtro prensa</h2><p>Tamaño de placa + tipo de lodo/pulpa + plano = cotización en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

function pressBeltPage(p, PREFIX = "", croBarEs) {
  const LF = "/qfy-content/uploads/live";
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Banda para Filtro Prensa</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Bandas deshidratadoras tejidas y espirales para filtros prensa de banda — zonas de drenaje por gravedad, cuña y rodillos de alta presión, con costuras inoxidables reforzadas y largo a medida.</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a sección de banda prensa">
      <span class="hj-label">En esta página</span>
      <a href="#pb-belts">Modelos Tejidos</a>
      <a href="#pb-joints">Empalmes</a>
    </nav>
  </div>
</section>

<figure class="pp-hero" style="max-width:820px">
  <img src="${LF}/pressbelt-g7.jpg" alt="Banda deshidratadora de gran ancho en mesa de acabado de fábrica" width="800" height="213" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Bandas Aurora PB en línea de acabado — tejidas en gran ancho y unidas a la medida de su filtro.</figcaption>
</figure>

<section>
  <div class="wrap article">

    <p>${p.intro}</p>

    <h2 id="pb-belts">Bandas tejidas — permeabilidad escalonada por zona</h2>
    <p>Seis construcciones principales cubren desde la mesa de gravedad de alto caudal hasta el prensado fino de alta presión:</p>
    <div class="as-grid">
      <figure class="as-card"><img src="${LF}/pressbelt-f.jpg" alt="Banda tejida modelo 601 en sarga 2/1 para filtro prensa de banda" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>601</b><span>Sarga 2/1 — 433 CFM, banda versátil de prensado general.</span></figcaption></figure>
      <figure class="as-card"><img src="${LF}/pressbelt-g1.jpg" alt="Banda tejida modelo 608 en satén 3/2 de alto drenaje" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>608</b><span>Satén 3/2 — 510 CFM, alta capacidad de drenaje y tracción.</span></figcaption></figure>
      <figure class="as-card"><img src="${LF}/pressbelt-g2.jpg" alt="Banda tejida modelo 613 en sarga 2/2 para zona de gravedad" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>613</b><span>Sarga 2/2 — 633 CFM para mesas de drenaje por gravedad.</span></figcaption></figure>
      <figure class="as-card"><img src="${LF}/pressbelt-g3.jpg" alt="Banda tejida modelo 626 para retención de partículas finas" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>626</b><span>Satén denso para retención de sólidos finos en prensas de doble banda.</span></figcaption></figure>
      <figure class="as-card"><img src="/qfy-content/uploads/df/pb-656.jpg" alt="Malla de prensado modelo 656 en poliamida PA66 resistente a álcalis calientes" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>656 (Poliamida PA66)</b><span>Especial para pulpa celulósica alcalina — duplica la vida útil frente al PET estándar.</span></figcaption></figure>
      <figure class="as-card"><img src="/qfy-content/uploads/sp/sp-9010-4.jpg" alt="Banda espiral con hilos de relleno PET serie SP-P" width="466" height="350" loading="lazy" decoding="async"><figcaption><b>Espiral + relleno (SP-P)</b><span>Banda espiral con hilos de relleno PET, PPS o con PTFE antiadherente.</span></figcaption></figure>
    </div>

    <div class="app-row app-minor">
      <figure class="app-img sm">
        <img src="/qfy-content/uploads/df/pb-press3.jpg" alt="Filtro prensa de banda en operación continua con bandas deshidratadoras Aurora" width="1066" height="800" loading="lazy" decoding="async">
        <figcaption>Filtro prensa de banda en servicio — drenaje libre, cuña y tren de rodillos de presión.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Rendimiento continuo en planta</h3>
        <p class="app-tag">Lodos · Relaves · Jugos · Palma</p>
        <p>El agua libre evacua en segundos en la zona de gravedad, la cuña prepara la torta y los rodillos exprimen hasta lograr la máxima sequedad con desprendimiento limpio en cuchilla.</p>
      </div>
    </div>

    <h2 id="pb-joints">Empalmes reforzados para alta presión de rodillos</h2>
    <p>El empalme soporta tensión continua y flexión sobre rodillos de pequeño diámetro; ofrecemos tres cierres probados:</p>
    <div class="as-grid">
      <figure class="as-card"><img src="${LF}/pressbelt-g4.jpg" alt="Grapa metálica inoxidable Clipper en extremo de banda para filtro prensa" width="500" height="303" loading="lazy" decoding="async"><figcaption><b>Grapa Clipper abierta</b><span>Montaje rápido en paradas programadas sin desmontar rodillos.</span></figcaption></figure>
      <figure class="as-card"><img src="${LF}/pressbelt-g5.jpg" alt="Empalme Clipper cerrado y encapsulado en resina" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>Clipper sellada</b><span>Cierre suave con labio encapsulado para proteger raspadores.</span></figcaption></figure>
      <figure class="as-card"><img src="/qfy-content/uploads/df/joint-double-loop.jpg" alt="Costura de doble bucle tejido sin partes metálicas" width="500" height="350" loading="lazy" decoding="async"><figcaption><b>Doble autobucle</b><span>100% polimérico, flexible y resistente a la corrosión química.</span></figcaption></figure>
    </div>

    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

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
        <a href="${PREFIX}/press-fabric/">Tela y Lona para Filtro Prensa →</a>
        <a href="${PREFIX}/spiral-belt/">Bandas Espirales SP-P →</a>
        <a href="${PREFIX}/industries/mining/">Minería y Relaves →</a>
        <a href="${PREFIX}/industries/food-and-pharma/">Exprimido Alimentario →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de bandas para filtro prensa</h2><p>Ancho × largo + tipo de lodo o fruta = cotización directa en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

function filterCartridgePage(p, PREFIX = "", croBarEs) {
  const LF = "/qfy-content/uploads/live";
  return `
<section class="page-hero">
  <div class="wrap hero-flex">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <a href="${PREFIX}/#solutions">Productos</a> › <span>Cartucho Filtrante</span></nav>
      <span class="series-chip">${p.series} — ${p.seriesIntro}</span>
      <h1>${p.h1}</h1>
      <p class="lede">Siete series de cartuchos plisados para captación de polvo y filtración de fluidos — antiestáticos, hidro-oleofóbicos, ignífugos, PET spunbond, membrana ePTFE, celulosa y PPS / Nomex de alta temperatura.</p>
      ${croBarEs()}
    </div>
    <nav class="hero-jumps" aria-label="Ir a serie de cartuchos">
      <span class="hj-label">Series</span>
      <a href="#fc-anti">Antiestática</a>
      <a href="#fc-ptfe">Membrana PTFE</a>
      <a href="#fc-ht">Alta Temperatura</a>
    </nav>
  </div>
</section>

<figure class="pp-hero">
  <img src="${LF}/cartridge-ef0c498fdcbafdffb7218ce71b4da62a.jpg" alt="Línea completa de cartuchos filtrantes plisados desde celulosa hasta membrana PTFE" width="1640" height="732" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Gama Aurora CT — celulosa, poliéster spunbond, membrana de PTFE y series térmicas.</figcaption>
</figure>

<section>
  <div class="wrap article fc-compact">

    <p>${p.intro}</p>

    <h2 id="fc-series">Siete series técnicas — un medio para cada condición</h2>
    <div class="app-row app-minor">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-52b0fa883f3179d5b4802e1e3ea48dc7.jpg" alt="Cartucho filtrante antiestático con recubrimiento conductivo aluminizado" width="293" height="618" loading="lazy" decoding="async">
        <figcaption>Serie antiestática — recubrimiento conductivo ALU.</figcaption>
      </figure>
      <div class="app-txt">
        <h3 id="fc-anti">Serie Antiestática</h3>
        <p class="app-tag">Atmósferas con polvos explosivos (ATEX)</p>
        <ul class="li-list">
          <li>Poliéster spunbond con recubrimiento conductivo de aluminio importado</li>
          <li>Disipación segura de cargas electrostáticas, alta resistencia química y fácil desprendimiento</li>
          <li>Temperatura operativa: 90 °C (húmedo), 120 °C (seco)</li>
        </ul>
      </div>
    </div>

    <div class="app-row app-minor rev">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-786c3f8c1b7e40d945ff7560fa45cc6f.jpg" alt="Cartucho filtrante repelente al agua y al aceite para polvos húmedos" width="321" height="749" loading="lazy" decoding="async">
        <figcaption>Serie hidrofóbica y oleofóbica.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Serie Hidrofóbica y Oleofóbica</h3>
        <p class="app-tag">Polvos húmedos y neblinas aceitosas</p>
        <ul class="li-list">
          <li>Tratamiento fluorocarbonado repelente a humedad e hidrocarburos que impide el apelmazamiento</li>
          <li>Ideal para mecanizado, molienda húmeda, alimentos grasos y alta concentración de polvo</li>
        </ul>
      </div>
    </div>

    <div class="app-row app-minor">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-g4.jpg" alt="Cartucho filtrante ignífugo para humos de soldadura y corte por plasma" width="375" height="600" loading="lazy" decoding="async">
        <figcaption>Serie retardante de llama — estándar europeo.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Serie Ignífuga (Retardante de Llama)</h3>
        <p class="app-tag">Chispas y partículas incandescentes</p>
        <ul class="li-list">
          <li>Medio tratado con retardante de llama bajo normativa europea para evitar propagación por chispas</li>
          <li>Aplicaciones: aspiración de humos de soldadura, corte láser, oxicorte y esmerilado</li>
        </ul>
      </div>
    </div>

    <div class="app-row app-minor rev">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-dfba4c1f2a18a18351122b8f0edc31a1.jpg" alt="Cartucho filtrante de poliéster spunbond con tapas galvanizadas" width="680" height="1471" loading="lazy" decoding="async">
        <figcaption>PET spunbond — tapas galvanizadas y junta hermética.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Serie Poliéster Spunbond</h3>
        <p class="app-tag">Polvo industrial abrasivo y lavable</p>
        <ul class="li-list">
          <li>Fibra larga continua de PET de alta resistencia mecánica, lavable con agua y apta para altos pulsos</li>
          <li>Aplicaciones: cabina de pintura en polvo, granallado, plásticos, pigmentos, cemento y madera</li>
        </ul>
      </div>
    </div>

    <div class="app-row app-minor">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-0e225dccecd7ce6eca62b7930d9d6964.jpg" alt="Cartucho filtrante laminado con membrana microporosa de PTFE para emisiones submicrónicas" width="602" height="1301" loading="lazy" decoding="async">
        <figcaption>PET + Membrana ePTFE — eficiencia 99,99%+.</figcaption>
      </figure>
      <div class="app-txt">
        <h3 id="fc-ptfe">Serie insignia — PET Spunbond con Membrana de PTFE</h3>
        <p class="app-tag">Emisiones submicrónicas PM2.5</p>
        <ul class="li-list">
          <li>La membrana microporosa de PTFE captura polvo submicrónico en superficie con eficiencia de 99,99%+</li>
          <li>Mantiene baja la pérdida de carga y extiende la vida útil a 2–3 años reduciendo consumo de aire comprimido</li>
          <li>Aplicaciones: farmacéutica, humos finos de soldadura, cemento, tabaco y química fina</li>
        </ul>
      </div>
    </div>

    <div class="app-row app-minor rev">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-6cba53c0be68a084572efd4e5139a53b.jpg" alt="Cartucho filtrante de celulosa plisado ancho para admisión de aire" width="793" height="1402" loading="lazy" decoding="async">
        <figcaption>Serie celulosa — pliegue ancho de gran superficie.</figcaption>
      </figure>
      <div class="app-txt">
        <h3>Serie Celulosa / Mezcla Sintética</h3>
        <p class="app-tag">Turbinas de gas, compresores y aire seco</p>
        <ul class="li-list">
          <li>Gran área filtrante efectiva con malla interior romboidal anticorrosiva y sello de cloropreno</li>
          <li>Aplicaciones: admisión de turbinas de gas, compresores centrífugos y granallado en seco</li>
        </ul>
      </div>
    </div>

    <div class="app-row app-minor">
      <figure class="app-img sm">
        <img src="${LF}/cartridge-g1.jpg" alt="Cartucho filtrante de alta temperatura en PPS o Nomex hasta 190 grados C" width="206" height="600" loading="lazy" decoding="async">
        <figcaption>Serie alta temperatura — PPS / Nomex hasta 190 °C.</figcaption>
      </figure>
      <div class="app-txt">
        <h3 id="fc-ht">Serie Alta Temperatura — PPS / Nomex</h3>
        <p class="app-tag">Gases calientes hasta 190 °C</p>
        <ul class="li-list">
          <li>Medios plisados en <b>PPS (Ryton)</b> y <b>Nomex</b> unidos con adhesivos epóxicos térmicos y tapas metálicas</li>
          <li>Diseñados para gases calientes y corrosivos donde el poliéster convencional no resiste</li>
        </ul>
      </div>
    </div>

    <h2>Especificaciones — datos de ensayo en fábrica</h2>
    <table class="spec-table">
      <caption>${p.params.caption}</caption>
      <thead><tr>${p.params.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${p.params.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>

    <div class="accounting"><span class="ico">Σ</span><p>${p.accounting}</p></div>

    <div class="oem-box">
      <h3>Compatibilidad con equipos y alojamientos</h3>
      <p>${p.oem.join(" · ")}</p>
    </div>

    <h2>Preguntas Frecuentes</h2>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>

    <div class="related">
      <h2>Páginas Relacionadas</h2>
      <div class="related-grid">
        <a href="${PREFIX}/products/filter-bag/">Manga Filtrante →</a>
        <a href="${PREFIX}/industries/power-generation-fgd/">Generación Eléctrica y FGD →</a>
        <a href="${PREFIX}/industries/wood-based-panels/">Tableros MDF y OSB →</a>
        <a href="${PREFIX}/industries/mining/">Minería y Minerales →</a>
      </div>
    </div>

    <div class="cta-band">
      <div><h2>Solicite cotización de cartuchos filtrantes</h2><p>Diámetro × altura + tipo de tapa + polvo/fluido = cotización en 24 horas.</p></div>
      <a class="btn" href="#rfq">Cotizar Ahora</a>
    </div>
  </div>
</section>`;
}

module.exports = { squareMeshPage, pressFabricPage, pressBeltPage, filterCartridgePage };
