// Lista de compras do modelo agropecuária: o cliente marca o que precisa e a caderneta
// monta a mensagem. No modelo, o envio abre o aviso do kit (data-wa) em vez do WhatsApp.
const PRODUTOS = [
  { id: 'racao-cao', cat: 'caes', nome: 'Ração para cão adulto', un: 'kg' },
  { id: 'racao-gato', cat: 'caes', nome: 'Ração para gato castrado', un: 'kg' },
  { id: 'areia', cat: 'caes', nome: 'Areia higiênica', un: 'pacote' },
  { id: 'antipulgas', cat: 'caes', nome: 'Antipulgas', un: 'unidade' },
  { id: 'milho', cat: 'aves', nome: 'Milho em grão', un: 'kg' },
  { id: 'inicial', cat: 'aves', nome: 'Ração inicial para pintinho', un: 'kg' },
  { id: 'postura', cat: 'aves', nome: 'Ração de postura', un: 'kg' },
  { id: 'bebedouro', cat: 'aves', nome: 'Bebedouro para aves', un: 'unidade' },
  { id: 'comedouro', cat: 'aves', nome: 'Comedouro para aves', un: 'unidade' },
  { id: 'lampada', cat: 'aves', nome: 'Lâmpada de aquecimento', un: 'unidade' },
  { id: 'alpiste', cat: 'passaros', nome: 'Alpiste', un: 'kg' },
  { id: 'mistura', cat: 'passaros', nome: 'Mistura para canário', un: 'kg' },
  { id: 'gaiola', cat: 'passaros', nome: 'Gaiola', un: 'unidade' },
  { id: 'terra', cat: 'horta', nome: 'Terra adubada', un: 'saco' },
  { id: 'esterco', cat: 'horta', nome: 'Esterco curtido', un: 'saco' },
  { id: 'cheiro-verde', cat: 'horta', nome: 'Semente de cheiro-verde', un: 'pacote' },
  { id: 'quirera', cat: 'criacao', nome: 'Quirera de milho', un: 'kg' },
  { id: 'farelo', cat: 'criacao', nome: 'Farelo de soja', un: 'kg' },
  { id: 'coelho', cat: 'criacao', nome: 'Ração para coelho', un: 'kg' },
  { id: 'tela', cat: 'ferragem', nome: 'Tela para galinheiro', un: 'metro' },
  { id: 'corda', cat: 'ferragem', nome: 'Corda', un: 'metro' },
  { id: 'cadeado', cat: 'ferragem', nome: 'Cadeado', un: 'unidade' },
];
const KIT_PINTINHO = { inicial: 2, bebedouro: 1, comedouro: 1, lampada: 1 };
const PLURAL = { kg: 'kg', pacote: 'pacotes', unidade: 'unidades', saco: 'sacos', metro: 'metros' };

const qtd = new Map();
const $ = (s) => document.querySelector(s);
const medida = (n, un) => `${n} ${n === 1 ? un : PLURAL[un]}`;
let filtro = 'todos';

function desenhaProdutos() {
  $('#produtos').replaceChildren(
    ...PRODUTOS.filter((p) => filtro === 'todos' || p.cat === filtro).map((p) => {
      const li = document.createElement('li');
      li.className = 'prod';
      li.dataset.id = p.id;
      li.innerHTML = `<span class="prod-nome">${p.nome}<small>por ${p.un}</small></span>
        <span class="qtd"><button type="button" data-d="-1" aria-label="Tirar ${p.nome}">−</button><output></output><button type="button" data-d="1" aria-label="Pôr ${p.nome} na lista">+</button></span>`;
      return li;
    }),
  );
  atualiza();
}

function atualiza() {
  document.querySelectorAll('.prod').forEach((li) => {
    const n = qtd.get(li.dataset.id) || 0;
    li.classList.toggle('tem', n > 0);
    li.querySelector('output').textContent = n;
    li.querySelector('[data-d="-1"]').disabled = n === 0;
  });
  const itens = PRODUTOS.filter((p) => qtd.get(p.id));
  $('#caderneta').replaceChildren(
    ...itens.map((p) => {
      const li = document.createElement('li');
      const nome = document.createElement('span');
      nome.textContent = p.nome;
      const m = document.createElement('b');
      m.textContent = medida(qtd.get(p.id), p.un);
      li.append(nome, m);
      return li;
    }),
  );
  $('#vazia').hidden = itens.length > 0;
  $('#enviar').disabled = itens.length === 0;
  $('#limpar').hidden = itens.length === 0;
  $('#total').textContent = itens.length === 0 ? 'Nenhum item' : itens.length === 1 ? '1 item' : `${itens.length} itens`;
}

function filtra(cat) {
  filtro = cat;
  document.querySelectorAll('[data-filtro]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === cat)));
  desenhaProdutos();
  window.ScrollTrigger?.refresh();
}

export function initLista() {
  $('#produtos').addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    const id = b.closest('.prod').dataset.id;
    qtd.set(id, Math.min(99, Math.max(0, (qtd.get(id) || 0) + Number(b.dataset.d))));
    atualiza();
  });
  document.querySelectorAll('[data-filtro]').forEach((b) => b.addEventListener('click', () => filtra(b.dataset.filtro)));
  // cada saco leva para a lista já filtrada
  document.querySelectorAll('[data-saco]').forEach((a) => a.addEventListener('click', () => filtra(a.dataset.saco)));
  $('#kit').addEventListener('click', () => {
    Object.entries(KIT_PINTINHO).forEach(([id, n]) => qtd.set(id, Math.max(n, qtd.get(id) || 0)));
    filtra('aves');
  });
  $('#limpar').addEventListener('click', () => {
    qtd.clear();
    atualiza();
  });
  desenhaProdutos();
}
