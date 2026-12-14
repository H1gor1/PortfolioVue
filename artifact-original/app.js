// Monta a página a partir de dados.js e decide qual céu mostrar.
{
  const P = PORTFOLIO, $ = id => document.getElementById(id);
  const criar = (tag, props = {}, ...filhos) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...filhos.filter(Boolean));
    return el;
  };
  const externo = (texto, href, props = {}) => criar('a', { href, textContent: texto, target: '_blank', rel: 'noopener', ...props });

  // --- conteúdo ---
  document.title = `${P.nome}, ${P.funcao}`;
  document.querySelectorAll('[data-nome]').forEach(el => el.textContent = P.nome);
  $('funcao').textContent = P.funcao;
  $('frase').textContent = P.frase;

  $('lista').append(...P.projetos.map(p => {
    const acoes = criar('p', { className: 'acoes' },
      p.link && externo('Ver funcionando', p.link),
      p.codigo && externo('Código', p.codigo));
    const ceu = criar('button', { type: 'button', className: 'amostra', title: `Ver o céu das ${p.hora}` }, criar('span', { textContent: p.hora }));
    const c = Ceu.cores(Ceu.minutos(p.hora), p.chuva * .4);
    ceu.style.background = `linear-gradient(180deg,${c.join(',')})`;
    ceu.setAttribute('aria-label', `Ver o céu das ${p.hora}`);
    const li = criar('li', { className: 'projeto' }, ceu,
      criar('div', {},
        criar('h3', { textContent: p.nome }),
        criar('p', { textContent: p.descricao }),
        criar('p', { className: 'stack', textContent: `${p.ano} · ${p.stack.join(', ')}` }),
        acoes));
    li.dados = p;
    return li;
  }));

  $('texto').append(...P.sobre.map(t => criar('p', { textContent: t })));
  $('ferramentas').append(...P.ferramentas.flatMap(([a, b]) => [criar('dt', { textContent: a }), criar('dd', { textContent: b })]));
  $('trajetoria').append(...P.trajetoria.flatMap(([quando, cargo, onde]) => [criar('dt', { textContent: quando }), criar('dd', { textContent: `${cargo}, ${onde}` })]));
  Object.assign($('email'), { href: `mailto:${P.email}`, textContent: P.email });
  $('redes').append(...P.redes.map(([rede, rotulo, url]) => {
    const a = externo('', url);
    a.append(criar('b', { textContent: rede }), criar('span', { textContent: rotulo }));
    return criar('li', {}, a);
  }));
  $('rodape').textContent = [P.nome, P.cidade, new Date().getFullYear()].filter(Boolean).join(' · ');

  $('copiar').onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(P.email); b.textContent = 'E-mail copiado'; }
    catch { b.textContent = 'Selecione e copie o endereço'; }
    setTimeout(() => b.textContent = 'Copiar e-mail', 1800);
  };

  // --- qual céu? prioridade: régua > projeto apontado > projeto no centro > hora real ---
  const relogio = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; };
  const CHUVAS = [['auto', null], ['sem', 0], ['garoa', .3], ['forte', .65], ['tempestade', 1]];
  let manual = null, passando = false, apontado = null, central = null, iChuva = 0;
  let hora = relogio(), chuva = 0, antes = performance.now();

  const itens = [...document.querySelectorAll('.projeto')];
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) central = e.target;
      else if (central === e.target) central = null;
      e.target.classList.toggle('central', e.isIntersecting);
    });
  }, { rootMargin: '-48% 0px -48% 0px' });
  itens.forEach(li => {
    observador.observe(li);
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { apontado = li; manual = null; parar(); } });
    li.addEventListener('pointerleave', () => { if (apontado === li) apontado = null; });
    li.addEventListener('focusin', () => { apontado = li; manual = null; parar(); });
    li.addEventListener('focusout', () => { if (apontado === li) apontado = null; });
    li.querySelector('.amostra').onclick = () => { parar(); manual = Ceu.minutos(li.dados.hora); };
  });

  function parar() { passando = false; $('passar').setAttribute('aria-pressed', 'false'); }
  $('tempo').oninput = e => { parar(); manual = +e.target.value; hora = manual; };
  $('voltar').onclick = () => { parar(); manual = null; apontado = null; };
  $('passar').onclick = e => {
    passando = !passando;
    e.currentTarget.setAttribute('aria-pressed', passando);
    manual = hora;
  };
  $('chuva').onclick = e => {
    iChuva = (iChuva + 1) % CHUVAS.length;
    e.currentTarget.textContent = `Chuva: ${CHUVAS[iChuva][0]}`;
  };
  document.documentElement.style.setProperty('--dia', Ceu.faixa());

  const horas = document.querySelectorAll('.hora');
  function passo(agora) {
    const dt = Math.min(50, agora - antes); antes = agora;
    const projeto = (apontado || central)?.dados;
    if (passando) manual = Ceu.volta(manual + dt * .09); // um dia em ~16 s
    const alvo = manual ?? (projeto ? Ceu.minutos(projeto.hora) : relogio());
    // caminha pelo lado mais curto do relógio
    let d = Ceu.volta(alvo - hora); if (d > 720) d -= 1440;
    const k = Ceu.reduzir || passando ? 1 : 1 - Math.exp(-dt / 260);
    hora = Ceu.volta(hora + d * k);
    const alvoChuva = CHUVAS[iChuva][1] ?? (manual === null && projeto ? projeto.chuva : 0);
    chuva += (alvoChuva - chuva) * (Ceu.reduzir ? 1 : 1 - Math.exp(-dt / 600));

    Ceu.pintar(hora, chuva);
    Ceu.quadro(agora);
    const texto = Ceu.formatar(hora);
    if (horas[0].textContent !== texto) {
      horas.forEach(el => el.textContent = texto);
      $('fase').textContent = `${Ceu.nomeDa(hora)}.`;
      $('tempo').value = Math.round(hora) % 1440;
      $('tempo').setAttribute('aria-valuetext', texto);
    }
    const modo = passando ? 'passando o dia' : manual !== null ? 'escolhido por você' : projeto ? 'céu do projeto' : 'agora';
    if ($('modo').textContent !== modo) $('modo').textContent = modo;
    requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
}
