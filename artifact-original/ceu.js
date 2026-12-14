// Motor do céu: cores por horário (OKLab), estrelas, sol e lua, chuva e relâmpago.
const Ceu = (() => {
  const CHAVES = [
    ['Madrugada alta', '04:58', ['#0B1026', '#1B2350', '#3A3F7A', '#6E5A93']],
    ['Hora azul', '06:12', ['#1E2A5A', '#3E5A9A', '#8FA6CF', '#D7C3D3']],
    ['Primeira luz', '06:47', ['#4B5E9C', '#A58CB8', '#F2A7A0', '#FFD3A5']],
    ['Névoa da manhã', '08:30', ['#8FB8E0', '#BFD6EC', '#E8EEF3', '#F7EFE2']],
    ['Meio-dia', '12:04', ['#2D7FD3', '#5FA4E8', '#A9CFF3', '#E9F4FD']],
    ['Tarde dourada', '15:40', ['#6FA3D8', '#B9C9D9', '#EBD7B1', '#F6C58A']],
    ['Hora dourada', '17:55', ['#F2C14E', '#F29A4A', '#E8644C', '#A63D55']],
    ['Pôr do sol em brasa', '18:22', ['#2B1B4A', '#8A2F5E', '#E8554A', '#FFB45E']],
    ['Crepúsculo violeta', '18:48', ['#141B3D', '#3D2C6B', '#8C4F8E', '#E58A86']],
    ['Meia-noite', '23:30', ['#04060F', '#0A1024', '#14213F', '#22355E']],
  ].map(([nome, t, cores]) => ({ nome, min: minutos(t), cores }));

  function minutos(texto) { const [h, m] = texto.split(':').map(Number); return h * 60 + m; }
  const volta = t => ((t % 1440) + 1440) % 1440;
  function formatar(t) {
    t = volta(Math.round(t));
    return String(t / 60 | 0).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  }

  // --- cor ---
  const rgb = h => h.match(/\w\w/g).map(v => parseInt(v, 16) / 255);
  const linear = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  const srgb = c => c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055;
  function paraLab(h) {
    const [r, g, b] = rgb(h).map(linear);
    const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b),
      m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b),
      s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    return [.2104542553 * l + .793617785 * m - .0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + .4505937099 * s,
      .0259040371 * l + .7827717662 * m - .808675766 * s];
  }
  function deLab([L, a, b]) {
    const l = (L + .3963377774 * a + .2158037573 * b) ** 3,
      m = (L - .1055613458 * a - .0638541728 * b) ** 3,
      s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
    return '#' + [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
      -.0041960771 * l - .7034186147 * m + 1.707614701 * s]
      .map(c => Math.round(Math.min(1, Math.max(0, srgb(c))) * 255).toString(16).padStart(2, '0')).join('');
  }
  const LAB = CHAVES.map(k => k.cores.map(paraLab));
  const luz = h => { const [r, g, b] = rgb(h).map(linear); return .2126 * r + .7152 * g + .0722 * b; };

  function trecho(t) {
    let i = CHAVES.length - 1;
    CHAVES.forEach((k, j) => { if (k.min <= t) i = j; });
    const n = (i + 1) % CHAVES.length;
    const f = volta(t - CHAVES[i].min) / volta(CHAVES[n].min - CHAVES[i].min);
    return { i, n, f };
  }
  function cores(t, chuva = 0) {
    const { i, n, f } = trecho(volta(t)), e = f * f * (3 - 2 * f);
    return LAB[i].map((a, k) => {
      const c = a.map((v, j) => v + (LAB[n][k][j] - v) * e);
      return deLab([c[0] * (1 - .3 * chuva), c[1] * (1 - .78 * chuva), c[2] * (1 - .78 * chuva)]);
    });
  }
  const nomeDa = t => { const { i, n, f } = trecho(volta(t)); return CHAVES[f < .5 ? i : n].nome; };
  const faixa = () => {
    const p = [];
    for (let t = 0; t <= 1440; t += 20) p.push(`${cores(t)[1]} ${(t / 14.4).toFixed(2)}%`);
    return `linear-gradient(90deg,${p.join(',')})`;
  };

  // --- legibilidade: escolhe texto claro ou escuro e o véu mínimo para contraste ---
  function legibilidade(c) {
    const amostras = [c[0], c[1], c[2], c[3]];
    const veuPara = (alvo, base, passa) => {
      for (let a = 0; a <= .8; a += .02) {
        const ok = amostras.every(h => {
          const m = rgb(h).map((v, k) => v * (1 - a) + rgb(base)[k] * a);
          const [r, g, b] = m.map(linear);
          return passa(.2126 * r + .7152 * g + .0722 * b);
        });
        if (ok) return { fg: alvo, alfa: a, base };
      }
      return { fg: alvo, alfa: .8, base };
    };
    const claro = veuPara('light', '#070b1c', l => l <= .17);
    const escuro = veuPara('dark', '#f4f8ff', l => l >= .27);
    return claro.alfa <= escuro.alfa ? claro : escuro;
  }

  // --- desenho ---
  const $ = id => document.getElementById(id);
  const tela = $('tela'), x = tela.getContext('2d');
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L = 0, A = 0, hora = 0, quanto = 0, clarao = 0, cadente = null, antes = performance.now();
  const sorteio = (n, fn) => Array.from({ length: n }, fn);
  const estrelas = sorteio(170, () => ({ x: Math.random(), y: Math.random() ** 1.4 * .85, r: Math.random() < .12 ? 1.4 : .7, fase: Math.random() * 7 }));
  const gotas = sorteio(700, () => ({ x: Math.random(), y: Math.random(), l: 12 + Math.random() * 18, v: .85 + Math.random() * .6, z: .35 + Math.random() * .65 }));

  function ajustar() {
    const d = Math.min(2, devicePixelRatio || 1);
    L = innerWidth; A = innerHeight;
    tela.width = L * d; tela.height = A * d;
    x.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener('resize', ajustar);
  ajustar();

  function disco(px, py, raio, cor, brilho) {
    const g = x.createRadialGradient(px, py, 0, px, py, raio * 7);
    g.addColorStop(0, brilho); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(px - raio * 7, py - raio * 7, raio * 14, raio * 14);
    x.fillStyle = cor; x.beginPath(); x.arc(px, py, raio, 0, 7); x.fill();
  }

  function astro() {
    const nasce = 360, poe = 1110; // 06:00 e 18:30
    const dia = hora >= nasce && hora < poe;
    const p = dia ? (hora - nasce) / (poe - nasce) : volta(hora - poe) / (1440 - (poe - nasce));
    const px = L * (.06 + .88 * p), py = A * (.78 - Math.sin(p * Math.PI) * .64);
    x.globalAlpha = Math.max(0, 1 - quanto * 1.3) * Math.min(1, Math.sin(p * Math.PI) * 5);
    const r = Math.max(18, Math.min(34, L * .022));
    if (dia) disco(px, py, r, '#fff6dc', 'rgba(255,226,160,.45)');
    else {
      disco(px, py, r * .8, '#e8edfb', 'rgba(180,196,240,.22)');
      x.fillStyle = 'rgba(150,164,205,.35)';
      [[-.25, -.2, .2], [.28, .15, .14], [-.05, .38, .1]].forEach(([dx, dy, s]) => {
        x.beginPath(); x.arc(px + dx * r, py + dy * r, s * r, 0, 7); x.fill();
      });
    }
    x.globalAlpha = 1;
  }

  function quadro(agora) {
    const dt = Math.min(50, agora - antes); antes = agora;
    x.clearRect(0, 0, L, A);
    const noite = Math.max(0, Math.min(1, (.06 - luz(cores(hora)[0])) / .05)) * Math.max(0, 1 - quanto * 1.4);
    if (noite > .01) {
      x.fillStyle = '#fff';
      for (const e of estrelas) {
        x.globalAlpha = noite * (reduzir ? .75 : .6 + .4 * Math.sin(agora / 900 + e.fase));
        x.beginPath(); x.arc(e.x * L, e.y * A, e.r, 0, 7); x.fill();
      }
      if (!reduzir && !cadente && Math.random() < dt / 11000) cadente = { x: Math.random() * L * .7 + L * .3, y: Math.random() * A * .35, v: 1 };
      if (cadente) {
        cadente.x -= dt * .7; cadente.y += dt * .28; cadente.v -= dt / 800;
        if (cadente.v <= 0) cadente = null;
        else {
          x.globalAlpha = noite * cadente.v; x.strokeStyle = '#fff'; x.lineWidth = 1.2;
          x.beginPath(); x.moveTo(cadente.x, cadente.y); x.lineTo(cadente.x + 90, cadente.y - 36); x.stroke();
        }
      }
      x.globalAlpha = 1;
    }
    astro();
    const n = Math.round(quanto * gotas.length * Math.min(1, L / 900 + .25));
    if (n) {
      const vento = .16 + quanto * .12;
      x.lineCap = 'round'; x.lineWidth = 1; x.strokeStyle = 'rgba(214,225,245,.42)'; x.beginPath();
      for (let k = 0; k < n; k++) {
        const g = gotas[k];
        if (!reduzir) {
          g.y += g.v * g.z * dt / 560 * (1 + quanto * .6); g.x += vento * g.z * dt / 5600;
          if (g.y > 1.05) { g.y = -.05; g.x = Math.random() * 1.1 - .05; }
          if (g.x > 1.05) g.x -= 1.1;
        }
        const px = g.x * L, py = g.y * A, l = g.l * g.z * (1 + quanto * .5);
        x.moveTo(px, py); x.lineTo(px - l * vento * .8, py - l);
      }
      x.stroke();
    }
    if (!reduzir && quanto > .9 && Math.random() < dt / 9000) clarao = 1;
    if (clarao > 0) {
      clarao = Math.max(0, clarao - dt / 260);
      $('clarao').style.opacity = (clarao > .55 ? clarao * .45 : clarao * .2).toFixed(2);
    }
  }

  let ultimo = '';
  function pintar(t, chuva) {
    hora = volta(t); quanto = chuva;
    const chave = Math.round(hora * 2) + ':' + Math.round(chuva * 100);
    if (chave === ultimo) return;
    ultimo = chave;
    const c = cores(hora, chuva), r = legibilidade(c), raiz = document.documentElement;
    $('degrade').style.background = `linear-gradient(180deg,${c.map((v, k) => `${v} ${Math.round(k * 100 / 3)}%`).join(',')})`;
    $('veu').style.background = r.base;
    $('veu').style.opacity = r.alfa.toFixed(2);
    raiz.dataset.fg = r.fg;
    raiz.style.setProperty('--topo', c[0]);
  }

  return { pintar, quadro, cores, nomeDa, faixa, formatar, minutos, volta, reduzir };
})();
