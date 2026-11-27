const { useState, useEffect, useRef, useContext, createContext, useCallback, Fragment } = React;
const { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useInView, animate, useReducedMotion } = Motion;

/* ================================================================
   DATA
   ================================================================ */
const SRC = {
  cofer: { t: 'FMI, COFER · 2T 2026 (publicado el 30 de septiembre de 2026)', u: 'https://data.imf.org/en/Dashboards/COFER%20Dashboard' },
  bis: { t: 'BIS, Encuesta Trienal de Bancos Centrales · abril de 2025', u: null },
  brookings: { t: 'Brookings, «The changing role of the US dollar» · datos de 2022', u: 'https://www.brookings.edu/articles/the-changing-role-of-the-us-dollar/' },
  gao: { t: 'GAO, informe del 9 de noviembre de 2026 · deuda a septiembre de 2026', u: 'https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/' },
  cbo: { t: 'CBO, Monthly Budget Review: año fiscal 2026 (noviembre de 2026)', u: 'https://www.cbo.gov/publication/61986' },
  wgc: { t: 'World Gold Council, Gold Demand Trends · año completo 2025', u: 'https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2025/central-banks' },
  swift: { t: 'SWIFT, Global Currency Tracker · enero de 2026', u: 'https://www.fxcintel.com/research/analysis/swift-global-currency-tracker-jan-26' },
  fed: { t: 'Reserva Federal, «The International Role of the U.S. Dollar – 2025 Edition»', u: 'https://www.federalreserve.gov/econres/notes/feds-notes/the-international-role-of-the-u-s-dollar-2025-edition-20250718.html' },
  frh: { t: 'Federal Reserve History: Bretton Woods (1944) y fin de la convertibilidad (1971)', u: 'https://www.federalreservehistory.org/' },
};

const EPISODES = [
  {
    n: '01', art: 'globe', title: 'El rey del mundo', q: '¿Cómo llegó el dólar a dominar la economía mundial?', dur: '6 min',
    hook: 'Imagina un idioma que todos usan en los aeropuertos del mundo, aunque no sea su lengua materna. En el dinero, ese idioma es el dólar.',
    body: ['Una empresa mexicana que compra componentes en Corea, un banco brasileño que presta a una compañía turca, un país que guarda sus ahorros para emergencias: una gran parte de esas operaciones pasa por el dólar.', 'Ninguna ley obliga a hacerlo. Se usa porque casi todos lo aceptan, porque es fácil comprarlo y venderlo en enormes cantidades y porque detrás hay mercados financieros muy profundos.'],
    analogy: 'Es como la red social donde están todos tus amigos: aunque aparezca una mejor, cambiarte cuesta, porque todos siguen ahí.',
    stats: [
      { v: 89.2, d: 1, u: '%', l: 'de las operaciones de divisas del mundo tienen al dólar en uno de sus lados', s: 'bis' },
      { v: 56.7, d: 2, u: '%', l: 'de las reservas internacionales reportadas por moneda están en dólares', s: 'cofer' },
      { v: 54, d: 0, u: '%', l: 'de las facturas del comercio internacional se emiten en dólares', s: 'brookings' },
    ],
    chart: 'reign',
    questions: ['¿Por qué un país usaría dólares para comerciar con otro país que no es Estados Unidos?', '¿Qué ventaja obtiene Estados Unidos si el mundo entero necesita su moneda?'],
    sources: ['bis', 'cofer', 'brookings', 'fed'],
  },
  {
    n: '02', art: 'throne', title: 'La conquista del trono', q: 'Bretton Woods, el petróleo y la construcción del sistema.', dur: '7 min',
    hook: 'Ningún rey llega solo al trono. El dólar tuvo un momento, un acuerdo y un aliado inesperado: el petróleo.',
    body: ['En 1944, en Bretton Woods, 44 países acordaron un sistema nuevo: sus monedas quedaban fijadas al dólar, y el dólar se podía cambiar por oro a 35 dólares la onza.', 'El 15 de agosto de 1971, el presidente Nixon suspendió esa convertibilidad. En 1974, Estados Unidos y Arabia Saudita sellaron una cooperación económica: el petróleo se siguió vendiendo en dólares y parte de esas ganancias se invirtió en bonos del Tesoro.'],
    analogy: 'En 1944 el dólar era un vale canjeable por oro. En 1971 dejó de canjearse… y la gente siguió aceptando el vale, porque confiaba en quien lo emitía.',
    stats: [
      { v: 44, d: 0, u: '', l: 'países firmaron los acuerdos de Bretton Woods en 1944', s: 'frh' },
      { v: 35, d: 0, u: ' USD', l: 'era el precio fijo de una onza de oro en ese sistema', s: 'frh' },
      { v: 1971, d: 0, u: '', l: 'año en que el dólar dejó de cambiarse por oro', s: 'frh', plain: true },
    ],
    chart: 'timeline',
    questions: ['Si el dólar ya no está respaldado por oro, ¿qué lo respalda hoy?', '¿Qué le pasa a una moneda cuando la gente deja de confiar en quien la emite?'],
    sources: ['frh', 'fed'],
  },
  {
    n: '03', art: 'cracks', title: 'Las primeras grietas', q: 'Deuda, déficits y tensiones internacionales.', dur: '8 min',
    hook: 'Hasta las mejores construcciones muestran grietas. Las del dólar todavía no llegan a los cimientos, pero ya se notan en las paredes.',
    body: ['La deuda federal de Estados Unidos llegó a 40.2 billones de dólares al cierre de septiembre de 2026. En 2016 era de 19.6 billones. (Un billón es un millón de millones.)', 'En el año fiscal 2026, el gobierno ingresó 5.4 billones y gastó 7.4. La deuda en manos del público alcanzó el 100% del PIB, el nivel más alto desde 1946. Además, en 2022 el G7 y la Unión Europea congelaron parte de las reservas del banco central ruso: muchos gobiernos tomaron nota de que los ahorros en dólares también pueden quedar bloqueados.'],
    analogy: 'Una familia que cada año gana 5.4 y gasta 7.4 cubre la diferencia con la tarjeta de crédito. Mientras el banco confíe, no pasa nada. La pregunta es cuánto tiempo seguirá confiando.',
    stats: [
      { v: 40.2, d: 1, u: ' billones', l: 'de dólares de deuda federal a septiembre de 2026', s: 'gao' },
      { v: 2.0, d: 1, u: ' billones', l: 'de dólares de déficit en el año fiscal 2026', s: 'cbo' },
      { v: 100, d: 0, u: '%', l: 'del PIB: deuda en manos del público, máximo desde 1946', s: 'cbo' },
    ],
    chart: 'debt',
    questions: ['¿Por qué al resto del mundo le importa cuánto debe Estados Unidos?', 'Si tus ahorros pudieran congelarse por una decisión política, ¿los guardarías en el mismo lugar?'],
    sources: ['gao', 'cbo'],
  },
  {
    n: '04', art: 'rivals', title: 'Los nuevos retadores', q: 'China, BRICS y las alternativas al dólar.', dur: '7 min',
    hook: 'En la sala de espera del trono hay varios aspirantes. Ninguno está listo para sentarse, pero todos están tomando nota.',
    body: ['El euro es la segunda moneda de reserva: 20.60% del total. El yuan apenas llega al 2.11% de las reservas, aunque aparece en el 8.5% de las operaciones de divisas y China opera su propio sistema de pagos internacionales (CIPS) desde 2015.', 'Los BRICS se ampliaron en 2024 y 2025 y discuten pagos en monedas locales, pero no tienen una moneda común. Mientras tanto, los bancos centrales compraron 863 toneladas de oro en 2025: un activo que no depende de ningún gobierno.'],
    analogy: 'El yuan es como un restaurante nuevo con muy buena cocina que no te deja llevarte la comida cuando quieras: atractivo, pero con restricciones. Así funcionan los controles de capital de China.',
    stats: [
      { v: 20.6, d: 2, u: '%', l: 'de las reservas mundiales están en euros', s: 'cofer' },
      { v: 2.11, d: 2, u: '%', l: 'de las reservas mundiales están en yuanes', s: 'cofer' },
      { v: 863, d: 0, u: ' t', l: 'de oro compraron los bancos centrales en 2025', s: 'wgc' },
    ],
    chart: 'gold',
    questions: ['¿Qué necesitaría el yuan para que otros países quisieran guardar ahí sus ahorros?', '¿Por qué un banco central compraría oro, que no paga intereses?'],
    sources: ['cofer', 'bis', 'swift', 'wgc'],
  },
  {
    n: '05', art: 'quake', title: 'El trono tiembla', q: '¿Qué sucede cuando una moneda pierde su hegemonía?', dur: '6 min',
    hook: 'Perder la corona no es lo mismo que perder la cabeza.',
    body: ['En 1999, cerca del 71% de las reservas mundiales estaba en dólares. En el segundo trimestre de 2026, el 56.70%. Sigue siendo el líder, pero ocupa menos espacio en las bóvedas del mundo.', 'La historia tiene un precedente: la libra esterlina fue la moneda dominante hasta la primera mitad del siglo XX. Cedió ese lugar al dólar y sigue existiendo. Perder la hegemonía cambió su influencia; no la hizo desaparecer.'],
    analogy: 'Es pasar de ser el único restaurante del pueblo a ser el más popular de una calle llena de opciones.',
    stats: [
      { v: 71, d: 0, u: '%', l: 'aproximado de las reservas mundiales en dólares en 1999', s: 'cofer', approx: true },
      { v: 56.7, d: 2, u: '%', l: 'de las reservas mundiales en dólares en el 2T 2026', s: 'cofer' },
      { v: 14.3, d: 1, u: ' pts', l: 'porcentuales de participación perdidos en el periodo', s: 'cofer' },
    ],
    chart: 'decline',
    concepts: true,
    questions: ['¿Puede una moneda perder poder y seguir siendo la más usada?', '¿Qué cambiaría en tu vida diaria si el dólar dejara de ser la moneda dominante?'],
    sources: ['cofer'],
  },
  {
    n: '06', art: 'network', title: 'El nuevo orden', q: '¿Estamos avanzando hacia un mundo multipolar?', dur: '8 min',
    hook: 'Si el futuro tiene varios reyes, ¿quién gobierna el reino?',
    body: ['Nadie puede afirmar hoy cómo terminará esta historia. Lo que sí se observa son señales: diversificación de reservas, más oro, más comercio en monedas locales y sistemas de pago alternativos.', 'También hay contrapesos: en las crisis, los inversionistas siguen buscando dólares, y ninguna otra moneda reúne al mismo tiempo confianza, liquidez y mercados tan profundos. Explora los cuatro escenarios posibles.'],
    analogy: 'Pasar de una sola autopista a una red de carreteras: llegas a más lugares, pero el tráfico se vuelve más difícil de coordinar.',
    stats: [
      { v: 4, d: 0, u: '', l: 'escenarios posibles; ninguno está garantizado', s: null, plain: true },
      { v: 56.7, d: 2, u: '%', l: 'de las reservas siguen en dólares: el punto de partida', s: 'cofer' },
      { v: 89.2, d: 1, u: '%', l: 'de las operaciones de divisas incluyen dólares', s: 'bis' },
    ],
    chart: 'scenarios',
    questions: ['¿Un mundo con varias monedas fuertes sería más estable o más complicado?', '¿Qué señal te convencería de que el dólar está perdiendo de verdad su hegemonía?'],
    sources: ['cofer', 'bis', 'fed'],
  },
];

