/* Linda for Make: funcionamento da página. Os produtos e o WhatsApp ficam em produtos.js */
{
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const real = v => 'R$\u00a0' + v.toFixed(2).replace('.', ',').replace(',00', '');
const semAcento = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const foto = p => 'imagem/produtos/' + p.foto;
const precoDe = p => p.preco ?? PRECO_UNICO;
const acha = id => PRODUTOS.find(p => p.id === id);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CATS = ['Todos', ...new Set(PRODUTOS.map(p => p.cat))];
let cat = 'Todos';

/* ---------- tela de abertura: some logo, sem esperar vídeo, mapa e fotos ---------- */
const TEMPO_ABERTURA = 2200;                        // milésimos de segundo: 2200 = 2,2 segundos
const pre = $('#pre');
setTimeout(() => { pre.classList.add('sai'); document.body.classList.remove('carregando'); setTimeout(() => pre.remove(), 700); }, calmo ? 0 : TEMPO_ABERTURA);

/* ---------- enfeites ---------- */
const F = ['Tudo por R$ 10', 'Corretivos', 'Paletas', 'Batons', 'Hidratantes', 'Body splash', 'Entrega ou retirada', 'Jangurussu · Fortaleza'];
$('#faixa').innerHTML = [...F, ...F, ...F, ...F].map(t => `<span>${t}</span>`).join('');
/* parede da abertura: três colunas com as fotos dos produtos, repetidas para o movimento não ter emenda.
   Com a parede escondida (abertura com vídeo), não monta nada: senão as fotos todas baixam à toa. */
if (!$('#parede').hidden) $('#parede').innerHTML = [0, 1, 2].map(n => {
  const fotos = PRODUTOS.filter((p, i) => i % 3 === n).map(p => `<img src="${foto(p)}" data-zoom="${p.id}" alt="">`).join('');
  return `<div class="col">${fotos}${fotos}</div>`;
}).join('');

/* ---------- horário: seg a sex 9-12 e 15-19, sáb 9-13, dom fechado ---------- */
const UTEIS = [[9, 12], [15, 19]];
const H = {1: UTEIS, 2: UTEIS, 3: UTEIS, 4: UTEIS, 5: UTEIS, 6: [[9, 13]], 0: []};
function status() {
  const d = new Date(), dia = d.getDay(), h = d.getHours() + d.getMinutes() / 60, el = $('#status');
  const aberto = H[dia].find(([a, b]) => h >= a && h < b);
  el.classList.toggle('fechado', !aberto);
  el.lastElementChild.textContent = aberto ? 'Aberto agora' : 'Fechado agora';
}
status(); setInterval(status, 60000);

/* ---------- sacolinha: guardada no aparelho, não some ao recarregar ---------- */
const GUARDA = 'linda.sacolinha';
let sac = {};                                        // chave: "id|cor"  valor: quantidade
try { sac = JSON.parse(localStorage.getItem(GUARDA)) || {}; } catch { /* sem armazenamento */ }
const partes = k => { const i = k.indexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
Object.keys(sac).forEach(k => { const [id, cor] = partes(k), p = acha(id); if (!p || p.esgotado || (cor && !p.cores?.[cor]) || !(sac[k] > 0)) delete sac[k]; });
const itens = () => Object.entries(sac).map(([k, q]) => { const [id, cor] = partes(k), p = acha(id); return {p, cor, q, k}; });
const quantos = id => itens().filter(x => x.p.id === id).reduce((s, x) => s + x.q, 0);
const corTxt = x => !x.p.cores ? '' : x.cor ? `${x.p.tipo || 'Cor'}: ${x.cor}` : `${x.p.tipo || 'Cor'} a combinar`;
function muda(k, n) {
  const q = (sac[k] || 0) + n;
  if (q > 0) sac[k] = q; else delete sac[k];
  try { localStorage.setItem(GUARDA, JSON.stringify(sac)); } catch { /* sem armazenamento */ }
}
function barra(pulo) {
  const it = itens(), qt = it.reduce((s, x) => s + x.q, 0), total = it.reduce((s, x) => s + x.q * precoDe(x.p), 0);
  $('#barra').classList.toggle('on', qt > 0);
  document.body.classList.toggle('com-sacola', qt > 0);
  $('#bq').textContent = qt; $('#bt').textContent = real(total); conta();
  if (pulo) { $('#bq').classList.remove('pula'); void $('#bq').offsetWidth; $('#bq').classList.add('pula'); }
  $('#itens').innerHTML = it.length ? it.map(x => `<div class="item"><img src="${foto(x.p)}" style="object-position:${x.p.foco || '50% 50%'}" alt="">
    <span class="t">${esc(x.p.nome)}<span>${x.cor ? `<i class="gota" style="--c:${esc(x.p.cores?.[x.cor] || '')}"></i>` : ''}${corTxt(x) ? esc(corTxt(x)) + ' · ' : ''}${real(x.q * precoDe(x.p))}</span></span>
    <div class="qtd"><button type="button" data-k="${esc(x.k)}" data-n="-1" aria-label="Tirar um">−</button><b>${x.q}</b><button type="button" data-k="${esc(x.k)}" data-n="1" aria-label="Pôr mais um">+</button></div></div>`).join('')
    : '<p class="vazio">Sua sacolinha está vazia.</p>';
}
function selos() {                                   // "2 na sacolinha" em cada produto, sem redesenhar a lista
  $$('.prod').forEach(el => { const n = quantos(el.dataset.id), s = el.querySelector('.na-sacola'); s.hidden = !n; s.textContent = n + ' na sacolinha'; });
}
function poe(id, cor = '') { const p = acha(id); if (!p || p.esgotado) return; muda(id + '|' + cor, 1); barra(true); selos(); }

/* ---------- catálogo ---------- */
$('#filtros').innerHTML = CATS.map(c => `<button type="button" data-c="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join('');
function setCat(c) {
  cat = c; $('#q').value = '';
  $$('#filtros button').forEach(o => o.setAttribute('aria-pressed', String(o.dataset.c === c)));
  grade();
}
const amostras = p => {                              // bolinhas com a cor do produto
  const tipo = esc(p.tipo || 'Cor');
  return `<fieldset class="cores" data-tipo="${tipo}"><legend>${tipo}: <b>escolha</b></legend><div>${Object.entries(p.cores).map(([nome, cor]) =>
    `<label style="--c:${esc(cor)}" title="${esc(nome)}"><input type="radio" name="cor-${p.id}" value="${esc(nome)}" aria-label="${esc(nome)}"><i></i></label>`).join('')}</div></fieldset>`;
};
function grade() {
  const q = semAcento($('#q').value.trim());
  const lista = PRODUTOS.filter(p => q ? semAcento([p.nome, p.cat, ...Object.keys(p.cores || {})].join(' ')).includes(q) : cat === 'Todos' || p.cat === cat);
  $('#grade').innerHTML = lista.length ? lista.map(p => `<article class="prod" data-id="${p.id}">
    <div class="foto"><button type="button" data-zoom="${p.id}" aria-label="Ver a foto inteira de ${esc(p.nome)}"><img loading="lazy" src="${foto(p)}" style="object-position:${p.foco || '50% 50%'}" alt="${esc(p.nome)}"></button>${p.esgotado ? '<span class="tag esg">Esgotado</span>' : p.novo ? '<span class="tag novo">Novidade</span>' : ''}<span class="na-sacola" hidden></span></div>
    <div class="corpo"><span class="c">${esc(p.cat)}</span><div class="nome">${esc(p.nome)}</div><div class="preco">${real(precoDe(p))}</div>
    ${p.cores && !p.esgotado ? amostras(p) : ''}
    <button type="button" class="add" data-add="${p.id}"${p.esgotado ? ' disabled' : ''}>${p.esgotado ? 'Esgotado' : 'Adicionar'}</button></div>
  </article>`).join('') : '<p class="vazio">Nenhum produto encontrado. Tente outra palavra.</p>';
  selos();
}
$('#filtros').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setCat(b.dataset.c); });
$('#q').addEventListener('input', grade);
$$('[data-ir]').forEach(b => b.addEventListener('click', () => { setCat(b.dataset.ir); $('#catalogo').scrollIntoView(); }));

/* ---------- look do vídeo ---------- */
$$('.tf-prods').forEach(el => {
  el.innerHTML = el.dataset.prods.split(',').map(acha).filter(p => p && !p.esgotado).map(p => `<button type="button" data-poe="${p.id}">+ ${esc(p.nome)}<span>${real(precoDe(p))}</span></button>`).join('');
});
$$('[data-kit]').forEach(b => {
  const kit = b.dataset.kit.split(',').map(acha).filter(p => p && !p.esgotado);
  b.textContent = `Pôr os ${kit.length} itens na sacolinha · ${real(kit.reduce((s, p) => s + precoDe(p), 0))}`;
  b.addEventListener('click', () => kit.forEach(p => poe(p.id)));
});

/* ---------- cliques ---------- */
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]'), rapido = e.target.closest('[data-poe]'), k = e.target.closest('[data-k]');
  if (add) {
    const sel = add.parentElement.querySelector('.cores'), cor = sel && sel.querySelector('input:checked');
    if (sel && !cor) {                               // escolha a cor antes
      sel.classList.remove('falta'); void sel.offsetWidth; sel.classList.add('falta');
      sel.querySelector('legend b').textContent = 'toque para escolher'; sel.querySelector('input').focus({preventScroll: true}); return;
    }
    poe(add.dataset.add, cor ? cor.value : '');
    add.textContent = 'Na sacolinha ✓'; clearTimeout(add.t); add.t = setTimeout(() => { add.textContent = 'Adicionar'; }, 1400);
  }
  const z = e.target.closest('[data-zoom]');
  if (z) { const p = acha(z.dataset.zoom); $('#zoom-nome').textContent = p.nome; $('#zoom-foto').src = foto(p); $('#zoom-foto').alt = p.nome; $('#zoom').showModal(); }
  if (rapido) poe(rapido.dataset.poe);
  if (k) { muda(k.dataset.k, Number(k.dataset.n)); barra(true); selos(); if (!itens().length) $('#sac').close(); }
  if (e.target.closest('[data-fecha]')) e.target.closest('dialog').close();
});
document.addEventListener('change', e => {
  const c = e.target.closest('.cores'); if (!c) return;
  c.classList.remove('falta'); c.querySelector('legend b').textContent = e.target.value;
});
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
$('#abrir').addEventListener('click', () => $('#sac').showModal());

/* ---------- pedido no WhatsApp ---------- */
const recebe = () => $('input[name=rec]:checked').value;
const paga = () => $('input[name=pag]:checked').value;
const temBairros = Object.keys(LOJA.entregas).length > 0;
$('#pagamentos').innerHTML = LOJA.pagamentos.map((f, i) => `<label><input type="radio" name="pag" value="${esc(f)}"${i ? '' : ' checked'}> ${esc(f)}</label>`).join('');
$('#bairro').innerHTML = '<option value="">Escolha o bairro</option>' + Object.entries(LOJA.entregas).map(([b, v]) => `<option value="${esc(b)}">${esc(b)} · ${v ? real(v) : 'grátis'}</option>`).join('') + '<option>Outro bairro</option>';
function taxa() {                                    // número = valor da entrega; null = a combinar
  const b = $('#bairro').value;
  return recebe() !== 'Entrega' ? 0 : temBairros && b in LOJA.entregas ? LOJA.entregas[b] : null;
}
function conta() {
  const entrega = recebe() === 'Entrega', t = taxa();
  $('#c-end').hidden = !entrega; $('#c-bairro').hidden = !entrega || !temBairros; $('#l-taxa').hidden = !entrega;
  $('#c-troco').hidden = paga() !== 'Dinheiro';
  $('#taxa').textContent = t === null ? 'a combinar' : t ? real(t) : 'grátis';
  $('#tot').textContent = real(itens().reduce((s, x) => s + x.q * precoDe(x.p), 0) + (t || 0));
}
$('#sac').addEventListener('change', conta);
/* número sorteado de 4 algarismos: vale até a cliente confirmar o envio, então reenviar não cria outro */
let numero = '';
try { numero = localStorage.getItem('linda.numero') || ''; } catch { /* sem armazenamento */ }
function numeroPedido() {
  if (!numero) {
    numero = String(1000 + Math.floor(Math.random() * 9000));
    try { localStorage.setItem('linda.numero', numero); } catch { /* sem armazenamento */ }
  }
  return numero;
}
function mensagem() {
  const it = itens(), qt = it.reduce((s, x) => s + x.q, 0), soma = it.reduce((s, x) => s + x.q * precoDe(x.p), 0);
  const entrega = recebe() === 'Entrega', t = taxa(), bairro = entrega && temBairros ? $('#bairro').value : '', troco = $('#troco').value.trim();
  return [`Oi, ${LOJA.nome}! Quero fazer um pedido:`, '', `*Pedido ${numeroPedido()}*`,
    ...it.map(x => `• ${x.q}x ${x.p.nome}${corTxt(x) ? ` (${corTxt(x)})` : ''}: ${real(x.q * precoDe(x.p))}`), '',
    `Produtos: ${real(soma)} (${qt} ${qt === 1 ? 'item' : 'itens'})`,
    entrega && `Taxa de entrega: ${t === null ? 'a combinar' : t ? real(t) : 'grátis'}`,
    `*Total: ${real(soma + (t || 0))}${t === null ? ' + entrega' : ''}*`, '',
    entrega ? `Entrega: ${$('#end').value.trim()}${bairro ? `, ${bairro}` : ''}` : recebe(),
    `Pagamento: ${paga()}${paga() === 'Dinheiro' && troco ? ` (troco para ${troco})` : ''}`,
    `Nome: ${$('#nome').value.trim()}`].filter(l => l !== false).join('\n');
}
function confere(input, msg) {
  const campo = input.closest('.campo'), ok = !!input.value.trim();
  campo.classList.toggle('erro', !ok);
  let av = campo.querySelector('.aviso-campo');
  if (!ok && !av) { av = document.createElement('p'); av.className = 'aviso-campo'; av.textContent = msg; campo.append(av); }
  if (ok && av) av.remove();
  return ok;
}
['#nome', '#end', '#bairro'].forEach(id => $(id).addEventListener('input', e => { if (e.target.closest('.campo').classList.contains('erro')) confere(e.target, ''); }));
$('#enviar').addEventListener('click', () => {
  if (!itens().length) return;
  const okNome = confere($('#nome'), 'Escreva seu nome pra loja saber quem pediu.');
  const okEnd = recebe() !== 'Entrega' || confere($('#end'), 'Escreva o endereço pra entrega (rua, número e ponto de referência).');
  const okBairro = recebe() !== 'Entrega' || !temBairros || confere($('#bairro'), 'Escolha o bairro pra calcular a entrega.');
  if (!okNome) { $('#nome').focus(); return; }
  if (!okBairro) { $('#bairro').focus(); return; }
  if (!okEnd) { $('#end').focus(); return; }
  const link = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(mensagem())}`;
  marcaEnvio(true);
  $('#sac').close();
  perguntaEnvio();                                   // fica esperando a cliente voltar do WhatsApp
  if (!window.open(link, '_blank')) location.href = link;
});

/* ---------- voltou do WhatsApp: só esvazia se ela confirmar que enviou ---------- */
function marcaEnvio(sim) {
  try { if (sim) localStorage.setItem('linda.enviando', '1'); else localStorage.removeItem('linda.enviando'); } catch { /* sem armazenamento */ }
}
function perguntaEnvio() { $('#env-pergunta').hidden = false; $('#env-ok').hidden = true; if (!$('#enviou').open) $('#enviou').showModal(); }
$('#enviou').addEventListener('close', () => marcaEnvio(false));
$('#env-nao').addEventListener('click', () => { $('#enviou').close(); $('#sac').showModal(); });
$('#env-sim').addEventListener('click', () => {
  $('#env-num').textContent = numeroPedido();
  sac = {}; numero = '';
  try { localStorage.removeItem(GUARDA); localStorage.removeItem('linda.numero'); } catch { /* sem armazenamento */ }
  marcaEnvio(false); barra(); grade();
  $('#env-pergunta').hidden = true; $('#env-ok').hidden = false;
});
try {                                                // o celular recarregou a página enquanto ela estava no WhatsApp
  if (localStorage.getItem('linda.enviando') && itens().length) setTimeout(perguntaEnvio, calmo ? 0 : TEMPO_ABERTURA);
  else marcaEnvio(false);
} catch { /* sem armazenamento */ }
$$('[data-avaliar]').forEach(a => { a.href = LOJA.avaliar; });
$$('[data-zap]').forEach(a => { a.href = `https://wa.me/${LOJA.whatsapp}`; });

grade(); barra();

/* ---------- vídeo toca só quando aparece ---------- */
const video = $('#tfVideo');
if (video) {
video.addEventListener('error', () => { video.hidden = true; });
if (calmo) video.controls = true;
else new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) video.play().catch(() => { video.controls = true; }); else video.pause();
}), {threshold: .25}).observe(video);
}

/* ---------- aparecer ao rolar ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold: .12, rootMargin: '0px 0px -40px'});
$$('.reveal').forEach(el => io.observe(el));
}
