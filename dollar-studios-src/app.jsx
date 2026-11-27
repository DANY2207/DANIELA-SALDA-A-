const { useState, useEffect, useRef, useContext, createContext, useCallback, Fragment } = React;
const { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useInView, animate, useReducedMotion, useMotionValue, useSpring, useVelocity } = Motion;

/* ================================================================
   DATA
   ================================================================ */
const PHOTO_INFO = {
  hero: { cap: 'El Capitolio de Estados Unidos, de noche', place: 'Washington' },
  fed: { cap: 'El edificio Eccles, sede de la Reserva Federal, en 1937', place: 'Reserva Federal' },
  port: { cap: 'Puerto de contenedores de Miami: comercio que se factura en dólares', place: 'Miami' },
  nyse: { cap: 'La Bolsa de Nueva York, en Wall Street', place: 'Wall Street' },
  bw1944: { cap: 'Henry Morgenthau inaugura la conferencia de Bretton Woods, julio de 1944', place: 'Bretton Woods, 1944' },
  bwhotel: { cap: 'El hotel Mount Washington, sede de la conferencia de 1944', place: 'Mount Washington' },
  goldroom: { cap: 'La Gold Room del hotel Mount Washington, ligada a la conferencia', place: 'Gold Room' },
  capitol: { cap: 'El Capitolio al anochecer: ahí se aprueba el presupuesto federal', place: 'Capitolio' },
  vault: { cap: 'Bóveda con lingotes de oro (Archivos Nacionales de EE.UU.)', place: 'La bóveda' },
  goldbars: { cap: 'Lingotes de oro de 400 onzas, el formato que usan los bancos centrales', place: 'Oro' },
  shanghai: { cap: 'Lujiazui, el distrito financiero de Shanghái', place: 'Shanghái' },
  kremlin: { cap: 'El Kremlin de Moscú al anochecer', place: 'Moscú' },
  rbi: { cap: 'El Banco de la Reserva de la India, en Bombay', place: 'Bombay' },
  ecb: { cap: 'Sede del Banco Central Europeo y el perfil de Fráncfort', place: 'Fráncfort' },
  brics: { cap: 'Cumbre de los BRICS en Kazán, octubre de 2024', place: 'Kazán, 2024' },
};
const HAS = k => !!(typeof PHOTO_SRC !== 'undefined' && PHOTO_SRC[k]);
const PH = k => PHOTO_SRC[k];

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
    n: '01', photo: 'port', gallery: ['port', 'nyse'], art: 'globe', title: 'El rey del mundo', q: '¿Cómo llegó el dólar a dominar la economía mundial?', dur: '6 min',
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
    n: '02', photo: 'bw1944', gallery: ['bw1944', 'goldroom'], art: 'throne', title: 'La conquista del trono', q: 'Bretton Woods, el petróleo y la construcción del sistema.', dur: '7 min',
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
    n: '03', photo: 'capitol', gallery: ['capitol', 'fed'], art: 'cracks', title: 'Las primeras grietas', q: 'Deuda, déficits y tensiones internacionales.', dur: '8 min',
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
    n: '04', photo: 'brics', gallery: ['brics', 'shanghai'], art: 'rivals', title: 'Los nuevos retadores', q: 'China, BRICS y las alternativas al dólar.', dur: '7 min',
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
    n: '05', photo: 'vault', gallery: ['vault', 'goldbars'], art: 'quake', title: 'El trono tiembla', q: '¿Qué sucede cuando una moneda pierde su hegemonía?', dur: '6 min',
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
    n: '06', photo: 'shanghai', gallery: ['ecb', 'kremlin'], art: 'network', title: 'El nuevo orden', q: '¿Estamos avanzando hacia un mundo multipolar?', dur: '8 min',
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
  usa: { photo: 'hero', n: 'Estados Unidos', r: 'El emisor', m: 'Que el mundo siga ahorrando y endeudándose en dólares: así se financia con más facilidad.', c: 'Que el comercio global se siga facturando en su moneda.', g: 'Las sanciones financieras funcionan porque casi todo el sistema pasa por el dólar.', f: '56.70% de las reservas mundiales', fs: 'FMI, COFER, 2T 2026' },
  chn: { photo: 'shanghai', n: 'China', r: 'El aspirante', m: 'Internacionalizar el yuan sin abrir del todo la entrada y salida de capitales.', c: 'Facturar en yuanes parte de su comercio. Opera su sistema de pagos CIPS desde 2015.', g: 'Reducir su exposición a sanciones financieras de Estados Unidos.', f: '2.11% de las reservas · 3.13% de los pagos en SWIFT', fs: 'FMI, 2T 2026 · SWIFT, ene 2026' },
  rus: { photo: 'kremlin', n: 'Rusia', r: 'El excluido', m: 'Tras el congelamiento de parte de sus reservas en 2022, reducir el peso del dólar y del euro en sus ahorros.', c: 'Comerciar con sus socios en rublos, yuanes u otras monedas.', g: 'Impulsar alternativas al sistema financiero occidental dentro de los BRICS.', f: '2022: el G7 y la UE congelan parte de sus reservas', fs: 'Hecho documentado' },
  ind: { photo: 'rbi', n: 'India', r: 'El equilibrista', m: 'Desde 2022, su banco central permite liquidar comercio internacional en rupias.', c: 'Ganar margen en sus compras de energía y en su comercio con el Sur Global.', g: 'Participa en los BRICS sin romper su relación estratégica con Estados Unidos.', f: '2022: pagos internacionales en rupias habilitados', fs: 'Banco de la Reserva de la India' },
  brics: { photo: 'brics', n: 'BRICS', r: 'El club', m: 'Discutir pagos entre miembros en monedas locales. No tienen una moneda común.', c: 'Aumentar el comercio entre sus economías sin pasar necesariamente por el dólar.', g: 'Ampliarse: Egipto, Etiopía, Irán y Emiratos Árabes Unidos (2024); Indonesia (2025).', f: 'No existe una moneda BRICS', fs: 'Existen proyectos de pago, no una divisa común' },
  eu: { photo: 'ecb', n: 'Unión Europea', r: 'El segundo de a bordo', m: 'El euro es la segunda moneda de reserva y el BCE promueve su papel internacional.', c: 'Un gran bloque comercial que factura buena parte de sus intercambios en euros.', g: 'Es aliado de Estados Unidos: compite con el dólar sin buscar destronarlo.', f: '20.60% de las reservas · 28.9% del mercado de divisas', fs: 'FMI, 2T 2026 · BIS, 2025' },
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

