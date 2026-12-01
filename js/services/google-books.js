// API pública Google Books por ISBN (ID 24): fetch + async/await, com erro tratado.
import { GOOGLE_BOOKS_URL } from '../config.js';

export class ErroConsultaLivro extends Error {}

// Retorna { titulo, autor, capa } ou null quando a API não encontra o ISBN.
// Lança ErroConsultaLivro para falha de rede ou de resposta HTTP.
export async function buscarLivroNoGoogleBooks(isbn) {
  const url = `${GOOGLE_BOOKS_URL}?q=isbn:${encodeURIComponent(isbn)}`;

  let resposta;
  try {
    resposta = await fetch(url);
  } catch (erro) {
    throw new ErroConsultaLivro('Sem conexão com a Google Books.');
  }

  if (!resposta.ok) {
    throw new ErroConsultaLivro(`A Google Books respondeu com status ${resposta.status}.`);
  }

  const dados = await resposta.json();
  const volume = dados.items?.[0]?.volumeInfo;
  if (!volume) {
    return null; // sem resultado: não é erro, o usuário preenche manualmente
  }

  return {
    titulo: volume.title ?? '',
    autor: (volume.authors ?? []).join(', '),
    capa: volume.imageLinks?.thumbnail?.replace(/^http:/, 'https:') ?? '',
  };
}