const ACTORS = {
  usa: { n: 'Estados Unidos', r: 'El emisor', m: 'Que el mundo siga ahorrando y endeudándose en dólares: así se financia con más facilidad.', c: 'Que el comercio global se siga facturando en su moneda.', g: 'Las sanciones financieras funcionan porque casi todo el sistema pasa por el dólar.', f: '56.70% de las reservas mundiales', fs: 'FMI, COFER, 2T 2026' },
  chn: { n: 'China', r: 'El aspirante', m: 'Internacionalizar el yuan sin abrir del todo la entrada y salida de capitales.', c: 'Facturar en yuanes parte de su comercio. Opera su sistema de pagos CIPS desde 2015.', g: 'Reducir su exposición a sanciones financieras de Estados Unidos.', f: '2.11% de las reservas · 3.13% de los pagos en SWIFT', fs: 'FMI, 2T 2026 · SWIFT, ene 2026' },
  rus: { n: 'Rusia', r: 'El excluido', m: 'Tras el congelamiento de parte de sus reservas en 2022, reducir el peso del dólar y del euro en sus ahorros.', c: 'Comerciar con sus socios en rublos, yuanes u otras monedas.', g: 'Impulsar alternativas al sistema financiero occidental dentro de los BRICS.', f: '2022: el G7 y la UE congelan parte de sus reservas', fs: 'Hecho documentado' },
  ind: { n: 'India', r: 'El equilibrista', m: 'Desde 2022, su banco central permite liquidar comercio internacional en rupias.', c: 'Ganar margen en sus compras de energía y en su comercio con el Sur Global.', g: 'Participa en los BRICS sin romper su relación estratégica con Estados Unidos.', f: '2022: pagos internacionales en rupias habilitados', fs: 'Banco de la Reserva de la India' },
  brics: { n: 'BRICS', r: 'El club', m: 'Discutir pagos entre miembros en monedas locales. No tienen una moneda común.', c: 'Aumentar el comercio entre sus economías sin pasar necesariamente por el dólar.', g: 'Ampliarse: Egipto, Etiopía, Irán y Emiratos Árabes Unidos (2024); Indonesia (2025).', f: 'No existe una moneda BRICS', fs: 'Existen proyectos de pago, no una divisa común' },
  eu: { n: 'Unión Europea', r: 'El segundo de a bordo', m: 'El euro es la segunda moneda de reserva y el BCE promueve su papel internacional.', c: 'Un gran bloque comercial que factura buena parte de sus intercambios en euros.', g: 'Es aliado de Estados Unidos: compite con el dólar sin buscar destronarlo.', f: '20.60% de las reservas · 28.9% del mercado de divisas', fs: 'FMI, 2T 2026 · BIS, 2025' },
};
const ACTOR_GROUP = { usa: ['usa'], chn: ['chn'], rus: ['rus'], ind: ['ind'], eu: ['eu'], brics: ['brics', 'chn', 'rus', 'ind'] };

const SCENARIOS = [
  { k: 'Continuidad', t: 'Todo sigue igual', pos: { usd: [260, 210, 1.9], eur: [410, 110, .7], cny: [430, 300, .45], au: [100, 320, .5], gbp: [110, 110, .45], oth: [300, 395, .45] }, links: [], q: 'El dólar conserva su dominio sin cambios relevantes.', n: 'Que la confianza en las instituciones y en la deuda estadounidense se mantenga intacta.', s: 'Participación estable en reservas y en el mercado de divisas.' },
  { k: 'Hegemonía debilitada', t: 'Rey con competencia', pos: { usd: [260, 210, 1.45], eur: [385, 125, .95], cny: [400, 300, .7], au: [125, 310, .8], gbp: [135, 115, .55], oth: [270, 390, .6] }, links: [], q: 'El dólar sigue al centro, pero comparte cada vez más espacio. El mundo diversifica sin abandonarlo.', n: 'Que bancos centrales y empresas sigan diversificando poco a poco reservas y financiamiento.', s: 'Caída gradual en reservas, más oro y más comercio en monedas locales.' },
  { k: 'Bloques', t: 'Tres polos', pos: { usd: [260, 100, 1.2], eur: [130, 310, 1.05], cny: [390, 310, 1.05], au: [260, 250, .55], gbp: [60, 170, .45], oth: [460, 170, .45] }, links: [['usd', 'eur'], ['usd', 'cny'], ['eur', 'cny'], ['usd', 'gbp'], ['cny', 'oth']], q: 'Estados Unidos, Europa y China forman zonas monetarias propias.', n: 'Que el yuan sea convertible y confiable, y que el euro gane peso financiero.', s: 'Más reservas en euros y yuanes; sistemas de pago separados.' },
  { k: 'Multipolar', t: 'Sin centro', pos: { usd: [190, 150, .95], eur: [330, 140, .9], cny: [370, 270, .85], au: [230, 290, .8], gbp: [110, 260, .6], oth: [440, 370, .6] }, links: [['usd', 'eur'], ['eur', 'cny'], ['cny', 'au'], ['au', 'usd'], ['usd', 'gbp'], ['gbp', 'au'], ['cny', 'oth'], ['eur', 'au']], q: 'Varias monedas y activos comparten el poder sin un líder claro.', n: 'Que varias monedas reúnan a la vez confianza, liquidez y mercados profundos. Hoy ninguna lo logra.', s: 'Reservas repartidas sin una moneda dominante.' },
];
const NODE_GLYPH = { usd: '$', eur: '€', cny: '¥', au: 'Au', gbp: '£', oth: '…' };

const CONCEPTS = [
  { k: 'Pérdida de hegemonía', a: 'El dólar sigue siendo importante, pero comparte espacio con otras monedas.', e: 'El restaurante sigue lleno, pero ya no es el único de la calle.', now: 'Es la tesis de este documental: un proceso gradual que podría profundizarse.' },
  { k: 'Desdolarización', a: 'Decisiones deliberadas de países o empresas para usar menos dólares en reservas, comercio o deuda.', e: 'Clientes que deciden repartir sus visitas entre varios restaurantes.', now: 'Ocurre de forma parcial: más oro, más pagos en monedas locales.' },
  { k: 'Colapso monetario', a: 'Una moneda pierde casi todo su valor y la gente deja de aceptarla.', e: 'El restaurante cierra y nadie quiere sus vales.', now: 'Ninguno de los datos de este documental describe un colapso del dólar.' },
];

const SCENES = [
  { k: 'notif', t: 'Notificación urgente', c: 'El dólar descubre que China quiere competir por el trono. Lo dejó en visto. Por ahora.' },
  { k: 'speech', t: '¿Cómo que ya no soy la única opción?', c: 'Primera reacción al ver que los bancos centrales compraron 863 toneladas de oro en 2025.' },
  { k: 'crown', t: 'Problemas de equilibrio', c: 'Nadie le quitó la corona. Simplemente ya no está tan firme.' },
  { k: 'couch', t: 'Sesión de los jueves', c: 'Diagnóstico: crisis de identidad leve. Pronóstico: reservado.' },
  { k: 'allies', t: 'Los aliados salen de compras', c: 'No se fueron del reino. Solo abrieron una cuenta en otro lado, por si acaso.' },
];