const Reveal = ({ children, delay = 0, y = 70, className, as = 'div', ...rest }) => {
  const M = motion[as];
  if (as === 'h2') return <M className={className} style={{ transformPerspective: 900, transformOrigin: '50% 100%' }} initial={{ opacity: 0, y: 110, rotateX: -70, filter: 'blur(14px)' }} whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay }} {...rest}>{children}</M>;
  return <M className={className} initial={{ opacity: 0, y, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }} {...rest}>{children}</M>;
};

/* ================================================================
   KEY ART — cinematic posters: metallic gold, line art, light and shadow
   ================================================================ */
const SERIF = 'Bodoni Moda, Didot, serif';
const ArtDefs = ({ id }) => (
  <defs>
    <linearGradient id={`metal-${id}`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#4A3718" /><stop offset=".26" stopColor="#A9843F" /><stop offset=".43" stopColor="#F7E5AE" /><stop offset=".52" stopColor="#D8B46A" /><stop offset=".74" stopColor="#86652B" /><stop offset="1" stopColor="#2F2310" />
    </linearGradient>
    <linearGradient id={`stroke-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8C6A2E" /><stop offset=".5" stopColor="#F0DAA0" /><stop offset="1" stopColor="#8C6A2E" /></linearGradient>
    <radialGradient id={`bg-${id}`} cx=".7" cy=".42" r=".9"><stop offset="0" stopColor="#173D2F" /><stop offset=".36" stopColor="#0A1D16" /><stop offset="1" stopColor="#040605" /></radialGradient>
    <radialGradient id={`light-${id}`}><stop offset="0" stopColor="#E8CD8A" stopOpacity=".26" /><stop offset=".6" stopColor="#E8CD8A" stopOpacity=".05" /><stop offset="1" stopColor="#E8CD8A" stopOpacity="0" /></radialGradient>
    <linearGradient id={`beam-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4EBD2" stopOpacity=".10" /><stop offset=".6" stopColor="#F4EBD2" stopOpacity="0" /></linearGradient>
    <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stopColor="#040605" stopOpacity="0" /><stop offset="1" stopColor="#040605" stopOpacity=".7" /></linearGradient>
    <linearGradient id={`stone-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0E1311" /><stop offset=".45" stopColor="#2B3430" /><stop offset=".6" stopColor="#3A4540" /><stop offset="1" stopColor="#0C100E" /></linearGradient>
    <filter id={`glow-${id}`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  </defs>
);
const Atmos = ({ id, cx = 1150, cy = 420, r = 620, clear }) => (<>
  <rect width="1600" height="900" fill={`url(#bg-${id})`} opacity={clear ? .32 : 1} />
  <circle cx={cx} cy={cy} r={r} fill={`url(#light-${id})`} />
  <path d={`M${cx - 520} -40 L${cx - 120} -40 L${cx + 380} 940 L${cx - 240} 940 Z`} fill={`url(#beam-${id})`} />
</>);
const Glyph = ({ id, x, y, s, g = '$', o = 1 }) => <text x={x} y={y} fontSize={s} textAnchor="middle" fontFamily={SERIF} fontWeight="500" fill={`url(#metal-${id})`} opacity={o}>{g}</text>;
const CrownLine = ({ id, x = 0, y = 0, s = 1, w = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={`url(#stroke-${id})`} strokeWidth={w / s} strokeLinejoin="round">
    <path d="M24 168 L38 52 L98 112 L150 20 L202 112 L262 52 L276 168 Z" fill="#0A0E0C" fillOpacity=".55" />
    <path d="M18 168 H282 V194 H18 Z" fill="#0A0E0C" fillOpacity=".55" />
    <circle cx="38" cy="44" r="8" /><circle cx="150" cy="12" r="9" /><circle cx="262" cy="44" r="8" />
    <path d="M60 181 H240" strokeOpacity=".5" />
  </g>
);
const ThroneLine = ({ id, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={`url(#stroke-${id})`} strokeWidth={2.4 / s}>
    <path d="M60 520 V140 Q200 0 340 140 V520" fill="#070A09" fillOpacity=".7" />
    <path d="M100 500 V170 Q200 70 300 170 V500" strokeOpacity=".45" />
    <path d="M10 400 H390 V450 H10 Z" fill="#070A09" fillOpacity=".8" />
    <path d="M30 450 V600 M370 450 V600 M0 330 V450 M400 330 V450" />
  </g>
);

function KeyArt({ v, id, clear }) {
  return (
    <svg className="keyart" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label={ART_LABEL[v]}>
      <ArtDefs id={id} />
      {v === 'hero' && (<g>
        <Atmos clear={clear} id={id} cx={1150} cy={430} r={700} />
        <path d="M0 780 L1600 780" stroke="#F2EEE6" strokeOpacity=".06" />
        <path d="M520 560 L640 600 L720 590 L800 650 L880 640 L960 720 L1060 700 L1160 790 L1600 860" fill="none" stroke="#D2332B" strokeOpacity=".55" strokeWidth="2" className="redline" pathLength="1" />
        <Glyph id={id} x={1150} y={835} s={980} />
        <path d="M1196 70 L1176 210 L1214 330 L1160 470 L1206 600 L1170 760 L1188 860" fill="none" stroke="#E0453C" strokeWidth="2.5" filter={`url(#glow-${id})`} className="redline crack" pathLength="1" />
        <CrownLine id={id} x={1018} y={10} s={.9} w={2.4} />
      </g>)}
      {v === 'globe' && (<g>
        <Atmos clear={clear} id={id} cx={1100} cy={460} r={560} />
        <g fill="none" stroke={`url(#stroke-${id})`} strokeOpacity=".35" strokeWidth="1.5">
          <circle cx="1100" cy="480" r="310" />
          {[70, 150, 230].map(r => <ellipse key={r} cx="1100" cy="480" rx={r} ry="310" />)}
          {[-210, -110, 0, 110, 210].map(d => <ellipse key={d} cx="1100" cy={480 + d} rx={Math.sqrt(310 * 310 - d * d)} ry="22" />)}
        </g>
        <Glyph id={id} x={1100} y={640} s={430} />
        <CrownLine id={id} x={1010} y={70} s={.6} />
      </g>)}
      {v === 'throne' && (<g>
        <Atmos clear={clear} id={id} cx={1100} cy={420} r={560} />
        <ThroneLine id={id} x={900} y={160} />
        <Glyph id={id} x={1100} y={540} s={300} />
        {[0, 1, 2].map(i => <path key={i} d={`M${880 + i * 150} 860 L${1010 + i * 150} 860 L${990 + i * 150} 800 L${900 + i * 150} 800 Z`} fill="none" stroke={`url(#stroke-${id})`} strokeWidth="2" />)}
      </g>)}
      {v === 'cracks' && (<g>
        <Atmos clear={clear} id={id} cx={1120} cy={380} r={560} />
        {[880, 1060, 1240].map((x, i) => <g key={x}><rect x={x} y="120" width="120" height="700" fill={`url(#stone-${id})`} /><rect x={x - 14} y="92" width="148" height="28" fill="#1A201D" /></g>)}
        <path d="M940 120 L922 260 L962 380 L918 520 L956 650 L930 820" fill="none" stroke="#E0453C" strokeWidth="2.5" filter={`url(#glow-${id})`} />
        <path d="M1130 260 L1100 380 L1134 460 M1100 380 L1076 430" fill="none" stroke="#E0453C" strokeWidth="2" filter={`url(#glow-${id})`} />
        <text x="1120" y="560" fontSize="200" textAnchor="middle" fontFamily={SERIF} fill="none" stroke={`url(#stroke-${id})`} strokeWidth="1.5" opacity=".7">$</text>
      </g>)}
      {v === 'rivals' && (<g>
        <Atmos clear={clear} id={id} cx={1180} cy={420} r={520} />
        <ellipse cx="1180" cy="790" rx="420" ry="34" fill="#000" fillOpacity=".6" />
        {[['€', 780], ['¥', 960], ['Au', 1460]].map(([g, x]) => <text key={g} x={x} y="760" fontSize="200" textAnchor="middle" fontFamily={SERIF} fill="#F2EEE6" fillOpacity=".13">{g}</text>)}
        <Glyph id={id} x={1200} y={740} s={480} />
      </g>)}
      {v === 'quake' && (<g>
        <Atmos clear={clear} id={id} cx={1120} cy={420} r={560} />
        <g transform="rotate(-5 1120 560)"><ThroneLine id={id} x={920} y={170} /><Glyph id={id} x={1120} y={550} s={280} /></g>
        <g transform="rotate(20 1330 240)"><CrownLine id={id} x={1250} y={150} s={.5} /></g>
        <path d="M480 820 L760 820 L780 770 L800 870 L820 730 L840 900 L860 790 L880 820 L1600 820" fill="none" stroke="#E0453C" strokeWidth="2" filter={`url(#glow-${id})`} />
      </g>)}
      {v === 'network' && (<g>
        <Atmos clear={clear} id={id} cx={1160} cy={440} r={560} />
        {[[1000, 300, 1220, 440], [1220, 440, 1440, 280], [1220, 440, 1160, 660], [1000, 300, 1160, 660], [1440, 280, 1500, 600], [1160, 660, 1500, 600], [820, 520, 1000, 300], [820, 520, 1160, 660]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="#E8CD8A" strokeOpacity=".3" strokeWidth="1.2" />)}
        {[['€', 1000, 300, 48], ['¥', 1440, 280, 44], ['Au', 1160, 660, 42], ['£', 1500, 600, 34], ['₹', 820, 520, 32]].map(([g, x, y, r]) => <g key={g}><circle cx={x} cy={y} r={r} fill="#07100C" stroke={`url(#stroke-${id})`} strokeWidth="1.5" /><text x={x} y={y + r * .34} fontSize={r * .95} textAnchor="middle" fontFamily={SERIF} fill="#F2EEE6" fillOpacity=".85">{g}</text></g>)}
        <circle cx="1220" cy="440" r="86" fill="#07100C" stroke={`url(#stroke-${id})`} strokeWidth="2" />
        <Glyph id={id} x={1220} y={488} s={130} />
      </g>)}
      <rect width="1600" height="900" fill={`url(#fade-${id})`} />
    </svg>
  );
}
function Poster({ v, id, photo }) {
  const p = photo && HAS(photo);
  return (
    <div className="poster">
      {p && <img className="ph" src={PH(photo)} alt="" loading="lazy" decoding="async" />}
      <KeyArt v={v} id={id} clear={p} />
    </div>
  );
}
const ART_LABEL = { hero: 'Un enorme signo de dólar de oro con una grieta roja, una corona de línea dorada y una tendencia roja descendente', globe: 'Un globo de líneas doradas y el signo de dólar en oro', throne: 'Un trono de líneas doradas con el dólar sentado sobre lingotes', cracks: 'Columnas de piedra atravesadas por grietas rojas', rivals: 'Un dólar dorado iluminado, observado en la penumbra por el euro, el yuan y el oro', quake: 'Un trono inclinado, una corona que resbala y una línea sísmica roja', network: 'Una constelación de monedas conectadas alrededor del dólar' };

function GoldDust() {
  const ref = useRef(null);
  const calm = useCalm();
  useEffect(() => {
    if (calm) return;
    const c = ref.current, ctx = c.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0, visible = true, looping = false;
    const size = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const N = w < 700 ? 55 : 120, P = [];
    for (let i = 0; i < N; i++) P.push({ x: w * (0.3 + 0.7 * Math.pow(Math.random(), .8)), y: Math.random() * h, r: Math.random() * 1.5 + .35, vy: -(Math.random() * .16 + .03), vx: (Math.random() - .5) * .06, a: Math.random() * .55 + .15, t: Math.random() * 6.28 });
    const tick = () => {
      if (!visible) { looping = false; return; }
      ctx.clearRect(0, 0, w, h); ctx.globalCompositeOperation = 'lighter';
      for (const p of P) {
        p.x += p.vx; p.y += p.vy; p.t += .01;
        if (p.y < -12) { p.y = h + 12; p.x = w * (0.3 + 0.7 * Math.random()); }
        const a = p.a * (.55 + .45 * Math.sin(p.t)), R = p.r * 4;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
        g.addColorStop(0, `rgba(244,220,160,${a})`); g.addColorStop(1, 'rgba(244,220,160,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!looping) { looping = true; raf = requestAnimationFrame(tick); } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(c); addEventListener('resize', size); start();
    return () => { visible = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size); };
  }, [calm]);
  return <canvas ref={ref} className="dust" aria-hidden="true" />;
}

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

const CINE = [0.22, 1, 0.36, 1];

/* Letters fly out of the depth of the screen */
function FlyTitle({ text, delay = 0, className, stagger = 0.045 }) {
  const calm = useCalm();
  const words = text.split(' ');
  let n = 0;
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((w, wi) => (
        <Fragment key={wi}>{wi > 0 && ' '}<span className="fw" aria-hidden="true">
          {[...w].map((ch, ci) => { const k = n++; return (
            <motion.span key={ci} className="fc" initial={calm ? false : { opacity: 0, y: '70%', z: -500, rotateX: -85, filter: 'blur(16px)' }} animate={{ opacity: 1, y: '0%', z: 0, rotateX: 0, filter: 'blur(0px)' }} transition={{ duration: 1.3, ease: CINE, delay: delay + k * stagger }}>{ch}</motion.span>
          ); })}
        </span></Fragment>
      ))}
    </span>
  );
}

/* ---------- Cold open, like a film's opening ---------- */
function Intro({ onDone }) {
  const calm = useCalm();
  useEffect(() => {
    if (calm) { onDone(); return; }
    const t = setTimeout(onDone, 6400);
    const k = e => { if (['Escape', 'Enter', ' '].includes(e.key)) onDone(); };
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { clearTimeout(t); removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, []);
  return (
    <motion.div className="intro" exit={{ opacity: 0, scale: 1.15, filter: 'blur(12px)' }} transition={{ duration: 1.1, ease: CINE }} role="dialog" aria-label="Introducción">
      <GoldDust />
      <motion.p className="intro-pre" initial={{ opacity: 0, letterSpacing: '1.4em' }} animate={{ opacity: [0, 1, 1, 0], letterSpacing: ['1.4em', '.55em', '.5em', '.45em'] }} transition={{ duration: 2.8, times: [0, .35, .8, 1], ease: 'easeOut' }}>Dollar Studios presenta</motion.p>
      <motion.div className="intro-glyph" initial={{ scale: 6, opacity: 0, filter: 'blur(40px)' }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 2.3, ease: CINE, delay: 2.3 }}>
        <svg viewBox="0 0 600 720" aria-hidden="true">
          <ArtDefs id="intro" />
          <circle cx="300" cy="380" r="330" fill="url(#light-intro)" />
          <text x="300" y="630" fontSize="720" textAnchor="middle" fontFamily={SERIF} fontWeight="500" fill="url(#metal-intro)">$</text>
          <motion.path d="M330 40 L304 190 L350 320 L290 460 L340 590 L310 700" fill="none" stroke="#FF5A4E" strokeWidth="5" filter="url(#glow-intro)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .45, ease: 'easeIn', delay: 4.4 }} />
        </svg>
      </motion.div>
      <motion.div className="intro-flash" initial={{ opacity: 0 }} animate={{ opacity: [0, .7, 0] }} transition={{ delay: 4.6, duration: .9, times: [0, .12, 1] }} />
      <motion.p className="intro-title" initial={{ opacity: 0, y: 30, letterSpacing: '.9em' }} animate={{ opacity: 1, y: 0, letterSpacing: '.35em' }} transition={{ delay: 4.9, duration: 1.3, ease: CINE }}>La hegemonía del dólar</motion.p>
      <button type="button" className="intro-skip" onClick={onDone}>Saltar intro ›</button>
    </motion.div>
  );
}

/* ---------- Hero: layered depth that follows the pointer ---------- */
function Hero({ onPlay, resumeIdx }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '12%']);
  const yGlyph = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '28%']);
  const yCrown = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '55%']);
  const sGlyph = useTransform(scrollYProgress, [0, 1], [1, calm ? 1 : 1.25]);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', calm ? '0%' : '-25%']);
  const fade = useTransform(scrollYProgress, [0, .7], [1, 0]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 35, damping: 18 }), sy = useSpring(my, { stiffness: 35, damping: 18 });
  const bgX = useTransform(sx, v => v * -18), bgY = useTransform(sy, v => v * -12);
  const gX = useTransform(sx, v => v * -45), gY = useTransform(sy, v => v * -30);
  const cX = useTransform(sx, v => v * -90), cY = useTransform(sy, v => v * -60);
  const px = useMotionValue(-999), py = useMotionValue(-999);
  const spotX = useSpring(px, { stiffness: 90, damping: 20 }), spotY = useSpring(py, { stiffness: 90, damping: 20 });
  const move = e => { if (calm) return; mx.set(e.clientX / innerWidth - .5); my.set(e.clientY / innerHeight - .5); const r = e.currentTarget.getBoundingClientRect(); px.set(e.clientX - r.left); py.set(e.clientY - r.top); };
  const drop = calm ? false : undefined;
  return (
    <section className="hero" id="inicio" ref={ref} data-bg="black" aria-label="Portada del documental" onPointerMove={move}>
      <div className="hero-art" aria-hidden="true">
        <motion.div className="layer" style={{ y: yBg }}><motion.div className="layer" style={{ x: bgX, y: bgY }}>
          {HAS('hero') && <motion.img className="ph hero-ph" src={PH('hero')} alt="" initial={drop ?? { scale: 1.3, opacity: 0 }} animate={{ scale: 1.05, opacity: 1 }} transition={{ opacity: { duration: 2.4 }, scale: { duration: 16, ease: [0.2, 0, 0.2, 1] } }} />}
          <svg className="keyart" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
            <ArtDefs id="hb" /><Atmos id="hb" cx={1150} cy={430} r={720} clear={HAS('hero')} />
            <path d="M0 780 L1600 780" stroke="#F2EEE6" strokeOpacity=".06" />
            <motion.path d="M480 540 L600 590 L690 575 L780 650 L870 630 L960 720 L1060 700 L1170 800 L1600 870" fill="none" stroke="#D2332B" strokeOpacity=".7" strokeWidth="2.5" filter="url(#glow-hb)" initial={drop ?? { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease: 'easeInOut', delay: 1.8 }} />
          </svg>
        </motion.div></motion.div>
        <motion.div className="layer" style={{ y: yGlyph, scale: sGlyph }}><motion.div className="layer" style={{ x: gX, y: gY }}>
          <motion.svg className="keyart" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" initial={drop ?? { scale: 2.4, opacity: 0, filter: 'blur(30px)' }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 2, ease: CINE, delay: .15 }}>
            <ArtDefs id="hg" />
            <text x="1150" y="835" fontSize="980" textAnchor="middle" fontFamily={SERIF} fontWeight="500" fill="url(#metal-hg)">$</text>
            <motion.path d="M1196 70 L1176 210 L1214 330 L1160 470 L1206 600 L1170 760 L1188 860" fill="none" stroke="#FF5A4E" strokeWidth="3" filter="url(#glow-hg)" initial={drop ?? { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .5, ease: 'easeIn', delay: 2.1 }} />
          </motion.svg>
        </motion.div></motion.div>
        <motion.div className="hero-flash" initial={{ opacity: 0 }} animate={calm ? { opacity: 0 } : { opacity: [0, .45, 0] }} transition={{ delay: 2.4, duration: .8, times: [0, .12, 1] }} />
        <motion.div className="layer" style={{ y: yCrown }}><motion.div className="layer" style={{ x: cX, y: cY }}>
          <motion.div className="crown-wrap" initial={drop ?? { y: -520, rotate: -28, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 60, damping: 11, delay: 1.0 }}>
            <motion.div animate={calm ? {} : { y: [0, -10, 0], rotate: [0, 2.5, -1.5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 3 }}>
              <svg viewBox="0 0 300 210" className="crown-svg">
                <ArtDefs id="hc" />
                <clipPath id="crownClip"><path d="M24 168 L38 52 L98 112 L150 20 L202 112 L262 52 L276 168 Z M18 168 H282 V194 H18 Z" /></clipPath>
                <path d="M24 168 L38 52 L98 112 L150 20 L202 112 L262 52 L276 168 Z" fill="url(#metal-hc)" stroke="#5A4320" strokeWidth="2" strokeLinejoin="round" />
                <path d="M18 168 H282 V194 H18 Z" fill="url(#metal-hc)" stroke="#5A4320" strokeWidth="2" />
                <circle cx="150" cy="181" r="7" fill="#C42F2A" /><circle cx="38" cy="44" r="8" fill="url(#metal-hc)" /><circle cx="150" cy="12" r="9" fill="url(#metal-hc)" /><circle cx="262" cy="44" r="8" fill="url(#metal-hc)" />
                <g clipPath="url(#crownClip)">
                  <motion.rect y="-40" width="60" height="300" fill="#FFF6DA" opacity=".55" transform="skewX(-20)" initial={{ x: -200 }} animate={calm ? { x: -200 } : { x: [-200, 420] }} transition={{ duration: 1.3, ease: 'easeInOut', delay: 3.2, repeat: Infinity, repeatDelay: 5 }} />
                </g>
              </svg>
            </motion.div>
          </motion.div>
        </motion.div></motion.div>
        <GoldDust />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      {!calm && <motion.div className="spot" aria-hidden="true" style={{ left: spotX, top: spotY }} />}
      <motion.div className="hero-copy" style={{ y: yText, opacity: fade }}>
        <motion.p className="badge" initial={drop ?? { opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: CINE, delay: .6 }}><span className="badge-mark">$</span> Documental original</motion.p>
        <h1 className="hero-title"><FlyTitle className="t1" text="La hegemonía" delay={.9} /><FlyTitle className="t2 shine" text="del dólar" delay={1.4} stagger={.06} /></h1>
        <motion.p className="hero-tag" initial={drop ?? { opacity: 0, letterSpacing: '1em' }} animate={{ opacity: 1, letterSpacing: '0.32em' }} transition={{ duration: 1.6, ease: CINE, delay: 2.3 }}>El imperio que podría caer</motion.p>
        <motion.div className="hero-meta" initial={drop ?? { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, duration: 1, ease: CINE }}><span className="match">Datos verificados</span><span>2026</span><span className="box">6 episodios</span><span>Economía global</span><span>Geopolítica</span></motion.div>
        <motion.p className="hero-desc" initial={drop ?? { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.9, duration: 1, ease: CINE }}>Durante décadas, una moneda dominó el comercio, las reservas y las finanzas del mundo. Hoy, nuevas fuerzas están cuestionando su poder.</motion.p>
        <motion.div className="hero-btns" initial={drop ?? { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1, duration: 1, ease: CINE }}>
          <Magnetic><motion.button type="button" className="btn-play" onClick={() => onPlay(resumeIdx)} whileHover={{ scale: 1.06 }} whileTap={{ scale: .95 }}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>{resumeIdx > 0 ? `Continuar: episodio ${EPISODES[resumeIdx].n}` : 'Reproducir documental'}</motion.button></Magnetic>
          <Magnetic><motion.a href="#episodios" className="btn-ghost" whileHover={{ scale: 1.06 }} whileTap={{ scale: .95 }}><span aria-hidden="true">＋</span> Explorar episodios</motion.a></Magnetic>
        </motion.div>
      </motion.div>
      <motion.div className="scroll-cue" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }}><span>Desliza</span><i /></motion.div>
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
      <button type="button" className={'car-arrow l' + (edges[0] ? ' off' : '')} onClick={() => go(-1)} aria-label={`Anterior en ${label}`} tabIndex={edges[0] ? -1 : 0}>‹</button>
      <div className="car-track" ref={ref} onScroll={upd} role="list" aria-label={label} id={id}>{children}</div>
      <button type="button" className={'car-arrow r' + (edges[1] ? ' off' : '')} onClick={() => go(1)} aria-label={`Siguiente en ${label}`} tabIndex={edges[1] ? -1 : 0}>›</button>
    </div>
  );
}

