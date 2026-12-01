// Regras de validação com expressões regulares (ID 12).

// ISBN-10 ou ISBN-13: exatamente 10 ou 13 dígitos, sem espaços nem hífens.
export const REGEX_ISBN = /^(?:\d{10}|\d{13})$/;

// Ano de publicação: quatro dígitos.
export const REGEX_ANO = /^\d{4}$/;

// Remove espaços e hífens digitados pelo usuário antes de validar.
export function normalizarIsbn(texto) {
  return texto.replace(/[\s-]/g, '');
}

export function isbnValido(texto) {
  return REGEX_ISBN.test(normalizarIsbn(texto));
}

export function anoValido(texto) {
  if (!REGEX_ANO.test(texto)) {
    return false;
  }
  const ano = Number(texto);
  return ano >= 1450 && ano <= new Date().getFullYear();
}