/* ================================================================
   HELPERS
   ================================================================ */
const MotionPref = createContext(false);
const useCalm = () => { const sys = useReducedMotion(); const user = useContext(MotionPref); return !!(sys || user); };
const fmt = (v, d) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const store = { get(k, f) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const EASE = [0.16, 1, 0.3, 1];

function useFullscreen() {
  const [on, setOn] = useState(false);
  useEffect(() => { const f = () => setOn(!!document.fullscreenElement); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f); }, []);
  const toggle = useCallback(() => {
    const d = document;
    if (d.fullscreenElement) { d.exitFullscreen && d.exitFullscreen().catch(() => {}); return; }
    const el = d.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  }, []);
  const supported = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen;
  return [on, toggle, supported];
}

function CountUp({ to, dec = 0, plain }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const calm = useCalm();
  const [v, setV] = useState(calm ? to : 0);
  useEffect(() => {
    if (!inView) return;
    if (calm) { setV(to); return; }
    const c = animate(plain ? Math.max(0, to - 60) : 0, to, { duration: 1.8, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [inView, calm, to]);
  return <span ref={ref}>{plain ? Math.round(v) : fmt(v, dec)}</span>;
}

const Reveal = ({ children, delay = 0, y = 28, className, as = 'div', ...rest }) => {
  const M = motion[as];
  return <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 0.9, ease: EASE, delay }} {...rest}>{children}</M>;
};

/* ================================================================
   KEY ART (original SVG compositions)
   ================================================================ */
const Crown = ({ x = 0, y = 0, s = 1, glow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <ellipse cx="150" cy="120" rx="190" ry="120" fill="url(#gGlow)" />}
    <path d="M24 168 L38 52 L98 112 L150 20 L202 112 L262 52 L276 168 Z" fill="url(#gGold)" stroke="#7B5E2A" strokeWidth="3" strokeLinejoin="round" />
    <rect x="16" y="160" width="268" height="34" rx="3" fill="url(#gGold2)" stroke="#7B5E2A" strokeWidth="3" />
    <circle cx="38" cy="46" r="10" fill="#E2C47E" /><circle cx="150" cy="14" r="12" fill="#E2C47E" /><circle cx="262" cy="46" r="10" fill="#E2C47E" />
    <circle cx="150" cy="177" r="9" fill="#C42F2A" /><circle cx="92" cy="177" r="6" fill="#1D4A39" /><circle cx="208" cy="177" r="6" fill="#1D4A39" />
  </g>
);

const ArtDefs = ({ id }) => (
  <defs>
    <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0D899" /><stop offset=".55" stopColor="#C9A55C" /><stop offset="1" stopColor="#8A6A30" /></linearGradient>
    <linearGradient id="gGold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D7B66F" /><stop offset="1" stopColor="#7E6029" /></linearGradient>
    <radialGradient id="gGlow"><stop offset="0" stopColor="#C9A55C" stopOpacity=".35" /><stop offset="1" stopColor="#C9A55C" stopOpacity="0" /></radialGradient>
    <radialGradient id={`bg-${id}`} cx=".72" cy=".38" r=".8"><stop offset="0" stopColor="#1E4A3A" /><stop offset=".45" stopColor="#0F271F" /><stop offset="1" stopColor="#070908" /></radialGradient>
    <linearGradient id="gStone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1B211E" /><stop offset=".5" stopColor="#3A433E" /><stop offset="1" stopColor="#151916" /></linearGradient>
    <linearGradient id="gFade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stopColor="#070908" stopOpacity="0" /><stop offset="1" stopColor="#070908" stopOpacity=".95" /></linearGradient>
    <filter id="fGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  </defs>
);

const Column = ({ x, h = 520, y = 120, crack }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-10" y="-26" width="120" height="26" fill="#2A322E" />
    <rect x="0" y="0" width="100" height={h} fill="url(#gStone)" />
    {[18, 38, 62, 82].map(f => <line key={f} x1={f} y1="6" x2={f} y2={h - 6} stroke="#0B0E0C" strokeOpacity=".55" strokeWidth="3" />)}
    <rect x="-14" y={h} width="128" height="22" fill="#2A322E" />
    {crack && <path d={crack} fill="none" stroke="#D2332B" strokeWidth="3" strokeLinejoin="round" filter="url(#fGlow)" />}
  </g>
);

function KeyArt({ v, id, hero }) {
  const W = 1600, H = 900;
  return (
    <svg className="keyart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={ART_LABEL[v]}>
      <ArtDefs id={id} />
      <rect width={W} height={H} fill={`url(#bg-${id})`} />
      {v === 'hero' && (<g>
        <text x="1180" y="860" fontSize="980" textAnchor="middle" fill="#F2EEE6" fillOpacity=".035" fontFamily="Bodoni Moda, serif">$</text>
        <Column x={820} y={150} h={600} crack="M52 0 L40 120 L66 220 L34 330 L60 440 L44 600" />
        <Column x={1040} y={150} h={600} />
        <Column x={1260} y={150} h={600} crack="M48 120 L70 210 L50 300" />
        <Column x={1480} y={150} h={600} />
        <rect x="790" y="96" width="830" height="30" fill="#2A322E" />
        <path d="M790 96 L1205 20 L1620 96 Z" fill="#20282A" stroke="#3A433E" strokeWidth="2" />
        <path d="M620 300 L760 340 L860 330 L960 420 L1040 400 L1140 520 L1220 500 L1320 640 L1400 620 L1560 800" fill="none" stroke="#D2332B" strokeWidth="5" filter="url(#fGlow)" className="redline" pathLength="1" />
        <g className="hero-crown"><Crown x={1010} y={250} s={1.25} /></g>
      </g>)}
      {v === 'globe' && (<g>
        <circle cx="1100" cy="520" r="300" fill="none" stroke="#C9A55C" strokeOpacity=".35" strokeWidth="2" />
        {[60, 130, 200, 260].map(r => <ellipse key={r} cx="1100" cy="520" rx={r} ry="300" fill="none" stroke="#C9A55C" strokeOpacity=".22" strokeWidth="2" />)}
        {[-200, -100, 0, 100, 200].map(d => <ellipse key={d} cx="1100" cy={520 + d} rx={Math.sqrt(300 * 300 - d * d)} ry="26" fill="none" stroke="#C9A55C" strokeOpacity=".2" strokeWidth="2" />)}
        <Crown x={950} y={70} s={1} />
        <text x="1100" y="640" fontSize="300" textAnchor="middle" fill="#F2EEE6" fillOpacity=".9" fontFamily="Bodoni Moda, serif">$</text>
      </g>)}
      {v === 'throne' && (<g>
        <path d="M900 780 L900 300 Q1100 120 1300 300 L1300 780" fill="#121815" stroke="#C9A55C" strokeWidth="3" />
        <rect x="860" y="600" width="480" height="60" fill="url(#gGold2)" />
        <rect x="920" y="660" width="40" height="150" fill="#1A201D" /><rect x="1240" y="660" width="40" height="150" fill="#1A201D" />
        {[0, 1, 2].map(i => <path key={i} d={`M${820 + i * 190} 890 L${1000 + i * 190} 890 L${980 + i * 190} 820 L${840 + i * 190} 820 Z`} fill="url(#gGold)" stroke="#7B5E2A" strokeWidth="3" />)}
        <path d="M600 520 Q640 440 680 520 A40 40 0 1 1 600 520 Z" fill="#0B0D0C" stroke="#C9A55C" strokeWidth="2" />
        <text x="1100" y="590" fontSize="260" textAnchor="middle" fill="#F2EEE6" fontFamily="Bodoni Moda, serif">$</text>
        <Crown x={995} y={170} s={.7} glow={false} />
      </g>)}
      {v === 'cracks' && (<g>
        <Column x={900} y={130} h={660} crack="M50 0 L34 140 L70 260 L30 380 L64 520 L40 660" />
        <Column x={1120} y={130} h={660} crack="M60 80 L30 200 L64 300 M30 200 L4 260" />
        <Column x={1340} y={130} h={660} />
        <rect x="870" y="76" width="620" height="30" fill="#2A322E" />
        <path d="M1460 200 L1500 260 L1480 330" fill="none" stroke="#D2332B" strokeWidth="3" />
        <rect x="1470" y="780" width="50" height="22" fill="#3A433E" transform="rotate(18 1495 790)" />
      </g>)}
      {v === 'rivals' && (<g>
        <ellipse cx="1120" cy="820" rx="560" ry="60" fill="#000" fillOpacity=".5" />
        <text x="1300" y="620" fontSize="420" textAnchor="middle" fill="url(#gGold)" fontFamily="Bodoni Moda, serif" filter="url(#fGlow)">$</text>
        {[['€', 760, .55], ['¥', 960, .45], ['Au', 1560, .4]].map(([g, x, o]) => <text key={g} x={x} y="760" fontSize="230" textAnchor="middle" fill="#F2EEE6" fillOpacity={o} fontFamily="Bodoni Moda, serif">{g}</text>)}
        <rect x="1190" y="640" width="220" height="40" fill="#1A201D" stroke="#C9A55C" />
      </g>)}
      {v === 'quake' && (<g>
        <g transform="rotate(-6 1150 600)">
          <path d="M960 800 L960 330 Q1150 160 1340 330 L1340 800" fill="#121815" stroke="#C9A55C" strokeWidth="3" />
          <rect x="920" y="620" width="460" height="56" fill="url(#gGold2)" />
          <text x="1150" y="610" fontSize="240" textAnchor="middle" fill="#F2EEE6" fontFamily="Bodoni Moda, serif">$</text>
        </g>
        <g transform="rotate(22 1300 300)"><Crown x={1190} y={200} s={.62} glow={false} /></g>
        <path d="M560 760 L700 760 L720 700 L740 820 L760 640 L780 860 L800 720 L820 760 L1600 760" fill="none" stroke="#D2332B" strokeWidth="4" filter="url(#fGlow)" />
      </g>)}
      {v === 'network' && (<g>
        {[[1000, 300, 1250, 420], [1250, 420, 1450, 260], [1250, 420, 1180, 660], [1000, 300, 1180, 660], [1450, 260, 1520, 600], [1180, 660, 1520, 600], [820, 520, 1000, 300], [820, 520, 1180, 660]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="#C9A55C" strokeOpacity=".35" strokeWidth="2" />)}
        {[['$', 1250, 420, 70, '#C9A55C'], ['€', 1000, 300, 52, '#2A4A3D'], ['¥', 1450, 260, 48, '#2A4A3D'], ['Au', 1180, 660, 46, '#2A4A3D'], ['£', 1520, 600, 38, '#2A4A3D'], ['₹', 820, 520, 36, '#2A4A3D']].map(([g, x, y, r, f]) => (
          <g key={g}><circle cx={x} cy={y} r={r} fill={f} stroke="#C9A55C" strokeWidth="2" /><text x={x} y={y + r * .35} fontSize={r * .95} textAnchor="middle" fill="#F2EEE6" fontFamily="Bodoni Moda, serif">{g}</text></g>
        ))}
      </g>)}
      <rect width={W} height={H} fill="url(#gFade)" />
      {!hero && <rect width={W} height={H} fill="none" />}
    </svg>
  );
}
const ART_LABEL = { hero: 'Columnas imperiales agrietadas, una corona dorada y una gráfica roja descendente', globe: 'Un globo de líneas doradas coronado por el signo de dólar', throne: 'Un trono sobre lingotes de oro, junto a una gota de petróleo', cracks: 'Columnas de piedra con grietas rojas', rivals: 'Un dólar dorado observado por el euro, el yen y el oro en la penumbra', quake: 'Un trono inclinado, una corona que resbala y una línea sísmica roja', network: 'Una red de monedas conectadas sin un centro único' };

/* ================================================================
   CHARTS
   ================================================================ */
function HBars({ rows, max = 100, unit = '%' }) {
  return (
    <div className="hbars">
      {rows.map((r, i) => (
        <div className="hbar" key={r.k}>
          <span className="hbar-k">{r.k}</span>
          <div className="hbar-track"><motion.i style={{ background: r.c }} initial={{ width: 0 }} whileInView={{ width: `${(r.v / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: i * 0.15 }} /></div>
          <span className="hbar-v">{fmt(r.v, r.d ?? 1)}{unit}</span>
        </div>
      ))}
    </div>
  );
}

function Stack() {
  const parts = [{ k: 'Dólar', v: 56.70, c: '#C9A55C', t: 'Más de la mitad de la caja fuerte del mundo.' }, { k: 'Euro', v: 20.60, c: '#2F6B55', t: 'El segundo lugar, y el que más creció en el trimestre.' }, { k: 'Yuan', v: 2.11, c: '#D2332B', t: 'Mucho ruido mediático, poca presencia en reservas, por ahora.' }, { k: 'Otras', v: 20.59, c: '#4A514D', t: 'Yen, libra, dólares canadiense y australiano, franco suizo y otras.' }];
  const [on, setOn] = useState(0);
  return (
    <div className="stackchart">
      <div className="stackbar" role="group" aria-label="Reservas por moneda">
        {parts.map((p, i) => (
          <motion.button key={p.k} type="button" className={'stackseg' + (on === i ? ' on' : '')} style={{ background: p.c }} initial={{ width: 0 }} whileInView={{ width: `calc(${p.v}% - 3px)` }} viewport={{ once: true }} transition={{ duration: 1.3, ease: EASE, delay: i * 0.12 }} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-label={`${p.k} ${fmt(p.v, 2)}%`} />
        ))}
      </div>
      <p className="readout" aria-live="polite"><b>{parts[on].k}: {fmt(parts[on].v, 2)}%.</b> {parts[on].t}</p>
    </div>
  );
}

function Columns({ groups, unit, max: maxAll }) {
  return (
    <div className="cols">
      {groups.map((g, gi) => (
        <div className="colgroup" key={gi}>{(() => null)()}
          <div className="colbars">
            {g.items.map((it, i) => (
              <div className="colitem" key={it.k}>
                <span className="col-v">{fmt(it.v, it.d ?? 1)}{unit}</span>
                <div className="col-track"><motion.i style={{ background: it.c }} initial={{ height: 0 }} whileInView={{ height: `${(it.v / (g.max || maxAll)) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.2 + gi * 0.3 }} /></div>
                <span className="col-k">{it.k}</span>
              </div>
            ))}
          </div>
          <p className="col-cap">{g.cap}</p>
        </div>
      ))}
    </div>
  );
}

