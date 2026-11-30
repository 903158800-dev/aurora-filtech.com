// Página Nosotros (About Us) en Español —— Perfil corporativo + Cadena integral de 6 etapas en planta
function aboutPage(PREFIX = "") {
  const EQ = "/qfy-content/uploads/eq";
  const step = (n, title, tag, img, alt, w, h, txt, wide) => `
    <div class="eq-step">
      <div class="app-txt">
        <h3>${n} · ${title}</h3>
        <p class="app-tag">${tag}</p>
        <p>${txt}</p>
      </div>
      <figure class="eq-strip${wide ? "" : " half"}">
        <img src="${EQ}/${img}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">
      </figure>
    </div>`;
  return `
<section class="page-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Migas de pan"><a href="${PREFIX}/">Inicio</a> › <span>Nosotros</span></nav>
    <span class="kicker">Empresa · Capacidad Fabril</span>
    <h1 style="margin-top:12px">Sobre Aurora Filtech</h1>
    <p class="lede">Fabricante directo de telas filtrantes y vestiduras PMC con más de 30 años de trayectoria — 3 plantas propias, telares alemanes Dornier, cadena integrada desde el hilo hasta la confección y rigor histórico como tejedor OEM para marcas europeas.</p>
  </div>
</section>

<figure class="pp-hero">
  <img src="${EQ}/eq-hero.jpg" alt="Vista panorámica de la nave climatizada de tejido de Aurora Filtech con filas de telares industriales" width="1400" height="527" loading="eager" fetchpriority="high" decoding="async">
  <figcaption>Nave principal de tejido — vestiduras para máquinas de papel, bandas secadoras y telas filtrantes tejidas en telares alemanes.</figcaption>
</figure>

<section>
  <div class="wrap article">

    <h2>Quiénes somos</h2>
    <p>Aurora Filtech es un fabricante industrial especializado en vestiduras para máquinas de papel (PMC) y medios textiles de filtración: telas de formación, telas secadoras antiestáticas, bandas espirales, mallas cuadradas y lonas/paños para filtros prensa destinados a las industrias de papel y celulosa, tableros MDF/OSB, minería, energía, alimentación y farmacéutica. Contamos con más de 30 años tejiendo en 3 fábricas propias y durante años produjimos bajo contrato OEM para reconocidas casas europeas de mallas técnicas: sus planos, sus tolerancias y su disciplina de calidad — hoy disponibles directamente de fábrica para España y América Latina.</p>
    <div class="hero-stats" style="margin:18px 0 8px">
      <div><b>30+</b><span>Años tejiendo</span></div>
      <div><b>3</b><span>Plantas propias</span></div>
      <div><b>6</b><span>Etapas internas</span></div>
      <div><b>Global</b><span>Normas ISO/OEM</span></div>
    </div>
    <p>Nuestras oficinas en <b>Londres (Reino Unido)</b> y <b>Changzhou (China)</b> mantienen la ingeniería de aplicaciones cerca de Europa y América: envíenos el plano de su equipo o una muestra usada y fabricaremos el reemplazo exacto en nuestros propios telares.</p>

    <h2>Capacidad de producción — las 6 etapas bajo nuestro propio techo</h2>
    <p>La mayoría de las comercializadoras no tejen nada. Aurora controla internamente todo el proceso: extrusión e hilatura, urdido, tejido en sala climatizada, termofijado, corte láser y confección pesada. Por eso cada rollo y cada banda tiene trazabilidad completa lote por lote:</p>

    ${step(1, "Extrusión y torsión de hilos técnicos", "Donde nace el medio filtrante",
      "eq-yarn.jpg", "Línea propia de producción y torsión de hilos multifilamento y monofilamento de poliéster", 1300, 360,
      "Producimos nuestros propios hilos multifilamento y monofilamento técnicos, controlando internamente título, torsión y tenacidad en lugar de depender de lotes comerciales genéricos.", true)}

    ${step(2, "Urdido de plegadores de precisión", "Miles de cabos con tensión idéntica",
      "eq-warping.jpg", "Urdidores industriales enrollando miles de hilos de urdimbre con control electrónico de tensión", 1300, 360,
      "Los bastidores de urdido enrollan miles de hilos bajo tensión electrónica constante. Esa uniformidad garantiza que la densidad y los CFM finales sean idénticos de borde a borde en anchos de hasta 6 metros.", true)}

    ${step(3, "Tejido en nave climatizada con telares Dornier", "Temperatura y humedad constantes",
      "eq-weaving.jpg", "Sala climatizada de tejido industrial con baterías de telares para telas filtrantes", 1300, 360,
      "Tejemos en naves con clima controlado las 24 horas: mantener constantes humedad y temperatura asegura que la tela despachada en marzo tenga exactamente la misma geometría de poro que la despachada en septiembre. Los <b>telares alemanes Dornier</b> (abajo) son la base de nuestra precisión en vestiduras PMC y filtración pesada.", true)}

    <figure class="eq-strip">
      <img src="${EQ}/eq-dornier.jpg" alt="Telar alemán Dornier de gran ancho tejiendo tela filtrante técnica", width="1300" height="360" loading="lazy" decoding="async">
      <figcaption>Telares alemanes Dornier operando en nuestra nave climatizada.</figcaption>
    </figure>

    ${step(4, "Termofijado (Heat setting)", "Estabilidad dimensional en caliente",
      "eq-heatset.jpg", "Línea de termofijado estabilizando tela filtrante bajo temperatura controlada", 1300, 360,
      "La tela cruda pasa por calandras y hornos de termofijado que bloquean la memoria molecular del polímero: la abertura permanece cuadrada, la banda no encoge ni ondula y los CFM se mantienen estables a temperatura de operación.", true)}

    ${step(5, "Corte láser de gran formato", "Bordes sellados sin deshilachado",
      "eq-laser.jpg", "Mesa de corte láser de gran formato cortando paños para filtro prensa", 1000, 890,
      "Mesas láser CNC cortan paños de filtro prensa, sectores de discos y bandas a medida con precisión milimétrica, fundiendo instantáneamente el borde para impedir cualquier deshilachado en servicio.")}

    ${step(6, "Confección industrial y uniones", "Lista para instalar en máquina",
      "eq-sewing.jpg", "Estaciones de costura industrial confeccionando lonas para filtro prensa con costuras múltiples", 1000, 682,
      "El paso final: costuras multicordón, cuellos centrales, ojales metálicos, refuerzos perimetrales y empalmes espirales PEEK o Clipper según el plano de su filtro — la tela llega lista para producir.")}

    <div class="accounting"><span class="ico">Σ</span><p><b>Qué significa esta integración para su planta.</b> Cada parámetro que usted compra — permeabilidad CFM, micraje nominal, resistencia a la tracción y vida de la costura — se ajusta dentro de nuestras paredes. Cuando requiere adaptar una tela a una pulpa difícil, habla directamente con quienes la hilan, tejen y termofijan.</p></div>

    <div class="cta-band">
      <div><h2>Envíenos su plano o muestra — lo fabricamos en planta</h2><p>Plano de placa o etiqueta de banda + modelo de equipo = cotización formal en 24 horas.</p></div>
      <a class="btn" href="#rfq">Solicitar Cotización</a>
    </div>
  </div>
</section>`;
}

module.exports = { aboutPage };