function Magnetic({ children }) {
  const calm = useCalm();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 });
  const move = e => { if (calm) return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .35); y.set((e.clientY - r.top - r.height / 2) * .45); };
  return <motion.span className="magnet" style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>;
}

/* Cards fly in from the side in 3D and tilt with the pointer */
function TiltBox({ children, className, i = 0, ...rest }) {
  const calm = useCalm();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 16 }), sry = useSpring(ry, { stiffness: 160, damping: 16 });
  const gx = useMotionValue(50);
  const glare = useTransform(gx, v => `linear-gradient(105deg, transparent ${v - 25}%, rgba(255,240,200,.22) ${v}%, transparent ${v + 25}%)`);
  const move = e => { if (calm) return; const r = e.currentTarget.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; ry.set((px - .5) * 16); rx.set(-(py - .5) * 12); gx.set(px * 100); };
  const leave = () => { rx.set(0); ry.set(0); gx.set(50); };
  return (
    <motion.div className={'tilt ' + (className || '')} role="listitem" style={{ perspective: 1100 }} initial={calm ? false : { opacity: 0, x: 220, rotateY: -40, scale: .85 }} whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: 1.2, ease: CINE, delay: i * .12 }} {...rest}>
      <motion.div className="tilt-in" style={{ rotateX: srx, rotateY: sry }} whileHover={calm ? {} : { scale: 1.06, z: 30 }} transition={{ duration: .4, ease: CINE }} onPointerMove={move} onPointerLeave={leave}>
        {children}
        <motion.span className="glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}