function TimelineChart() {
  const pts = [{ y: '1944', t: 'Bretton Woods: monedas fijadas al dólar; dólar convertible en oro.' }, { y: '1971', t: 'Fin de la convertibilidad del dólar en oro.' }, { y: '1974', t: 'Cooperación EE.UU.–Arabia Saudita: petróleo en dólares.' }, { y: '1999', t: 'Nace el euro, primer rival con tamaño.' }];
  const [on, setOn] = useState(0);
  return (
    <div className="tlc">
      <svg viewBox="0 0 800 120" className="tlc-svg" aria-hidden="true">
        <motion.line x1="40" y1="60" x2="760" y2="60" stroke="#C9A55C" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
        {pts.map((p, i) => <motion.circle key={p.y} cx={40 + i * 240} cy="60" r={on === i ? 12 : 8} fill={on === i ? '#D2332B' : '#0B0D0C'} stroke="#C9A55C" strokeWidth="2" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.3 }} />)}
      </svg>
      <div className="tlc-btns" role="tablist" aria-label="Fechas clave">
        {pts.map((p, i) => <button key={p.y} type="button" role="tab" aria-selected={on === i} className="tlc-btn" onClick={() => setOn(i)}>{p.y}</button>)}
      </div>
      <AnimatePresence mode="wait"><motion.p key={on} className="tlc-t" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }}>{pts[on].t}</motion.p></AnimatePresence>
    </div>
  );
}

function DeclineChart() {
  // Only two sourced points; the line connects them and is labeled as a simplification.
  const y = v => 300 - (v - 40) * 6;
  return (
    <div className="decline">
      <svg viewBox="0 0 700 340" role="img" aria-label="Participación del dólar en las reservas: aproximadamente 71% en 1999 y 56.70% en el segundo trimestre de 2026">
        {[50, 60, 70].map(g => <g key={g}><line x1="70" x2="660" y1={y(g)} y2={y(g)} stroke="#F2EEE6" strokeOpacity=".1" /><text x="56" y={y(g) + 5} fontSize="14" textAnchor="end" fill="#A39E93" fontFamily="Manrope, sans-serif">{g}%</text></g>)}
        <motion.line x1="110" y1={y(71)} x2="620" y2={y(56.7)} stroke="#D2332B" strokeWidth="4" strokeDasharray="10 8" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: EASE, delay: .3 }} />
        <motion.circle cx="110" cy={y(71)} r="9" fill="#F2EEE6" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} />
        <motion.circle cx="620" cy={y(56.7)} r="9" fill="#D2332B" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 2 }} />
        <text x="110" y={y(71) - 22} fontSize="22" textAnchor="middle" fill="#F2EEE6" fontFamily="Manrope, sans-serif">≈71%</text>
        <text x="620" y={y(56.7) - 22} fontSize="22" textAnchor="middle" fill="#F2EEE6" fontFamily="Manrope, sans-serif">56.70%</text>
        <text x="110" y="330" fontSize="15" textAnchor="middle" fill="#A39E93" fontFamily="Manrope, sans-serif">1999</text>
        <text x="620" y="330" fontSize="15" textAnchor="middle" fill="#A39E93" fontFamily="Manrope, sans-serif">2T 2026</text>
      </svg>
      <p className="note">Solo se muestran los dos puntos con fuente. La línea punteada los une; no representa la trayectoria año por año.</p>
    </div>
  );
}

