// Leitura e escrita no Web Storage (ID 14), com JSON.stringify/JSON.parse e tratamento de erro.
import { CHAVES_STORAGE } from '../config.js';

export function lerPreferencia(chave, padrao) {
  try {
    const bruto = localStorage.getItem(chave);
    return bruto === null ? padrao : JSON.parse(bruto);
  } catch (erro) {
    // Valor corrompido ou storage bloqueado: usa o padrão em vez de quebrar a página
    console.warn(`Não foi possível ler ${chave}:`, erro);
    return padrao;
  }
}

export function salvarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (erro) {
    console.warn(`Não foi possível gravar ${chave}:`, erro);
    return false;
  }
}

// Aviso de uma página para outra (ex.: "livro salvo"), lido uma única vez.
export function gravarAvisoPendente(mensagem) {
  try {
    sessionStorage.setItem(CHAVES_STORAGE.avisoPendente, JSON.stringify(mensagem));
  } catch (erro) {
    console.warn('Não foi possível gravar o aviso:', erro);
  }
}

export function lerAvisoPendente() {
  try {
    const bruto = sessionStorage.getItem(CHAVES_STORAGE.avisoPendente);
    sessionStorage.removeItem(CHAVES_STORAGE.avisoPendente);
    return bruto === null ? null : JSON.parse(bruto);
  } catch (erro) {
    console.warn('Não foi possível ler o aviso:', erro);
    return null;
  }
}

// Lê uma escolha salva e só aceita um dos valores permitidos (ID 14). JSON válido não basta:
// um valor como "xyz" ou 42 seria lido sem erro e esvaziaria a grade.
export function lerEscolha(chave, opcoesValidas, padrao) {
  const valor = lerPreferencia(chave, padrao);
  return opcoesValidas.includes(valor) ? valor : padrao;
}
