// Página Adicionar livro (livro-form.html): validação nativa + regex, jQuery (máscara do ano e feedback),
// consulta à Google Books por ISBN e gravação no JSON Server.
/* global $ */
import { criarLivro, buscarLivrosPorIsbn } from '../services/json-server.js';
import { buscarLivroNoGoogleBooks } from '../services/google-books.js';
import { normalizarIsbn, isbnValido, anoValido, REGEX_ISBN } from '../utils/validacao.js';
import { gravarAvisoPendente } from '../utils/armazenamento.js';
import { USUARIO_ID } from '../config.js';

const form = document.querySelector('#form-livro');
const campoIsbn = document.querySelector('#isbn');
const campoTitulo = document.querySelector('#titulo');
const campoAutor = document.querySelector('#autor');
const campoAno = document.querySelector('#ano');
const campoStatus = document.querySelector('#status');
const campoFavorito = document.querySelector('#favorito');
const botaoBuscar = document.querySelector('#buscar-isbn');
const botaoSalvar = document.querySelector('#salvar-livro');
const avisoBusca = document.querySelector('#aviso-busca');
const avisoForm = document.querySelector('#aviso-form');
const imagemCapa = document.querySelector('#capa-livro');
const spinnerBusca = document.querySelector('#spinner-busca');

let capaUrl = '';

// Mensagens de validação em português (ID 11). O texto aparece abaixo de cada campo.
const MENSAGENS_CAMPO = {
  isbn: {
    valueMissing: 'Informe o ISBN.',
    patternMismatch: 'O ISBN deve ter 10 ou 13 dígitos (espaços e hífens são ignorados).',
    customError: 'Confira o ISBN: 10 ou 13 dígitos.',
  },
  titulo: { valueMissing: 'Informe o título do livro.', tooShort: 'O título precisa de pelo menos 2 caracteres.' },
  autor: { valueMissing: 'Informe o autor ou os autores.', tooShort: 'Informe pelo menos 3 caracteres.' },
  status: { valueMissing: 'Escolha um status de leitura.' },
  ano: {
    patternMismatch: 'Use quatro dígitos, por exemplo 2020.',
    customError: 'O ano deve estar entre 1450 e o ano atual.',
  },
};

function mensagemDoCampo(campo) {
  const mensagens = MENSAGENS_CAMPO[campo.id] ?? {};
  const validade = campo.validity;
  if (validade.valueMissing) return mensagens.valueMissing ?? 'Campo obrigatório.';
  if (validade.patternMismatch) return mensagens.patternMismatch ?? 'Formato inválido.';
  if (validade.tooShort) return mensagens.tooShort ?? 'Texto curto demais.';
  if (validade.customError) return campo.validationMessage || mensagens.customError;
  return campo.validationMessage;
}

// Mostra ou limpa o erro de um campo (classe is-invalid e texto de feedback).
function atualizarErro(campo) {
  const feedback = document.querySelector(`#erro-${campo.id}`);
  const mensagem = campo.checkValidity() ? '' : mensagemDoCampo(campo);
  campo.classList.toggle('is-invalid', Boolean(mensagem));
  campo.setAttribute('aria-invalid', String(Boolean(mensagem)));
  feedback.textContent = mensagem;
  feedback.classList.toggle('d-block', Boolean(mensagem));
  return !mensagem;
}

// Regras que o HTML não cobre sozinho: ISBN (regex, ID 12) e faixa do ano.
function aplicarRegrasExtras() {
  campoIsbn.setCustomValidity(!campoIsbn.value || isbnValido(campoIsbn.value) ? '' : 'Confira o ISBN: 10 ou 13 dígitos.');
  campoAno.setCustomValidity(!campoAno.value || anoValido(campoAno.value) ? '' : 'O ano deve estar entre 1450 e o ano atual.');
}

// Validação ao sair do campo e, depois do primeiro erro, ao digitar
for (const campo of [campoIsbn, campoTitulo, campoAutor, campoAno, campoStatus]) {
  campo.addEventListener('blur', () => {
    aplicarRegrasExtras();
    atualizarErro(campo);
    campo.dataset.tocado = 'sim';
  });
  campo.addEventListener('input', () => {
    aplicarRegrasExtras();
    if (campo.dataset.tocado) {
      atualizarErro(campo);
    }
  });
}

// jQuery Mask Plugin (ID 21): o ano aceita apenas quatro dígitos
$(campoAno).mask('0000');

// jQuery (ID 20): aviso com animação; o texto é trocado com .text()
function mostrarAviso(elemento, texto, tipo) {
  $(elemento)
    .removeClass('alert-success alert-danger alert-warning d-none')
    .addClass(`alert-${tipo}`)
    .text(texto)
    .stop(true, true)
    .hide()
    .slideDown(200);
}

