// Fuegos artificiales sobre la foto de la portada. El lienzo es un velo que atenúa la foto: cada estallido
// abre el velo a su alrededor (la foto vuelve a su luz normal) y encima se dibujan las chispas.
const VELO = 0.32;
const ORO = [255, 200, 112];
const COLORES = [ORO, [255, 236, 200], [255, 150, 84], [178, 226, 108], [255, 122, 110]];
const VUELTA = Math.PI * 2;
/** Separación mínima entre destellos de luz, en segundos: menos de tres por segundo, por fotosensibilidad. */
const ENTRE_DESTELLOS = 0.45;
const azar = (a, b) => a + Math.random() * (b - a);
const elegir = (lista) => lista[Math.floor(Math.random() * lista.length)];

// coronas: [cantidad, alcance]. `cola` es el largo de la estela en puntos.
const TIPOS = {
  peonia: { coronas: [[46, 1], [32, 0.7], [18, 0.38]], freno: 1.9, peso: 40, cola: 16, vida: [1.9, 2.6], grosor: 2.2 },
  sauce: { coronas: [[34, 0.95], [22, 0.6]], freno: 1.35, peso: 95, cola: 46, vida: [2.3, 3.2], grosor: 1.9, color: ORO, titila: true },
  palmera: { coronas: [[13, 1], [7, 0.55]], freno: 1.5, peso: 80, cola: 38, vida: [2, 2.7], grosor: 4 },
  anillo: { coronas: [[44, 1]], freno: 1.9, peso: 34, cola: 12, vida: [1.7, 2.3], grosor: 2.4, corazon: true },
};

/** Resplandor de una chispa, dibujado una sola vez por color. */
function crearBrillo([r, g, b]) {
  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = 32;
  const c = lienzo.getContext("2d");
  const gr = c.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.16, `rgba(${r},${g},${b},.9)`);
  gr.addColorStop(0.45, `rgba(${r},${g},${b},.22)`);
  gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
  c.fillStyle = gr;
  c.fillRect(0, 0, 32, 32);
  return lienzo;
}

/**
 * `puedeEmpezar` dice si la pantalla de carga ya se fue.
 * Con `quieto` se dibuja una sola escena fija. Devuelve la función que lo apaga.
 */