function EpisodeCard({ ep, i, onOpen, seen }) {
  return (
    <TiltBox className="ep-card" i={i}>
      <button type="button" className="ep-btn" onClick={() => onOpen(i)} aria-label={`Ver episodio ${ep.n}: ${ep.title}`}>
        <div className="ep-art"><Poster v={ep.art} id={'c' + i} photo={ep.photo} /><span className="ep-num" aria-hidden="true">{ep.n}</span>
          <span className="ep-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg></span>
          {seen && <span className="ep-seen"><i /></span>}
        </div>
        <div className="ep-info"><p className="ep-kicker">Episodio {ep.n} · {ep.dur}{seen ? ' · Visto' : ''}</p><h3>{ep.title}</h3><p>{ep.q}</p></div>
      </button>
    </TiltBox>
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
          <motion.article key={idx} className="episode" initial={{ opacity: 0, x: 160, filter: 'blur(14px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: -160, filter: 'blur(14px)' }} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }}>
            <header className="ep-cover">
              <motion.div className="ep-cover-art" initial={{ scale: 1.45, filter: 'blur(8px)' }} animate={{ scale: 1, filter: 'blur(0px)' }} transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}><Poster v={ep.art} id={'v' + idx} photo={ep.photo} /></motion.div>
              <motion.div className="lb lb-top" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: .15 }} />
              <motion.div className="lb lb-bot" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: .15 }} />
              <div className="ep-cover-copy">
                <p className="badge"><span className="badge-mark">$</span> Episodio {ep.n} · {ep.dur}</p>
                <h2 className="ep-title"><FlyTitle text={ep.title} delay={.7} /></h2>
                <motion.p className="ep-q" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: .9 }}>{ep.q}</motion.p>
              </div>
            </header>
            <div className="ep-body">
              <Reveal as="p" className="ep-hook">{ep.hook}</Reveal>
              <div className="ep-text">{ep.body.map((p, i) => <Reveal as="p" key={i} delay={i * .1}>{p}</Reveal>)}</div>
              {ep.gallery.some(HAS) && <div className="gallery">{ep.gallery.filter(HAS).map((k, gi) => <GalleryShot key={k} k={k} i={gi} />)}</div>}
              <Reveal className="analogy"><p className="kick">Dicho de otra forma</p><p>{ep.analogy}</p></Reveal>
              <div className="ep-stats">
                {ep.stats.map((s, i) => (
                  <Reveal className="ep-stat" key={i} delay={i * .12}>
                    <motion.p className="ep-stat-v" initial={{ scale: .6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 120, damping: 12, delay: .2 + i * .12 }}>{s.approx ? '≈' : ''}<CountUp to={s.v} dec={s.d} plain={s.plain} />{s.u}</motion.p>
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
                    <div className="next-art"><Poster v={EPISODES[idx + 1].art} id={'n' + idx} photo={EPISODES[idx + 1].photo} /></div>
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
  const id = 's-' + k;
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: '-12% 0px' });
  const calm = useCalm();
  const go = seen || calm;
  const fly = (from, d = .3, spring = true) => ({ initial: calm ? false : from, animate: go ? { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 } : {}, transition: calm ? { duration: 0 } : spring ? { type: 'spring', stiffness: 90, damping: 12, delay: d } : { duration: 1.4, ease: CINE, delay: d } });
  const D = (x, y, s = 190, rot) => <text x={x} y={y} fontSize={s} textAnchor="middle" fontFamily={SERIF} fontWeight="500" fill={`url(#metal-${id})`} transform={rot ? `rotate(${rot} ${x} ${y - s * .34})` : undefined}>$</text>;
  const ink = '#F2EEE6', gold = `url(#stroke-${id})`;
  return (
    <svg ref={ref} viewBox="0 0 400 260" className={'scene-svg sc-' + k} role="img" aria-label={SCENES.find(s => s.k === k).t}>
      <ArtDefs id={id} />
      <rect width="400" height="260" fill={`url(#bg-${id})`} />
      <circle cx="140" cy="140" r="170" fill={`url(#light-${id})`} />
      {k === 'notif' && (<g>
        <motion.g {...fly({ x: -160, opacity: 0, rotate: -25 }, .1)}>{D(110, 222)}</motion.g>
        <motion.g {...fly({ y: -200, opacity: 0, rotate: 8 }, .6)}>
          <rect x="172" y="44" width="206" height="72" rx="12" fill="#0E1613" stroke={gold} strokeOpacity=".7" />
          <circle cx="198" cy="70" r="12" fill="#D2332B" /><text x="198" y="76" fontSize="15" textAnchor="middle" fill={ink} fontFamily={SERIF}>¥</text>
          <text x="218" y="66" fontSize="10" letterSpacing="1.5" fill="#C9A55C" fontFamily="Manrope, sans-serif" fontWeight="700">NUEVO RETADOR</text>
          <text x="218" y="84" fontSize="12" fill={ink} fontFamily="Manrope, sans-serif">Quiero competir por</text>
          <text x="218" y="100" fontSize="12" fill={ink} fontFamily="Manrope, sans-serif">el trono. ¿Hablamos?</text>
          <motion.text x="372" y="134" fontSize="11" textAnchor="end" fill="#8E8A80" fontFamily="Manrope, sans-serif" initial={calm ? false : { opacity: 0 }} animate={go ? { opacity: 1 } : {}} transition={{ delay: calm ? 0 : 1.8 }}>Visto ✓✓</motion.text>
        </motion.g>
      </g>)}
      {k === 'speech' && (<g>
        <motion.g {...fly({ y: 160, opacity: 0 }, .1)}>{D(108, 226, 200)}</motion.g>
        <motion.g style={{ originX: '180px', originY: '140px' }} {...fly({ scale: 0, opacity: 0, rotate: -12 }, .7)}>
        <path d="M176 36 H374 a10 10 0 0 1 10 10 V116 a10 10 0 0 1 -10 10 H206 L180 150 L186 126 H176 a10 10 0 0 1 -10 -10 V46 a10 10 0 0 1 10 -10 Z" fill="#F2EEE6" />
        <text x="275" y="76" fontSize="18" textAnchor="middle" fill="#0B0D0C" fontFamily={SERIF} fontStyle="italic">¿Cómo que ya no</text>
        <text x="275" y="100" fontSize="18" textAnchor="middle" fill="#0B0D0C" fontFamily={SERIF} fontStyle="italic">soy la única opción?</text>
        </motion.g>
        <motion.text {...fly({ x: 140, opacity: 0 }, 1.3, false)} x="330" y="226" fontSize="56" textAnchor="middle" fill="#F2EEE6" fillOpacity=".25" fontFamily={SERIF}>Au</motion.text>
      </g>)}
      {k === 'crown' && (<g>
        {D(200, 244, 200)}
        <motion.g initial={calm ? false : { y: -260, rotate: -40 }} animate={go ? (calm ? { rotate: 22, x: 34, y: 18 } : { y: [-260, 0, -18, 0, 4, 18], x: [0, 0, 0, 6, 22, 34], rotate: [-40, 0, -6, 8, 16, 22] }) : {}} transition={{ duration: calm ? 0 : 3, times: [0, .3, .42, .55, .8, 1], ease: 'easeInOut', delay: .2 }} style={{ originX: '200px', originY: '80px' }}><CrownLine id={id} x={152} y={16} s={.33} w={2} /></motion.g>
      </g>)}
      {k === 'couch' && (<g>
        <g fill="#07100C" stroke={gold} strokeWidth="1.6">
          <path d="M70 156 Q70 124 100 124 H300 Q330 124 330 156 V196 H70 Z" />
          <rect x="48" y="184" width="304" height="36" rx="10" />
          <path d="M70 220 V242 M330 220 V242" />
        </g>
        <motion.g {...fly({ x: -300, rotate: -180, opacity: 0 }, .3)}>{D(200, 206, 140, -90)}</motion.g>
        <motion.g {...fly({ y: -160, rotate: 30, opacity: 0 }, 1.1)}><g transform="rotate(4 316 64)">
          <rect x="254" y="22" width="126" height="78" fill="#F2EEE6" />
          <text x="266" y="44" fontSize="10" letterSpacing="1" fill="#0B0D0C" fontFamily="Manrope, sans-serif" fontWeight="700">EXPEDIENTE: USD</text>
          <text x="266" y="64" fontSize="11" fill="#0B0D0C" fontFamily="Manrope, sans-serif">Crisis de identidad</text>
          <text x="266" y="84" fontSize="11" fill="#B32620" fontFamily="Manrope, sans-serif">Pronóstico: reservado</text>
        </g></motion.g>
      </g>)}
      {k === 'allies' && (<g>
        <g fill="#07100C" stroke={gold} strokeWidth="1.6">
          <path d="M40 220 V122 L70 102 L100 122 V92 H120 V122 L150 102 L180 122 V220 Z" />
          <rect x="292" y="112" width="78" height="108" />
        </g>
        <text x="110" y="200" fontSize="70" textAnchor="middle" fontFamily={SERIF} fill={`url(#metal-${id})`}>$</text>
        <text x="331" y="102" fontSize="10" letterSpacing="1.5" textAnchor="middle" fill="#C9A55C" fontFamily="Manrope, sans-serif" fontWeight="700">OTRO REINO</text>
        <motion.g fill="#F2EEE6" fillOpacity=".85" initial={calm ? false : { x: -170 }} animate={go ? { x: [-170, 0], y: [0, -3, 0, -3, 0, -3, 0] } : {}} transition={{ duration: calm ? 0 : 2.6, ease: 'easeInOut', delay: .4 }}>
          <circle cx="232" cy="164" r="8" /><rect x="226" y="175" width="12" height="28" rx="5" /><rect x="240" y="186" width="14" height="8" fill="#C9A55C" />
          <circle cx="262" cy="164" r="8" /><rect x="256" y="175" width="12" height="28" rx="5" /><rect x="270" y="186" width="14" height="8" fill="#C9A55C" />
        </motion.g>
        <path d="M200 222 H380" stroke="#F2EEE6" strokeOpacity=".2" />
      </g>)}
    </svg>
  );
}