function ScenarioChart() {
  const [si, setSi] = useState(1);
  const s = SCENARIOS[si];
  return (
    <div className="scen">
      <div className="scen-tabs" role="tablist" aria-label="Escenarios">
        {SCENARIOS.map((x, i) => <button key={x.k} type="button" role="tab" aria-selected={si === i} className="scen-tab" onClick={() => setSi(i)}><small>Escenario {['I', 'II', 'III', 'IV'][i]}</small>{x.k}</button>)}
      </div>
      <div className="scen-body">
        <svg viewBox="0 0 520 420" className="scen-svg" role="img" aria-label={`Esquema conceptual del escenario ${s.k}`}>
          <circle cx="260" cy="210" r="130" fill="none" stroke="#F2EEE6" strokeOpacity=".1" strokeDasharray="2 6" /><circle cx="260" cy="210" r="195" fill="none" stroke="#F2EEE6" strokeOpacity=".08" strokeDasharray="2 6" />
          {s.links.map(([a, b]) => <motion.line key={si + a + b} x1={s.pos[a][0]} y1={s.pos[a][1]} x2={s.pos[b][0]} y2={s.pos[b][1]} stroke="#C9A55C" strokeOpacity=".4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .9, delay: .4 }} />)}
          {Object.keys(NODE_GLYPH).map(id => {
            const [x, y, k] = s.pos[id];
            return (
              <motion.g key={id} initial={false} animate={{ x, y, scale: k }} transition={{ type: 'spring', stiffness: 70, damping: 16 }}>
                <circle r="38" fill={id === 'usd' ? '#C9A55C' : '#173A2D'} stroke="#C9A55C" strokeWidth="1.5" />
                <text y="13" fontSize={id === 'au' ? 28 : 36} fontWeight="700" textAnchor="middle" fill={id === 'usd' ? '#0B0D0C' : '#F2EEE6'} fontFamily="Bodoni Moda, serif">{NODE_GLYPH[id]}</text>
              </motion.g>
            );
          })}
        </svg>
        <AnimatePresence mode="wait">
          <motion.dl key={si} className="scen-text" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: .4 }}>
            <h4>{s.t}</h4>
            <div><dt>Qué significa</dt><dd>{s.q}</dd></div>
            <div><dt>Qué tendría que pasar</dt><dd>{s.n}</dd></div>
            <div><dt>Señales a vigilar</dt><dd>{s.s}</dd></div>
          </motion.dl>
        </AnimatePresence>
      </div>
      <p className="note">Esquema conceptual: el tamaño de los círculos no representa datos ni pronósticos.</p>
    </div>
  );
}

function EpisodeChart({ kind }) {
  if (kind === 'reign') return (<div className="chart-pair">
    <div><h4 className="chart-h">¿En qué moneda guarda sus ahorros el mundo?</h4><Stack /><p className="src">{SRC.cofer.t}</p></div>
    <div><h4 className="chart-h">¿Qué moneda aparece en cada operación de divisas?</h4><HBars rows={[{ k: 'Dólar', v: 89.2, c: '#C9A55C' }, { k: 'Euro', v: 28.9, c: '#2F6B55' }, { k: 'Yuan', v: 8.5, c: '#D2332B' }]} /><p className="note">Cada operación involucra dos monedas, por eso el total de todas suma 200%.</p><p className="src">{SRC.bis.t}</p></div>
  </div>);
  if (kind === 'timeline') return <div><h4 className="chart-h">Cuatro fechas que construyeron el trono</h4><TimelineChart /><p className="src">{SRC.frh.t}</p></div>;
  if (kind === 'debt') return (<div>
    <h4 className="chart-h">La deuda y el presupuesto, en billones de dólares</h4>
    <Columns max={42} unit="" groups={[{ cap: 'Deuda federal total', max: 42, items: [{ k: '2016', v: 19.6, c: '#4A514D' }, { k: 'Sep 2026', v: 40.2, c: '#D2332B' }] }, { cap: 'Año fiscal 2026 (escala propia)', max: 8, items: [{ k: 'Ingresos', v: 5.4, c: '#2F6B55' }, { k: 'Gasto', v: 7.4, c: '#C9A55C' }] }]} />
    <p className="src">{SRC.gao.t} · {SRC.cbo.t}</p>
  </div>);
  if (kind === 'gold') return (<div className="chart-pair">
    <div><h4 className="chart-h">Compras de oro de los bancos centrales (toneladas)</h4><Columns max={1150} unit="" groups={[{ cap: 'Toneladas netas por año', items: [{ k: 'Prom. 2010–21', v: 473, d: 0, c: '#4A514D' }, { k: '2024', v: 1092, d: 0, c: '#C9A55C' }, { k: '2025', v: 863, d: 0, c: '#C9A55C' }] }]} /><p className="src">{SRC.wgc.t}</p></div>
    <div><h4 className="chart-h">Los retadores en las reservas mundiales</h4><HBars rows={[{ k: 'Euro', v: 20.6, d: 2, c: '#2F6B55' }, { k: 'Yuan', v: 2.11, d: 2, c: '#D2332B' }]} max={60} /><p className="note">El dólar, como referencia: 56.70%.</p><p className="src">{SRC.cofer.t}</p></div>
  </div>);
  if (kind === 'decline') return <div><h4 className="chart-h">Participación del dólar en las reservas mundiales</h4><DeclineChart /><p className="src">{SRC.cofer.t}</p></div>;
  if (kind === 'scenarios') return <div><h4 className="chart-h">Cuatro escenarios posibles</h4><ScenarioChart /></div>;
  return null;
}

/* ================================================================
   NAV, HERO, ROWS
   ================================================================ */
function Logo() {
  return <a href="#inicio" className="logo" aria-label="Dollar Studios, inicio"><span className="logo-mark" aria-hidden="true">$</span><span>DOLLAR<b>STUDIOS</b></span></a>;
}

function Nav({ onExplore, calmUser, setCalmUser, fs }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  const links = [['Inicio', '#inicio'], ['El documental', '#documental'], ['Episodios', '#episodios'], ['El nuevo orden', '#nuevo-orden']];
  const [fsOn, fsToggle, fsOk] = fs;
  return (
    <header className={'nav' + (solid ? ' solid' : '')}>
      <div className="nav-in">
        <Logo />
        <nav className="nav-links" aria-label="Principal">
          {links.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
          <button type="button" className="linkbtn" onClick={onExplore}>Explorar</button>
        </nav>
        <div className="nav-tools">
          <button type="button" className="icon-btn" onClick={onExplore} aria-label="Buscar y explorar"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
          <button type="button" className={'pill' + (calmUser ? ' on' : '')} onClick={() => setCalmUser(!calmUser)} aria-pressed={calmUser} title="Reducir animaciones">{calmUser ? 'Movimiento: reducido' : 'Movimiento: completo'}</button>
          {fsOk && <button type="button" className="icon-btn" onClick={fsToggle} aria-label={fsOn ? 'Salir de pantalla completa' : 'Pantalla completa'}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={fsOn ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'} fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>}
          <button type="button" className="icon-btn burger" onClick={() => setOpen(true)} aria-label="Abrir menú"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="2" /></svg></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
            <motion.nav className="drawer-in" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .45, ease: EASE }} aria-label="Menú móvil">
              <button type="button" className="icon-btn close" onClick={() => setOpen(false)} aria-label="Cerrar menú">✕</button>
              {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
              <button type="button" className="linkbtn big" onClick={() => { setOpen(false); onExplore(); }}>Explorar</button>
              <button type="button" className={'pill' + (calmUser ? ' on' : '')} onClick={() => setCalmUser(!calmUser)} aria-pressed={calmUser}>{calmUser ? 'Movimiento: reducido' : 'Movimiento: completo'}</button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SplitTitle({ text, delay = 0, className }) {
  const calm = useCalm();
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((w, wi) => (
        <Fragment key={wi}>{wi > 0 && ' '}<span className="w" aria-hidden="true">
          {[...w].map((ch, ci) => (
            <motion.span key={ci} className="ch" initial={calm ? false : { y: '110%', opacity: 0, filter: 'blur(8px)' }} animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }} transition={{ duration: .9, ease: EASE, delay: delay + (wi * 4 + ci) * 0.028 }}>{ch}</motion.span>
          ))}
        </span></Fragment>
      ))}
    </span>
  );
}