function ocultarAviso(elemento) {
  $(elemento)
    .stop(true, true)
    .slideUp(150, () => {
      $(elemento).addClass('d-none');
    });
}

function atualizarCapa(url) {
  capaUrl = url;
  $(imagemCapa)
    .stop(true, true)
    .fadeOut(120, () => {
      imagemCapa.src = url || 'assets/images/livro-capa.svg';
      imagemCapa.alt = url ? 'Capa do livro encontrada na Google Books' : 'Capa ainda não disponível';
      $(imagemCapa).fadeIn(250);
    });
}

function definirCarregando(ativo) {
  botaoBuscar.disabled = ativo;
  botaoBuscar.setAttribute('aria-busy', String(ativo));
  spinnerBusca.classList.toggle('d-none', !ativo);
}

// Consulta à Google Books (ID 24): loading, sem resultado, erro de rede e fallback manual
botaoBuscar.addEventListener('click', async () => {
  const isbn = normalizarIsbn(campoIsbn.value);
  if (!REGEX_ISBN.test(isbn)) {
    campoIsbn.dataset.tocado = 'sim';
    atualizarErro(campoIsbn);
    campoIsbn.focus();
    mostrarAviso(avisoBusca, 'Digite um ISBN de 10 ou 13 dígitos antes de buscar.', 'warning');
    return;
  }

  definirCarregando(true);
  ocultarAviso(avisoBusca);
  try {
    const livro = await buscarLivroNoGoogleBooks(isbn);
    if (!livro) {
      mostrarAviso(avisoBusca, 'Nenhum livro encontrado para este ISBN. Preencha os dados manualmente.', 'warning');
      return;
    }
    // Dados vindos da API ficam editáveis antes de salvar
    campoTitulo.value = livro.titulo;
    campoAutor.value = livro.autor;
    atualizarCapa(livro.capa);
    [campoTitulo, campoAutor].forEach((campo) => atualizarErro(campo));
    mostrarAviso(avisoBusca, 'Dados encontrados na Google Books. Confira antes de salvar.', 'success');
  } catch (erro) {
    console.error('Falha na consulta do ISBN:', erro);
    // Não apaga o que o usuário já digitou
    mostrarAviso(
      avisoBusca,
      'Não foi possível consultar a Google Books agora. Seus campos continuam editáveis: preencha manualmente.',
      'danger'
    );
  } finally {
    definirCarregando(false);
  }
});

// Gravação (ID 22): valida tudo, confere ISBN repetido e envia o POST ao JSON Server
form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  campoIsbn.value = normalizarIsbn(campoIsbn.value);
  aplicarRegrasExtras();

  const campos = [campoIsbn, campoTitulo, campoAutor, campoAno, campoStatus];
  campos.forEach((campo) => {
    campo.dataset.tocado = 'sim';
  });
  const todosValidos = campos.map((campo) => atualizarErro(campo)).every(Boolean);
  if (!todosValidos) {
    campos.find((campo) => !campo.checkValidity())?.focus();
    mostrarAviso(avisoForm, 'Corrija os campos destacados antes de salvar.', 'danger');
    return;
  }

  botaoSalvar.disabled = true;
  ocultarAviso(avisoForm);
  try {
    const repetidos = await buscarLivrosPorIsbn(campoIsbn.value);
    if (repetidos.length > 0) {
      campoIsbn.setCustomValidity('Este ISBN já está na sua estante.');
      atualizarErro(campoIsbn);
      campoIsbn.focus();
      return;
    }

    const agora = new Date().toISOString();
    const formato = document.querySelector('input[name="formato"]:checked')?.value ?? 'fisico';
    await criarLivro({
      usuario_id: USUARIO_ID,
      isbn: campoIsbn.value,
      titulo: campoTitulo.value.trim(),
      autor: campoAutor.value.trim(),
      ano: campoAno.value ? Number(campoAno.value) : null,
      capa_url: capaUrl,
      status_leitura: campoStatus.value,
      formato,
      favorito: campoFavorito.checked,
      data_criacao: agora,
      data_atualizacao: agora,
    });

    gravarAvisoPendente(`"${campoTitulo.value.trim()}" foi adicionado à sua estante.`);
    window.location.href = 'index.html';
  } catch (erro) {
    console.error('Falha ao salvar o livro:', erro);
    // Os campos continuam preenchidos para o usuário tentar de novo
    mostrarAviso(
      avisoForm,
      'Não foi possível salvar agora. Confirme se o JSON Server está rodando (npm run api) e tente de novo.',
      'danger'
    );
  } finally {
    botaoSalvar.disabled = false;
  }
});
