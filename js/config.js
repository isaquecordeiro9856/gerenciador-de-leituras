// Configuração central da aplicação (Entrega 3).
// O JSON Server roda no computador de quem usa o site, em localhost:3000 (npm run api).

export const API_BASE = 'http://localhost:3000';

// Login fica fora do escopo mínimo desta entrega: a estante usa um usuário de demonstração.
export const USUARIO_ID = 1;

export const GOOGLE_BOOKS_URL = 'https://www.googleapis.com/books/v1/volumes';

// Chaves do Web Storage (ID 14). Nunca guardar senha aqui.
export const CHAVES_STORAGE = {
  filtroStatus: 'booktracker.filters.status', // localStorage: último filtro escolhido
  ordenacao: 'booktracker.sort', // localStorage: última ordenação escolhida
  avisoPendente: 'booktracker.flash', // sessionStorage: aviso da página anterior
};

// Valores aceitos para as preferências salvas (ID 14): o que não estiver aqui volta ao padrão.
export const FILTROS_STATUS = ['todos', 'quero-ler', 'lendo', 'lido'];
export const ORDENACOES = ['recentes', 'az'];