/* ================================================================
   PHOTOGRAPHY
   ================================================================ */
function GalleryShot({ k, i }) {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ['0%', '0%'] : ['-12%', '12%']);
  return (
    <motion.figure ref={ref} className={'shot shot-' + i} initial={calm ? false : { opacity: 0, x: i ? 160 : -160, rotate: i ? 5 : -5 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
      <motion.div className="shot-frame" initial={calm ? false : { clipPath: i ? 'inset(0% 0% 100% 0%)' : 'inset(0% 100% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: .15 }}>
        <motion.img src={PH(k)} alt={PHOTO_INFO[k].cap} style={{ y, scale: 1.25 }} loading="lazy" decoding="async" />
        <motion.span className="shot-sweep" aria-hidden="true" initial={{ x: '-120%' }} whileInView={{ x: '220%' }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut', delay: 1.1 }} />
      </motion.div>
      <figcaption>{PHOTO_INFO[k].cap}<span>{PHOTO_META[k] ? `Foto: ${PHOTO_META[k].artist || 'dominio público'} · ${PHOTO_META[k].license}` : ''}</span></figcaption>
    </motion.figure>
  );
}

function Filmstrip() {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], calm ? ['-10%', '-10%'] : ['8%', '-48%']);
  const x2 = useTransform(scrollYProgress, [0, 1], calm ? ['-30%', '-30%'] : ['-52%', '6%']);
  const rot = useTransform(scrollYProgress, [0, 1], calm ? [-3, -3] : [-7, 2]);
  const sc = useTransform(scrollYProgress, [0, .5, 1], calm ? [1, 1, 1] : [1.15, 1, 1.1]);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const skew = useTransform(vel, [-2500, 0, 2500], calm ? [0, 0, 0] : [10, 0, -10]);
  const rowA = ['hero', 'nyse', 'port', 'fed', 'capitol', 'bw1944', 'vault', 'goldroom'].filter(HAS);
  const rowB = ['shanghai', 'kremlin', 'ecb', 'rbi', 'brics', 'goldbars', 'bwhotel', 'goldroom', 'nyse', 'port'].filter(HAS);
  if (!rowA.length) return null;
  const Item = ({ k }) => (
    <figure className="film-item"><img src={PH(k)} alt={PHOTO_INFO[k].cap} loading="lazy" decoding="async" /><figcaption><b>{PHOTO_INFO[k].place}</b><span>{PHOTO_INFO[k].cap}</span></figcaption></figure>
  );
  return (
    <section className="film" ref={ref} data-bg="black" aria-labelledby="h-film">
      <div className="wrap film-head">
        <Reveal as="p" className="kick">El tablero, en imágenes</Reveal>
        <Reveal as="h2" id="h-film" className="sec-h">Un sistema. <em>Muchas capitales.</em></Reveal>
      </div>
      <motion.div className="film-rows" style={{ rotate: rot, scale: sc }}>
        <motion.div className="film-row" style={{ x: x1, skewX: skew }}>{rowA.map((k, i) => <Item key={k + i} k={k} />)}</motion.div>
        <motion.div className="film-row" style={{ x: x2, skewX: skew }}>{rowB.map((k, i) => <Item key={k + i} k={k} />)}</motion.div>
      </motion.div>
    </section>
  );
}

const TICKER = [
  ['FMI', 'El dólar representa el 56.70% de las reservas mundiales (2T 2026)'],
  ['BIS', 'El dólar participa en el 89.2% de las operaciones de divisas (abril de 2025)'],
  ['GAO', 'La deuda federal de EE.UU. llega a 40.2 billones de dólares (septiembre de 2026)'],
  ['CBO', 'Déficit de 2.0 billones de dólares en el año fiscal 2026'],
  ['WGC', 'Los bancos centrales compraron 863 toneladas de oro en 2025'],
  ['SWIFT', 'El yuan alcanza el 3.13% de los pagos globales (enero de 2026)'],
  ['FMI', 'El euro sube a 20.60% de las reservas mundiales (2T 2026)'],
];
function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="ticker" role="region" aria-label="Datos clave">
      <span className="ticker-label"><i /> Datos clave</span>
      <div className="ticker-track"><div className="ticker-move">{items.map(([s, t], i) => <span key={i} className="ticker-item" aria-hidden={i >= TICKER.length}><b>{s}</b>{t}</span>)}</div></div>
    </div>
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
          {HAS(act.photo) && <div className="actor-ph"><motion.img src={PH(act.photo)} alt={PHOTO_INFO[act.photo].cap} initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }} /><span>{PHOTO_INFO[act.photo].place}</span></div>}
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
  const IMPACT = 3.1;
  const slam = d => ({ initial: { opacity: 0, scale: 1.8, filter: 'blur(14px)' }, animate: go ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}, transition: { duration: calm ? 0 : 1.1, ease: CINE, delay: calm ? 0 : d } });
  return (
    <section className="finale" id="final" ref={ref} data-bg="black" aria-label="Final">
      <motion.div className="finale-stage" aria-hidden="true" animate={go && !calm ? { x: [0, 0, -10, 9, -6, 4, 0], y: [0, 0, 6, -5, 3, 0, 0] } : {}} transition={{ duration: .6, delay: IMPACT + .8, times: [0, .01, .2, .4, .6, .8, 1] }}>
        <svg viewBox="0 0 700 460" className="finale-svg">
          <ArtDefs id="fin" />
          <circle cx="300" cy="220" r="280" fill="url(#light-fin)" />
          <path d="M210 268 H390 V292 H210 Z M232 292 H368 V400 H232 Z M196 400 H404 V420 H196 Z" fill="#0B100E" stroke="url(#stroke-fin)" strokeWidth="1.4" />
          <path d="M0 420 H700" stroke="#F2EEE6" strokeOpacity=".12" />
          <motion.g initial={false}
            animate={go ? (calm ? { x: 150, y: 150, rotate: 80 } : { x: [0, 0, -6, 8, 40, 120, 180, 176], y: [0, 0, 0, 0, 10, 90, 170, 166], rotate: [0, 0, -7, 7, 30, 75, 92, 90] }) : {}}
            transition={{ duration: calm ? 0 : IMPACT, delay: calm ? 0 : .8, times: [0, .2, .35, .5, .65, .82, .95, 1], ease: 'easeIn' }}
            style={{ originX: '300px', originY: '262px' }}>
            <g transform="translate(205 168) scale(.62)">
              <path d="M24 168 L38 52 L98 112 L150 20 L202 112 L262 52 L276 168 Z" fill="url(#metal-fin)" stroke="#5A4320" strokeWidth="3" strokeLinejoin="round" />
              <path d="M18 168 H282 V194 H18 Z" fill="url(#metal-fin)" stroke="#5A4320" strokeWidth="3" />
              <circle cx="150" cy="181" r="8" fill="#C42F2A" />
            </g>
          </motion.g>
          {!calm && [...Array(14)].map((_, i) => {
            const a = (i / 14) * Math.PI, d = 40 + (i % 4) * 22;
            return <motion.circle key={i} cx="500" cy="418" r={2 + (i % 3)} fill="#E8CD8A" initial={{ opacity: 0 }} animate={go ? { opacity: [0, .9, 0], x: [0, Math.cos(a) * d * (i % 2 ? 1 : -1)], y: [0, -Math.sin(a) * d * .6] } : {}} transition={{ duration: 1.2, ease: 'easeOut', delay: IMPACT + .75 }} />;
          })}
        </svg>
      </motion.div>
      <div className="finale-copy">
        <motion.p className="fin-1" {...slam(IMPACT + 1.6)}>Los imperios no siempre desaparecen.</motion.p>
        <motion.p className="fin-2" {...slam(IMPACT + 3.2)}>A veces, simplemente dejan de ser indispensables.</motion.p>
        <motion.p className="fin-3" initial={{ opacity: 0, scale: 2.4, filter: 'blur(20px)' }} animate={go ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}} transition={{ duration: calm ? 0 : 1.4, ease: CINE, delay: calm ? 0 : IMPACT + 5 }}>¿El dólar seguirá siendo el rey?</motion.p>
        <motion.div className="fin-btns" initial={{ opacity: 0, y: 20 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ duration: calm ? 0 : 1, delay: calm ? 0 : IMPACT + 6.3 }}>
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
  const [intro, setIntro] = useState(true);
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
          {intro ? <section className="hero" id="inicio" data-bg="black" aria-label="Portada del documental" /> : <Hero onPlay={openEp} resumeIdx={resume} />}
          <Ticker />

          <section className="row" id="episodios" data-bg="black" aria-labelledby="h-eps">
            <div className="row-head"><h2 id="h-eps" className="row-h">Los episodios</h2><p className="muted">{seen.length} de 6 vistos</p></div>
            <Carousel label="Episodios">{EPISODES.map((e, i) => <EpisodeCard key={e.n} ep={e} i={i} onOpen={openEp} seen={seen.includes(i)} />)}</Carousel>
          </section>

          <Filmstrip />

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
                <TiltBox key={s.k} className="scene" i={i}>
                  <figure style={{ margin: 0 }}>
                    <Scene k={s.k} />
                    <figcaption><h3>{s.t}</h3><p className="muted">{s.c}</p></figcaption>
                  </figure>
                </TiltBox>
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
              {typeof PHOTO_META !== 'undefined' && <><p className="kick" style={{ marginTop: 32 }}>Créditos fotográficos (Wikimedia Commons)</p><ul className="src-list">{Object.entries(PHOTO_META).map(([k, m]) => <li key={k}><a href={m.page} target="_blank" rel="noopener noreferrer">{m.title}</a> · {m.artist || 'Autor no indicado'} · {m.license}</li>)}</ul></>}
              <p className="muted small">«Billón» se usa en sentido hispano: un millón de millones (en inglés, <i>trillion</i>). Cifras consultadas en noviembre de 2026. Los escenarios son conceptuales, no pronósticos. Dollar Studios es una marca ficticia creada para este proyecto educativo.</p>
              <div className="foot-bottom"><Logo /><span className="muted small">Documental interactivo · 2026</span></div>
            </div>
          </footer>
        </main>
        <AnimatePresence>{open !== null && <EpisodeViewer key="viewer" idx={open} onClose={() => setOpen(null)} onGo={openEp} fs={fs} />}</AnimatePresence>
        <AnimatePresence>{intro && <Intro key="intro" onDone={() => setIntro(false)} />}</AnimatePresence>
        <AnimatePresence>{explore && <Explore key="explore" onClose={() => setExplore(false)} onOpen={openEp} />}</AnimatePresence>
      </MotionConfig>
    </MotionPref.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