function Hero({ onPlay, resumeIdx }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yArt = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, calm ? 1.04 : 1.16]);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '30%']);
  const fade = useTransform(scrollYProgress, [0, .8], [1, 0]);
  return (
    <section className="hero" id="inicio" ref={ref} data-bg="black" aria-label="Portada del documental">
      <motion.div className="hero-art" style={{ y: yArt, scale }}><KeyArt v="hero" id="hero" hero /></motion.div>
      <div className="hero-shade" aria-hidden="true" />
      <motion.div className="hero-copy" style={{ y: yText, opacity: fade }}>
        <motion.p className="badge" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, ease: EASE }}><span className="badge-mark">$</span> Documental original</motion.p>
        <h1 className="hero-title"><SplitTitle text="La hegemonía" delay={.2} className="t1" /><SplitTitle text="del dólar" delay={.55} className="t2" /></h1>
        <motion.p className="hero-tag" initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.32em' }} transition={{ duration: 1.4, ease: EASE, delay: 1.1 }}>El imperio que podría caer</motion.p>
        <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: .8 }}><span className="match">Datos verificados</span><span>2026</span><span className="box">6 episodios</span><span>Economía global</span><span>Geopolítica</span></motion.div>
        <motion.p className="hero-desc" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: .9, ease: EASE }}>Durante décadas, una moneda dominó el comercio, las reservas y las finanzas del mundo. Hoy, nuevas fuerzas están cuestionando su poder.</motion.p>
        <motion.div className="hero-btns" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: .9, ease: EASE }}>
          <motion.button type="button" className="btn-play" onClick={() => onPlay(resumeIdx)} whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>{resumeIdx > 0 ? `Continuar: episodio ${EPISODES[resumeIdx].n}` : 'Reproducir documental'}</motion.button>
          <motion.a href="#episodios" className="btn-ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}><span aria-hidden="true">＋</span> Explorar episodios</motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Carousel({ label, children, id }) {
  const ref = useRef(null);
  const [edges, setEdges] = useState([true, false]);
  const upd = () => { const el = ref.current; if (!el) return; setEdges([el.scrollLeft < 8, el.scrollLeft + el.clientWidth > el.scrollWidth - 8]); };
  useEffect(() => { upd(); addEventListener('resize', upd); return () => removeEventListener('resize', upd); }, []);
  const go = d => { const el = ref.current; el.scrollBy({ left: d * el.clientWidth * .85, behavior: 'smooth' }); };
  return (
    <div className="carousel">
      {!edges[0] && <button type="button" className="car-arrow l" onClick={() => go(-1)} aria-label={`Anterior en ${label}`}>‹</button>}
      <div className="car-track" ref={ref} onScroll={upd} role="list" aria-label={label} id={id}>{children}</div>
      {!edges[1] && <button type="button" className="car-arrow r" onClick={() => go(1)} aria-label={`Siguiente en ${label}`}>›</button>}
    </div>
  );
}

function EpisodeCard({ ep, i, onOpen, seen }) {
  return (
    <motion.article role="listitem" className="ep-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: .8, ease: EASE, delay: i * .08 }} whileHover="hover">
      <motion.button type="button" className="ep-btn" onClick={() => onOpen(i)} variants={{ hover: { scale: 1.05, zIndex: 5 } }} transition={{ duration: .35, ease: EASE }} aria-label={`Ver episodio ${ep.n}: ${ep.title}`}>
        <div className="ep-art"><KeyArt v={ep.art} id={'c' + i} /><span className="ep-num" aria-hidden="true">{ep.n}</span>
          <motion.span className="ep-play" aria-hidden="true" variants={{ hover: { opacity: 1, scale: 1 } }} initial={{ opacity: 0, scale: .8 }}><svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg></motion.span>
          {seen && <span className="ep-seen"><i /></span>}
        </div>
        <div className="ep-info"><p className="ep-kicker">Episodio {ep.n} · {ep.dur}{seen ? ' · Visto' : ''}</p><h3>{ep.title}</h3><p>{ep.q}</p></div>
      </motion.button>
    </motion.article>
  );
}

/* ================================================================
   EPISODE VIEWER
   ================================================================ */