export function crearFuegos(lienzo, { quieto, puedeEmpezar }) {
  const c = lienzo.getContext("2d");
  if (!c) return null;
  const brillos = new Map(COLORES.map((color) => [color, crearBrillo(color)]));
  let W = 0, H = 0;
  let chispas = [], cohetes = [], luces = [], agenda = [];
  let espera = 0.9, turno = 0, reloj = 0, ultimoDestello = -1;

  const medir = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = lienzo.clientWidth;
    H = lienzo.clientHeight;
    lienzo.width = Math.round(W * dpr);
    lienzo.height = Math.round(H * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const angosto = () => W < 768;

  const iluminar = (x, y, radio, color) => {
    if (reloj - ultimoDestello < ENTRE_DESTELLOS) return;
    ultimoDestello = reloj;
    luces.push({ x, y, t: 0, radio, color });
  };

  const estallar = (x, y, fuerza, tipo, color) => {
    const m = TIPOS[tipo];
    const tono = m.color ?? color;
    const radio = Math.min(W * 0.56, H * 0.4) * fuerza;
    iluminar(x, y, radio, tono);
    const agregar = (n, alcance, con, extra) => {
      const giro = azar(0, VUELTA);
      for (let i = 0; i < n; i++) {
        const a = giro + (i / n) * VUELTA + azar(-0.05, 0.05);
        const v = radio * m.freno * 0.62 * alcance * azar(0.92, 1.05);
        chispas.push({ x, y, estela: [x, y], vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, vida: azar(...m.vida), color: con, m, fase: azar(0, VUELTA), ...extra });
      }
    };
    m.coronas.forEach(([n, alcance], i) => agregar(n, alcance, tipo === "peonia" && i === 1 ? COLORES[1] : tono));
    if (m.corazon) agregar(16, 0.34, COLORES[1]);
  };

  const lanzar = (x, y, fuerza) => {
    turno++;
    cohetes.push({ x0: x + azar(-40, 40), x1: x, y1: y, t: 0, dura: 0.85, fuerza, tipo: elegir(Object.keys(TIPOS)), color: COLORES[turno % COLORES.length] });
  };
  /** Nunca uno solo: cada tanda tira tres o cuatro seguidos, cada uno en una zona distinta. */
  const lanzarTanda = () => {
    const zonas = angosto() ? [[0.12, 0.3], [0.7, 0.88], [0.4, 0.6]] : [[0.5, 0.6], [0.86, 0.96], [0.68, 0.8]];
    const cuantos = Math.random() < 0.5 ? 4 : 3;
    const primera = turno;
    for (let i = 0; i < cuantos; i++) {
      const zona = zonas[(primera + i) % 3];
      enAgenda(i * azar(0.22, 0.4), () => lanzar(W * azar(...zona), H * (angosto() ? azar(0.12, 0.3) : azar(0.2, 0.62)), i ? azar(0.6, 0.85) : azar(0.85, 1.05)));
    }
  };
  const enAgenda = (segundos, accion) => agenda.push({ a: reloj + segundos, accion });

  const mover = (dt) => {
    reloj += dt;
    const listos = agenda.filter((x) => x.a <= reloj);
    agenda = agenda.filter((x) => x.a > reloj);
    for (const { accion } of listos) accion();
    for (const k of cohetes) {
      k.t += dt;
      if (k.t >= k.dura) estallar(k.x1, k.y1, k.fuerza, k.tipo, k.color);
    }
    cohetes = cohetes.filter((k) => k.t < k.dura);
    for (const b of luces) b.t += dt;
    luces = luces.filter((b) => b.t < 2.4);
    for (const p of chispas) {
      const freno = Math.exp(-p.m.freno * dt);
      p.vx *= freno;
      p.vy = p.vy * freno + p.m.peso * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.t += dt;
      p.estela.push(p.x, p.y);
      if (p.estela.length > p.m.cola * 2) p.estela.splice(0, p.estela.length - p.m.cola * 2);
    }
    chispas = chispas.filter((p) => p.t < p.vida);
  };

  const mancha = (x, y, r, pasos) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    for (const [en, color] of pasos) g.addColorStop(en, color);
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const brillar = (x, y, r, color, alfa) => {
    c.globalAlpha = alfa;
    c.drawImage(brillos.get(color), x - r, y - r, r * 2, r * 2);
    c.globalAlpha = 1;
  };

  const dibujar = () => {
    c.globalCompositeOperation = "source-over";
    c.clearRect(0, 0, W, H);
    c.fillStyle = `rgba(18,11,6,${VELO})`;
    c.fillRect(0, 0, W, H);
    // Sube en 0,1 s y baja rápido: cuando las chispas se abren, ya tienen contraste de nuevo.
    const prendidas = luces.map((b) => ({ ...b, luz: Math.min(b.t / 0.1, 1) * Math.exp(-Math.max(0, b.t - 0.1) * 2) }));
    c.globalCompositeOperation = "destination-out";
    for (const b of prendidas) mancha(b.x, b.y, b.radio * 2.6, [[0, `rgba(0,0,0,${b.luz * 0.9})`], [0.4, `rgba(0,0,0,${b.luz * 0.6})`], [1, "rgba(0,0,0,0)"]]);
    c.globalCompositeOperation = "lighter";
    for (const b of prendidas) {
      const rgb = b.color.join(",");
      mancha(b.x, b.y, b.radio * 1.4, [[0, `rgba(${rgb},${b.luz * 0.42})`], [0.3, `rgba(${rgb},${b.luz * 0.13})`], [1, `rgba(${rgb},0)`]]);
    }
    c.lineCap = c.lineJoin = "round";
    for (const p of chispas) {
      const f = 1 - p.t / p.vida;
      const alfa = Math.min(1, f * 1.7) * (p.m.titila && f < 0.55 ? 0.55 + 0.45 * Math.sin(reloj * 26 + p.fase) : 1);
      const rgb = p.color.join(",");
      const e = p.estela;
      const total = e.length / 2;
      // La estela se afina y se apaga hacia atrás, en cuatro tramos.
      for (let tramo = 0; tramo < 4; tramo++) {
        const desde = Math.floor((total - 1) * (tramo / 4));
        const hasta = Math.floor((total - 1) * ((tramo + 1) / 4));
        if (hasta <= desde) continue;
        c.strokeStyle = `rgba(${rgb},${alfa * [0.1, 0.28, 0.58, 0.95][tramo]})`;
        c.lineWidth = p.m.grosor * [0.35, 0.55, 0.8, 1][tramo] * (0.5 + f * 0.5);
        c.beginPath();
        c.moveTo(e[desde * 2], e[desde * 2 + 1]);
        for (let i = desde + 1; i <= hasta; i++) c.lineTo(e[i * 2], e[i * 2 + 1]);
        c.stroke();
      }
      brillar(p.x, p.y, p.m.grosor * (1.8 + 2.4 * f), p.color, alfa);
    }
    for (const k of cohetes) {
      const avance = 1 - (1 - k.t / k.dura) ** 3;
      const y = H + (k.y1 - H) * avance;
      const x = k.x0 + (k.x1 - k.x0) * avance;
      const cola = c.createLinearGradient(x, y, x, y + 90);
      cola.addColorStop(0, "rgba(255,226,170,.9)");
      cola.addColorStop(1, "rgba(255,190,100,0)");
      c.strokeStyle = cola;
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x, y + 90);
      c.stroke();
      brillar(x, y, 7, ORO, 0.9);
    }
  };

  const escenaFija = () => {
    chispas = [];
    luces = [];
    ultimoDestello = -1;
    estallar(W * (angosto() ? 0.74 : 0.66), H * (angosto() ? 0.24 : 0.4), 1, "peonia", COLORES[0]);
    if (!angosto()) estallar(W * 0.88, H * 0.6, 0.8, "palmera", COLORES[3]);
    for (let i = 0; i < 26; i++) mover(0.025);
    dibujar();
  };

  let cuadro = 0;
  let previo = 0;
  const paso = (ahora) => {
    cuadro = requestAnimationFrame(paso);
    const dt = Math.min((ahora - previo) / 1000, 0.04);
    previo = ahora;
    if (puedeEmpezar()) {
      espera -= dt;
    }
    if (espera <= 0) {
      lanzarTanda();
      espera = azar(1.5, 2);
    }
    mover(dt);
    dibujar();
  };

  medir();
  const tamanio = new ResizeObserver(() => {
    medir();
    if (quieto) escenaFija();
    else dibujar();
  });
  tamanio.observe(lienzo);
  // Fuera de pantalla no se dibuja nada.
  const visible = new IntersectionObserver(([entrada]) => {
    cancelAnimationFrame(cuadro);
    if (!entrada.isIntersecting) return;
    previo = performance.now();
    cuadro = requestAnimationFrame(paso);
  });
  if (!quieto) visible.observe(lienzo);
  return () => {
    cancelAnimationFrame(cuadro);
    tamanio.disconnect();
    visible.disconnect();
  };
}
