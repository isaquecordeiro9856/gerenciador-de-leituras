// Página Minha estante (index.html): GET no JSON Server (ID 23), cards montados a partir da resposta,
// filtros e ordenação guardados no localStorage (ID 14) e jQuery nas animações e eventos (ID 20).
/* global $ */
import { listarLivros } from '../services/json-server.js';
import { lerEscolha, salvarPreferencia, lerAvisoPendente } from '../utils/armazenamento.js';
import { CHAVES_STORAGE, FILTROS_STATUS, ORDENACOES } from '../config.js';

const grade = document.querySelector('#grade-livros');
const carregando = document.querySelector('#carregando');
const erroApi = document.querySelector('#erro-api');
const estadoVazio = document.querySelector('#estado-vazio');
const campoBusca = document.querySelector('#busca');
const campoOrdenacao = document.querySelector('#ordenacao');
const avisoGlobal = document.querySelector('#aviso-global');
const botoesFiltro = Array.from(document.querySelectorAll('.filter-pill'));

const ROTULOS_STATUS = {
  'quero-ler': 'Quero ler',
  lendo: 'Lendo',
  lido: 'Lido',
};

let livros = [];
// Preferências restauradas do localStorage (ID 14); valores inválidos caem no padrão
let filtroStatus = lerEscolha(CHAVES_STORAGE.filtroStatus, FILTROS_STATUS, 'todos');
let ordenacao = lerEscolha(CHAVES_STORAGE.ordenacao, ORDENACOES, 'recentes');

// Monta um card com createElement e textContent (nunca innerHTML com dados vindos da API)
function criarCard(livro) {
  const coluna = document.createElement('div');
  coluna.className = 'col';

  const artigo = document.createElement('article');
  artigo.className = 'card book-card h-100 flex-row flex-sm-column';

  const capa = document.createElement('div');
  capa.className = 'book-cover position-relative';
  const imagem = document.createElement('img');
  imagem.className = 'card-img-top';
  imagem.src = livro.capa_url || 'assets/images/livro-capa.svg';
  imagem.alt = livro.capa_url ? `Capa do livro ${livro.titulo}` : 'Capa ainda não disponível';
  imagem.loading = 'lazy';
  capa.append(imagem);

  const selo = document.createElement('span');
  selo.className = `badge badge-status badge-${livro.status_leitura} position-absolute top-0 start-0 m-2`;
  selo.textContent = ROTULOS_STATUS[livro.status_leitura] ?? livro.status_leitura;
  capa.append(selo);

  const corpo = document.createElement('div');
  corpo.className = 'card-body d-flex flex-column gap-1';

  const titulo = document.createElement('h2');
  titulo.className = 'card-title font-serif-bt fs-5 mb-0 book-title';
  titulo.textContent = livro.titulo;

  const autor = document.createElement('p');
  autor.className = 'card-subtitle text-secondary small mb-1';
  autor.textContent = livro.autor;

  const detalhes = document.createElement('p');
  detalhes.className = 'small text-secondary mb-0';
  const partes = [`ISBN ${livro.isbn}`];
  if (livro.ano) partes.push(String(livro.ano));
  if (livro.favorito) partes.push('Favorito');
  detalhes.textContent = partes.join(' · ');

  corpo.append(titulo, autor, detalhes);
  artigo.append(capa, corpo);
  coluna.append(artigo);
  return coluna;
}

// Aplica busca, filtro de status e ordenação sobre a lista carregada
function livrosVisiveis() {
  const termo = campoBusca.value.trim().toLowerCase();
  const filtrados = livros.filter((livro) => {
    const combinaStatus = filtroStatus === 'todos' || livro.status_leitura === filtroStatus;
    const combinaTexto =
      !termo ||
      [livro.titulo, livro.autor, livro.isbn].some((valor) => String(valor).toLowerCase().includes(termo));
    return combinaStatus && combinaTexto;
  });

  if (ordenacao === 'az') {
    return filtrados.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
  }
  return filtrados.sort((a, b) => String(b.data_criacao).localeCompare(String(a.data_criacao)));
}

// Contagens nos botões de filtro (Todos, Quero ler, Lendo, Lido)
function atualizarContagens() {
  botoesFiltro.forEach((botao) => {
    const status = botao.dataset.status;
    const total = status === 'todos' ? livros.length : livros.filter((livro) => livro.status_leitura === status).length;
    const rotulo = status === 'todos' ? 'Todos' : ROTULOS_STATUS[status];
    botao.textContent = `${rotulo} (${total})`;
    const ativo = status === filtroStatus;
    botao.classList.toggle('active', ativo);
    botao.setAttribute('aria-pressed', String(ativo));
  });
}

function desenharGrade() {
  const visiveis = livrosVisiveis();
  grade.replaceChildren(...visiveis.map(criarCard));
  atualizarContagens();

  // Estado vazio: nenhum livro cadastrado (ou nenhum resultado para o filtro escolhido)
  estadoVazio.classList.toggle('d-none', visiveis.length > 0);
  if (livros.length === 0) {
    estadoVazio.querySelector('h2').textContent = 'Sua estante ainda está vazia';
  } else if (visiveis.length === 0) {
    estadoVazio.querySelector('h2').textContent = 'Nenhum livro com esse filtro';
  }

  // jQuery (ID 20): a grade aparece com fadeIn depois de cada atualização
  $(grade).hide().fadeIn(300);
}

// Eventos (jQuery): filtros, busca e ordenação
$(botoesFiltro).on('click', function () {
  filtroStatus = this.dataset.status;
  salvarPreferencia(CHAVES_STORAGE.filtroStatus, filtroStatus);
  desenharGrade();
});

$(campoBusca).on('input', () => desenharGrade());

$(campoOrdenacao).on('change', function () {
  ordenacao = this.value;
  salvarPreferencia(CHAVES_STORAGE.ordenacao, ordenacao);
  desenharGrade();
});

async function carregarEstante() {
  carregando.classList.remove('d-none');
  erroApi.classList.add('d-none');
  try {
    livros = await listarLivros();
    desenharGrade();
  } catch (erro) {
    console.error('Falha ao carregar a estante:', erro);
    erroApi.classList.remove('d-none');
    grade.replaceChildren();
    estadoVazio.classList.add('d-none');
  } finally {
    carregando.classList.add('d-none');
  }
}

// Ao abrir a página: restaura preferências, mostra o aviso da página anterior e carrega os livros
campoOrdenacao.value = ordenacao;
const aviso = lerAvisoPendente();
if (aviso) {
  avisoGlobal.textContent = aviso;
  $(avisoGlobal).hide().slideDown(200);
  avisoGlobal.classList.remove('d-none');
}
carregarEstante();