function EpisodeViewer({ idx, onClose, onGo, fs }) {
  const ep = EPISODES[idx];
  const box = useRef(null);
  const [fsOn, fsToggle, fsOk] = fs;
  useEffect(() => { if (box.current) box.current.scrollTop = 0; }, [idx]);
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight' && idx < 5) onGo(idx + 1); if (e.key === 'ArrowLeft' && idx > 0) onGo(idx - 1); };
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [idx]);
  useEffect(() => { box.current && box.current.focus(); }, []);
  return (
    <motion.div className="viewer" role="dialog" aria-modal="true" aria-label={`Episodio ${ep.n}: ${ep.title}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .4 }}>
      <div className="viewer-bar">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar episodio">✕</button>
        <div className="viewer-prog" aria-label={`Episodio ${idx + 1} de 6`}>
          {EPISODES.map((e, i) => <button key={e.n} type="button" className={'vp' + (i < idx ? ' done' : '') + (i === idx ? ' on' : '')} onClick={() => onGo(i)} aria-label={`Ir al episodio ${e.n}`}><i /></button>)}
        </div>
        <span className="viewer-count">{ep.n} / 06</span>
        {fsOk && <button type="button" className="icon-btn" onClick={fsToggle} aria-label={fsOn ? 'Salir de pantalla completa' : 'Pantalla completa'}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={fsOn ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'} fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>}
      </div>
      <div className="viewer-scroll" ref={box} tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.article key={idx} className="episode" initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: .98, filter: 'blur(6px)' }} transition={{ duration: .7, ease: EASE }}>
            <header className="ep-cover">
              <motion.div className="ep-cover-art" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }}><KeyArt v={ep.art} id={'v' + idx} /></motion.div>
              <div className="ep-cover-copy">
                <p className="badge"><span className="badge-mark">$</span> Episodio {ep.n} · {ep.dur}</p>
                <h2 className="ep-title"><SplitTitle text={ep.title} delay={.2} /></h2>
                <motion.p className="ep-q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>{ep.q}</motion.p>
              </div>
            </header>
            <div className="ep-body">
              <Reveal as="p" className="ep-hook">{ep.hook}</Reveal>
              <div className="ep-text">{ep.body.map((p, i) => <Reveal as="p" key={i} delay={i * .1}>{p}</Reveal>)}</div>
              <Reveal className="analogy"><p className="kick">Dicho de otra forma</p><p>{ep.analogy}</p></Reveal>
              <div className="ep-stats">
                {ep.stats.map((s, i) => (
                  <Reveal className="ep-stat" key={i} delay={i * .12}>
                    <p className="ep-stat-v">{s.approx ? '≈' : ''}<CountUp to={s.v} dec={s.d} plain={s.plain} />{s.u}</p>
                    <p className="ep-stat-l">{s.l}</p>
                    {s.s && <p className="src">{SRC[s.s].t}</p>}
                  </Reveal>
                ))}
              </div>
              <Reveal className="ep-chart"><EpisodeChart kind={ep.chart} /></Reveal>
              {ep.concepts && (
                <div className="concepts">
                  <Reveal as="h3" className="sec-h3">Tres palabras que no son sinónimos</Reveal>
                  <div className="concept-grid">{CONCEPTS.map((c, i) => <Reveal className="concept" key={c.k} delay={i * .1}><h4>{c.k}</h4><p>{c.a}</p><p className="kick">Analogía</p><p className="muted">{c.e}</p><p className="concept-now">{c.now}</p></Reveal>)}</div>
                </div>
              )}
              <Reveal className="questions"><p className="kick">Para pensar</p><ol>{ep.questions.map(q => <li key={q}>{q}</li>)}</ol></Reveal>
              <div className="ep-sources"><p className="kick">Fuentes del episodio</p><ul>{ep.sources.map(k => <li key={k}>{SRC[k].u ? <a href={SRC[k].u} target="_blank" rel="noopener noreferrer">{SRC[k].t}</a> : SRC[k].t}</li>)}</ul></div>
              <div className="ep-next">
                {idx > 0 && <button type="button" className="btn-ghost" onClick={() => onGo(idx - 1)}>← Episodio {EPISODES[idx - 1].n}</button>}
                {idx < 5 ? (
                  <motion.button type="button" className="next-card" onClick={() => onGo(idx + 1)} whileHover={{ scale: 1.02 }}>
                    <div className="next-art"><KeyArt v={EPISODES[idx + 1].art} id={'n' + idx} /></div>
                    <div><p className="kick">Siguiente episodio</p><h4>{EPISODES[idx + 1].n} · {EPISODES[idx + 1].title}</h4><p className="muted">{EPISODES[idx + 1].q}</p></div>
                    <span className="next-play" aria-hidden="true">▶</span>
                  </motion.button>
                ) : (
                  <button type="button" className="btn-play" onClick={() => { onClose(); setTimeout(() => document.getElementById('final')?.scrollIntoView({ behavior: 'smooth' }), 350); }}>Ver el final del documental →</button>
                )}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ================================================================
   HUMOR SCENES
   ================================================================ */
function Scene({ k }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const calm = useCalm();
  const go = inView || calm;
  const T = (d, extra = {}) => ({ duration: calm ? 0 : .9, ease: EASE, delay: calm ? 0 : d, ...extra });
  const dollar = (x, y, s = 200, rot = 0) => <text x={x} y={y} fontSize={s} textAnchor="middle" fill="#F2EEE6" fontFamily="Bodoni Moda, serif" transform={rot ? `rotate(${rot} ${x} ${y - s / 3})` : undefined}>$</text>;
  return (
    <svg ref={ref} viewBox="0 0 400 260" className="scene-svg" role="img" aria-label={SCENES.find(s => s.k === k).t}>
      <rect width="400" height="260" fill="#0E1311" />
      {k === 'notif' && (<g>
        {dollar(110, 220)}
        <motion.g initial={{ y: -90, opacity: 0 }} animate={go ? { y: 0, opacity: 1 } : {}} transition={T(.3)}>
          <rect x="170" y="40" width="210" height="74" rx="14" fill="#1B2420" stroke="#C9A55C" strokeOpacity=".5" />
          <circle cx="196" cy="66" r="12" fill="#D2332B" /><text x="196" y="72" fontSize="16" textAnchor="middle" fill="#F2EEE6" fontFamily="Bodoni Moda, serif">¥</text>
          <text x="216" y="64" fontSize="12" fill="#C9A55C" fontFamily="Manrope, sans-serif" fontWeight="700">NUEVO RETADOR</text>
          <text x="216" y="82" fontSize="12" fill="#F2EEE6" fontFamily="Manrope, sans-serif">Quiero competir por</text>
          <text x="216" y="98" fontSize="12" fill="#F2EEE6" fontFamily="Manrope, sans-serif">el trono. ¿Hablamos?</text>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={go ? { opacity: 1 } : {}} transition={T(1.3)}><text x="300" y="140" fontSize="12" fill="#A39E93" fontFamily="Manrope, sans-serif">Visto ✓✓</text></motion.g>
      </g>)}
      {k === 'speech' && (<g>
        {dollar(110, 230, 210)}
        <motion.g initial={{ scale: 0, opacity: 0 }} animate={go ? { scale: 1, opacity: 1 } : {}} transition={T(.3, { type: 'spring', stiffness: 160, damping: 14 })} style={{ originX: '170px', originY: '120px' }}>
          <path d="M170 30 H380 a12 12 0 0 1 12 12 V120 a12 12 0 0 1 -12 12 H200 L172 160 L180 132 H170 a12 12 0 0 1 -12 -12 V42 a12 12 0 0 1 12 -12 Z" fill="#F2EEE6" />
          <text x="275" y="72" fontSize="18" textAnchor="middle" fill="#0B0D0C" fontFamily="Bodoni Moda, serif" fontStyle="italic">¿Cómo que ya no</text>
          <text x="275" y="98" fontSize="18" textAnchor="middle" fill="#0B0D0C" fontFamily="Bodoni Moda, serif" fontStyle="italic">soy la única opción?</text>
        </motion.g>
        <motion.text x="330" y="230" fontSize="62" textAnchor="middle" fill="#C9A55C" fontFamily="Bodoni Moda, serif" initial={{ opacity: 0, x: 40 }} animate={go ? { opacity: 1, x: 0 } : {}} transition={T(1)}>Au</motion.text>
      </g>)}
      {k === 'crown' && (<g>
        {dollar(200, 240, 200)}
        <motion.g initial={{ rotate: 0, x: 0, y: 0 }} animate={go ? { rotate: [0, -8, 6, 18, 26], x: [0, -4, 6, 30, 44], y: [0, 0, 2, 16, 30] } : {}} transition={{ duration: calm ? 0 : 3.2, ease: 'easeInOut', delay: calm ? 0 : .4, times: [0, .2, .45, .8, 1] }} style={{ originX: '200px', originY: '80px' }}>
          <g transform="translate(140 22) scale(.4)"><path d="M24 168 L38 52 L98 112 L150 20 L202 112 L262 52 L276 168 Z" fill="url(#sGold)" stroke="#7B5E2A" strokeWidth="5" strokeLinejoin="round" /><rect x="16" y="160" width="268" height="34" rx="3" fill="#A98A4D" stroke="#7B5E2A" strokeWidth="5" /></g>
        </motion.g>
        <defs><linearGradient id="sGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0D899" /><stop offset="1" stopColor="#8A6A30" /></linearGradient></defs>
      </g>)}
      {k === 'couch' && (<g>
        <path d="M60 150 Q60 120 90 120 H300 Q330 120 330 150 V200 H60 Z" fill="#173A2D" />
        <rect x="40" y="180" width="310" height="40" rx="10" fill="#1F4A3A" /><rect x="60" y="220" width="10" height="24" fill="#7B5E2A" /><rect x="320" y="220" width="10" height="24" fill="#7B5E2A" />
        <motion.g initial={{ opacity: 0, x: -30 }} animate={go ? { opacity: 1, x: 0 } : {}} transition={T(.2)}>{dollar(200, 210, 150, -90)}</motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={T(1)}>
          <rect x="250" y="20" width="130" height="80" fill="#F2EEE6" transform="rotate(4 315 60)" />
          <text x="262" y="46" fontSize="11" fill="#0B0D0C" fontFamily="Manrope, sans-serif" fontWeight="700" transform="rotate(4 315 60)">EXPEDIENTE: USD</text>
          <text x="262" y="66" fontSize="11" fill="#0B0D0C" fontFamily="Manrope, sans-serif" transform="rotate(4 315 60)">Crisis de identidad</text>
          <text x="262" y="84" fontSize="11" fill="#D2332B" fontFamily="Manrope, sans-serif" transform="rotate(4 315 60)">Pronóstico: reservado</text>
        </motion.g>
      </g>)}
      {k === 'allies' && (<g>
        <path d="M40 220 V120 L70 100 L100 120 V90 H120 V120 L150 100 L180 120 V220 Z" fill="#173A2D" stroke="#C9A55C" strokeOpacity=".5" />
        <text x="110" y="200" fontSize="70" textAnchor="middle" fill="#F2EEE6" fontFamily="Bodoni Moda, serif">$</text>
        <rect x="290" y="110" width="80" height="110" fill="#1B2420" stroke="#C9A55C" /><text x="330" y="100" fontSize="12" textAnchor="middle" fill="#C9A55C" fontFamily="Manrope, sans-serif" fontWeight="700">OTRO REINO</text>
        {[0, 1].map(i => (
          <motion.g key={i} initial={{ x: 0, opacity: 0 }} animate={go ? { x: 120, opacity: 1 } : {}} transition={{ duration: calm ? 0 : 2.2, ease: 'easeInOut', delay: calm ? 0 : .3 + i * .5 }}>
            <circle cx={170 - i * 26} cy={162} r="9" fill="#F2EEE6" /><rect x={163 - i * 26} y="174" width="14" height="30" rx="5" fill="#F2EEE6" />
            <rect x={178 - i * 26} y="186" width="16" height="9" fill="#C9A55C" />
          </motion.g>
        ))}
      </g>)}
    </svg>
  );
}

/* ================================================================
   MAP
   ================================================================ */
function WorldBoard() {
  const [a, setA] = useState('usa');
  const act = ACTORS[a];
  return (
    <div className="board">
      <div className="board-map">
        <svg viewBox={`0 0 ${MAP.W} ${MAP.H}`} className="map" role="img" aria-label="Mapa mundial de puntos; los actores resaltados se pueden seleccionar">
          <path className="land" d={MAP.land} />
          {['eu', 'brics', 'ind', 'rus', 'chn', 'usa'].map(k => <path key={k} className={'act' + (ACTOR_GROUP[a].includes(k) ? ' on' : '')} d={MAP[k]} onClick={() => setA(k)} />)}
        </svg>
        <div className="actor-btns" role="group" aria-label="Elegir país o bloque">
          {Object.entries(ACTORS).map(([k, v]) => <button key={k} type="button" className="actor" aria-pressed={a === k} onClick={() => setA(k)}>{v.n}</button>)}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.article key={a} className="actor-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .45, ease: EASE }} aria-live="polite">
          <p className="kick">{act.r}</p>
          <h3>{act.n}</h3>
          <dl>
            <div><dt>Interés monetario</dt><dd>{act.m}</dd></div>
            <div><dt>Interés comercial</dt><dd>{act.c}</dd></div>
            <div><dt>Interés geopolítico</dt><dd>{act.g}</dd></div>
          </dl>
          <p className="actor-fact"><b>{act.f}</b><span>{act.fs}</span></p>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

/* ================================================================
   FINALE
   ================================================================ */
function Finale() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: .45 });
  const calm = useCalm();
  const go = inView || calm;
  const t = d => ({ duration: calm ? 0 : 1.4, ease: EASE, delay: calm ? 0 : d });
  return (
    <section className="finale" id="final" ref={ref} data-bg="black" aria-label="Final">
      <div className="finale-stage" aria-hidden="true">
        <svg viewBox="0 0 600 420" className="finale-svg">
          <ArtDefs id="fin" />
          <ellipse cx="300" cy="300" rx="260" ry="120" fill="url(#gGlow)" />
          <rect x="210" y="250" width="180" height="26" fill="#2A322E" /><rect x="230" y="276" width="140" height="110" fill="url(#gStone)" /><rect x="200" y="386" width="200" height="22" fill="#2A322E" />
          <motion.g initial={{ y: 0, x: 0, rotate: 0 }} animate={go ? { y: [0, 0, 50, 118], x: [0, 0, 70, 120], rotate: [0, -4, 18, 30] } : {}} transition={{ duration: calm ? 0 : 6, ease: [0.45, 0, 0.2, 1], delay: calm ? 0 : .6, times: [0, .2, .65, 1] }} style={{ originX: '300px', originY: '240px' }}>
            <g transform="translate(225 170) scale(.5)"><Crown glow={false} /></g>
          </motion.g>
        </svg>
      </div>
      <div className="finale-copy">
        <motion.p className="fin-1" initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={t(1.2)}>Los imperios no siempre desaparecen.</motion.p>
        <motion.p className="fin-2" initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={t(3.4)}>A veces, simplemente dejan de ser indispensables.</motion.p>
        <motion.p className="fin-3" initial={{ opacity: 0, scale: .96 }} animate={go ? { opacity: 1, scale: 1 } : {}} transition={t(5.6)}>¿El dólar seguirá siendo el rey?</motion.p>
        <motion.div className="fin-btns" initial={{ opacity: 0 }} animate={go ? { opacity: 1 } : {}} transition={t(6.6)}>
          <a className="btn-ghost" href="#episodios">Volver a los episodios</a><a className="btn-ghost" href="#fuentes">Ver fuentes</a>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================
   EXPLORE
   ================================================================ */
const EXPLORE_ITEMS = [
  ...EPISODES.map((e, i) => ({ t: `Episodio ${e.n}: ${e.title}`, d: e.q, kind: 'Episodio', ep: i, tags: e.body.join(' ') + e.hook })),
  { t: 'El documental y sus conceptos', d: 'Pérdida de hegemonía, desdolarización y colapso monetario.', kind: 'Sección', href: '#documental', tags: 'conceptos glosario hegemonía desdolarización colapso' },
  { t: 'El dólar en problemas', d: 'Escenas de humor con el dólar como protagonista.', kind: 'Sección', href: '#humor', tags: 'humor terapia corona yuan aliados' },
  { t: 'El nuevo tablero mundial', d: 'Mapa interactivo: Estados Unidos, China, Rusia, India, BRICS y la UE.', kind: 'Sección', href: '#nuevo-orden', tags: 'mapa china rusia india brics unión europea estados unidos' },
  { t: 'Escenarios del nuevo orden', d: 'Continuidad, hegemonía debilitada, bloques y multipolaridad.', kind: 'Sección', href: '#escenarios', tags: 'multipolar escenarios futuro bloques' },
  { t: 'El final', d: '¿El dólar seguirá siendo el rey?', kind: 'Sección', href: '#final', tags: 'final corona imperios' },
  { t: 'Fuentes y fechas de los datos', d: 'FMI, BIS, CBO, GAO, World Gold Council, SWIFT, Brookings.', kind: 'Sección', href: '#fuentes', tags: 'fuentes datos fmi bis cbo gao oro swift' },
];
function Explore({ onClose, onOpen }) {
  const [q, setQ] = useState('');
  const inp = useRef(null);
  useEffect(() => { inp.current && inp.current.focus(); const k = e => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const res = EXPLORE_ITEMS.filter(it => !q || norm(it.t + ' ' + it.d + ' ' + it.tags).includes(norm(q)));
  return (
    <motion.div className="explore" role="dialog" aria-modal="true" aria-label="Explorar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="explore-in" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: .45, ease: EASE }}>
        <div className="explore-head"><label htmlFor="exploreq" className="kick">Explorar el documental</label><button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">✕</button></div>
        <input id="exploreq" ref={inp} className="explore-input" type="search" placeholder="Busca: oro, China, deuda, BRICS…" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" />
        <p className="muted small">{res.length} {res.length === 1 ? 'resultado' : 'resultados'}</p>
        <ul className="explore-list">
          {res.map(it => (
            <li key={it.t}><button type="button" onClick={() => { onClose(); if (it.ep !== undefined) onOpen(it.ep); else setTimeout(() => document.querySelector(it.href)?.scrollIntoView({ behavior: 'smooth' }), 250); }}><span className="kick">{it.kind}</span><b>{it.t}</b><span className="muted">{it.d}</span></button></li>
          ))}
          {!res.length && <li className="muted">Nada con «{q}». Prueba con «reservas», «oro» o «yuan».</li>}
        </ul>
      </motion.div>
    </motion.div>
  );
}

/* ================================================================
   APP
   ================================================================ */
function useBackdrop() {
  const [bg, setBg] = useState('black');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setBg(e.target.dataset.bg); }), { rootMargin: '-50% 0px -50% 0px' });
    document.querySelectorAll('[data-bg]').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return bg;
}

function App() {
  const [calmUser, setCalmUserS] = useState(() => store.get('ds-calm', false));
  const setCalmUser = v => { setCalmUserS(v); store.set('ds-calm', v); };
  const [open, setOpen] = useState(null);
  const [explore, setExplore] = useState(false);
  const [seen, setSeen] = useState(() => store.get('ds-seen', []));
  const fs = useFullscreen();
  const bg = useBackdrop();
  useEffect(() => { document.documentElement.classList.toggle('calm', calmUser); }, [calmUser]);
  const openEp = i => { setOpen(i); setSeen(s => { const n = s.includes(i) ? s : [...s, i]; store.set('ds-seen', n); return n; }); };
  const resume = (() => { for (let i = 0; i < 6; i++) if (!seen.includes(i)) return i; return 0; })();
  return (
    <MotionPref.Provider value={calmUser}>
      <MotionConfig reducedMotion={calmUser ? 'always' : 'user'}>
        <motion.div className="backdrop" aria-hidden="true" animate={{ backgroundColor: bg === 'green' ? '#0C2219' : '#070908' }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
        <a className="skip" href="#episodios">Saltar a los episodios</a>
        <Nav onExplore={() => setExplore(true)} calmUser={calmUser} setCalmUser={setCalmUser} fs={fs} />
        <main>
          <Hero onPlay={openEp} resumeIdx={resume} />

          <section className="row" id="episodios" data-bg="black" aria-labelledby="h-eps">
            <div className="row-head"><h2 id="h-eps" className="row-h">Los episodios</h2><p className="muted">{seen.length} de 6 vistos</p></div>
            <Carousel label="Episodios">{EPISODES.map((e, i) => <EpisodeCard key={e.n} ep={e} i={i} onOpen={openEp} seen={seen.includes(i)} />)}</Carousel>
          </section>

          <section className="doc" id="documental" data-bg="green" aria-labelledby="h-doc">
            <div className="wrap">
              <Reveal as="p" className="kick">Sobre el documental</Reveal>
              <Reveal as="h2" id="h-doc" className="sec-h">No es el fin del dólar. <em>Es el fin de que sea la única opción.</em></Reveal>
              <Reveal as="p" className="lede">Seis episodios para entender, sin tecnicismos, cómo una moneda nacional se convirtió en la moneda del mundo, qué la sostiene, dónde están sus grietas y por qué el mundo explora alternativas. Antes de empezar, tres palabras que se suelen confundir:</Reveal>
              <div className="concept-grid">{CONCEPTS.map((c, i) => <Reveal className="concept" key={c.k} delay={i * .1}><h4>{c.k}</h4><p>{c.a}</p><p className="kick">Analogía</p><p className="muted">{c.e}</p><p className="concept-now">{c.now}</p></Reveal>)}</div>
            </div>
          </section>

          <section className="row" id="humor" data-bg="black" aria-labelledby="h-humor">
            <div className="row-head"><h2 id="h-humor" className="row-h">Especial: el dólar en problemas</h2><p className="muted">Escenas breves. Ironía incluida.</p></div>
            <Carousel label="El dólar en problemas">
              {SCENES.map((s, i) => (
                <motion.figure role="listitem" key={s.k} className="scene" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8, ease: EASE, delay: i * .08 }} whileHover={{ scale: 1.03 }}>
                  <Scene k={s.k} />
                  <figcaption><h3>{s.t}</h3><p className="muted">{s.c}</p></figcaption>
                </motion.figure>
              ))}
            </Carousel>
          </section>

          <section className="board-sec" id="nuevo-orden" data-bg="green" aria-labelledby="h-board">
            <div className="wrap">
              <Reveal as="p" className="kick">El nuevo tablero mundial</Reveal>
              <Reveal as="h2" id="h-board" className="sec-h">Seis jugadores. <em>Seis agendas.</em></Reveal>
              <Reveal as="p" className="lede">Toca un país o un bloque en el mapa para ver qué busca en lo monetario, lo comercial y lo geopolítico.</Reveal>
              <Reveal><WorldBoard /></Reveal>
              <div id="escenarios" className="scen-wrap">
                <Reveal as="h2" className="sec-h small">¿Y después del rey? <em>Cuatro futuros posibles.</em></Reveal>
                <Reveal><ScenarioChart /></Reveal>
              </div>
            </div>
          </section>

          <Finale />

          <footer className="foot" id="fuentes" data-bg="black">
            <div className="wrap">
              <p className="kick">Fuentes y fechas de los datos</p>
              <h2 className="sec-h small">Cada número tiene <em>dirección.</em></h2>
              <ul className="src-list">{Object.values(SRC).map(s => <li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>)}</ul>
              <p className="muted small">«Billón» se usa en sentido hispano: un millón de millones (en inglés, <i>trillion</i>). Cifras consultadas en noviembre de 2026. Los escenarios son conceptuales, no pronósticos. Dollar Studios es una marca ficticia creada para este proyecto educativo.</p>
              <div className="foot-bottom"><Logo /><span className="muted small">Documental interactivo · 2026</span></div>
            </div>
          </footer>
        </main>
        <AnimatePresence>{open !== null && <EpisodeViewer key="viewer" idx={open} onClose={() => setOpen(null)} onGo={openEp} fs={fs} />}</AnimatePresence>
        <AnimatePresence>{explore && <Explore key="explore" onClose={() => setExplore(false)} onOpen={openEp} />}</AnimatePresence>
      </MotionConfig>
    </MotionPref.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
