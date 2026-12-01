// Camada de acesso à API fake (JSON Server): GET e POST com fetch + async/await (IDs 22 e 23).
import { API_BASE, USUARIO_ID } from '../config.js';

async function requisitar(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_BASE}${caminho}`, opcoes);
  if (!resposta.ok) {
    throw new Error(`O JSON Server respondeu com status ${resposta.status}.`);
  }
  return resposta.json();
}

// GET: livros do usuário (ID 23)
export function listarLivros() {
  return requisitar(`/livros?usuario_id=${USUARIO_ID}`);
}

// GET com filtro: verifica ISBN repetido antes de salvar
export function buscarLivrosPorIsbn(isbn) {
  return requisitar(`/livros?usuario_id=${USUARIO_ID}&isbn=${encodeURIComponent(isbn)}`);
}

// POST: grava o livro no JSON Server (ID 22)
export function criarLivro(livro) {
  return requisitar('/livros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(livro),
  });
}
