# Roteiro de defesa — Entrega 3 (O Motor)

Roteiro de texto para o vídeo e a defesa. **Fale com suas próprias palavras**: estas respostas são um guia para você entender o código, não um texto para decorar ou ler.

O vídeo tem duas partes:

1. **Demonstração do site** (publicado no GitHub Pages).
2. **Defesa dos IDs**: para cada ID, quatro perguntas e a resposta apontando para o código.

Antes de gravar, rode `npm run api` para o JSON Server ficar no ar em `localhost:3000`.

**Atenção:** a demonstração é gravada no site publicado (GitHub Pages) com o JSON Server ligado no seu computador: o site publicado lista e cadastra normalmente (testado em 05/12/2026, GET e POST). Na primeira vez o navegador pode pedir permissão de acesso à rede local; permita. Em outro computador, sem o JSON Server, a estante mostra a mensagem de erro, e isso é esperado. O site local, aberto pelo Live Server, serve de plano B.

---

## Parte 1 — Demonstração (roteiro de cena)

1. Abrir a estante: mostrar a lista vinda do JSON Server e o contador de cada filtro.
2. Clicar em "Lendo" e recarregar a página: o filtro continua selecionado (localStorage).
3. Digitar "martin" na busca e mostrar o resultado; trocar a ordenação para "Título A–Z".
4. Clicar em "Adicionar livro" e enviar o formulário vazio: mostrar as mensagens de erro e o foco no ISBN.
5. Digitar um ISBN já cadastrado: mostrar a mensagem de ISBN repetido.
6. Digitar o ano com letras: mostrar que a máscara aceita só quatro dígitos.
7. Preencher um livro novo e salvar: mostrar o redirecionamento e o aviso de sucesso na estante.
8. Parar o `npm run api` e recarregar a estante: mostrar a mensagem de erro (sem tela em branco). Subir o servidor de novo.
9. Na busca por ISBN, mostrar o carregamento e o resultado (ou a mensagem de limite da Google Books, se o limite diário tiver sido atingido).

---

## Parte 2 — Defesa dos IDs

### ID 11 — Validação HTML nativa

Arquivos: `livro-form.html` (atributos `required`, `minlength`, `maxlength`) e `js/pages/livro-form.js` (mensagens em português, linhas 27–61).

1. **Quais atributos nativos você usou e por quê?** `required`, `minlength` e `maxlength` nos campos de título, autor e ISBN; o `status` tem `required` e opção vazia desabilitada.
2. **Por que `novalidate` no formulário?** Para o JavaScript mostrar as mensagens em português no lugar dos balões do navegador, e controlar o foco.
3. **Como a mensagem de erro aparece?** `atualizarErro` troca a classe `is-invalid`, define o texto do `invalid-feedback` com `textContent` e marca `aria-invalid`.
4. **Quando a validação acontece?** Ao sair do campo (`blur`) e, depois do primeiro erro, a cada digitação; no envio, todos os campos são validados de novo.

### ID 12 — Expressões regulares

Arquivos: `js/utils/validacao.js` (linhas 4–24), `livro-form.html` (pattern do ano, linha 105).

1. **Qual é a regex do ISBN e o que ela aceita?** `^(?:\d{10}|\d{13})$`, aplicada depois de remover espaços e hífens (`normalizarIsbn`).
2. **Por que repetir a validação no HTML e no JavaScript?** O `pattern` do HTML cobre o formato básico com espaços e hífens; a regex em JS valida o número final e alimenta `setCustomValidity`.
3. **Como o ano é validado?** `^\d{4}$` mais a faixa entre 1450 e o ano atual (`anoValido`).
4. **Qual regex é usada na busca do ISBN antes da chamada à API?** A mesma `REGEX_ISBN` (livro-form.js, linha 126): sem isso, a API não seria chamada com um valor inválido.

### ID 13 — Select, radio e checkbox

Arquivos: `livro-form.html` (linhas 112–143) e `js/pages/livro-form.js` (linhas 190 e 200).

1. **Onde estão os três tipos de campo?** `select` de status (linha 112), `radio` de formato (linhas 122–138) e `checkbox` de favorito (linha 141).
2. **Como o valor do radio é lido?** `document.querySelector('input[name="formato"]:checked')`, com `fisico` como padrão.
3. **Como o checkbox vira dado?** Com `campoFavorito.checked`, que é um booleano gravado no JSON.
4. **Por que o status tem a opção vazia desabilitada?** Para o usuário ser obrigado a escolher um status; `required` impede enviar sem escolha.

### ID 14 — Web Storage

Arquivos: `js/utils/armazenamento.js`, `js/config.js` (linhas 12–16), `js/pages/estante.js` (linhas 25–26, 124, 132).

1. **O que fica no localStorage e o que fica no sessionStorage?** Filtro e ordenação ficam no `localStorage` (persistem entre visitas). O aviso do cadastro fica no `sessionStorage` e é removido depois de exibido.
2. **Por que `try/catch` em volta de cada acesso?** O navegador pode bloquear o armazenamento (janela privada ou dados bloqueados). Nesse caso a página usa o valor padrão e continua funcionando.
3. **O que acontece com um valor inválido salvo no localStorage?** Há duas camadas. Se o texto não é JSON, o `JSON.parse` dentro do `try` falha e a página usa o padrão. Se é JSON válido mas fora da lista (ex.: `"xyz"`), `lerEscolha` (armazenamento.js) confere a lista permitida (`FILTROS_STATUS` e `ORDENACOES`, em config.js) e volta ao padrão. Sem essa conferência, a grade ficaria vazia.
4. **Por que não guardar a senha no Web Storage?** Dado sensível ficaria legível no navegador. (Nesta entrega não há login; o usuário é fixo, em `config.js`.)

### ID 17 — README padronizado

Arquivo: `README.md`.

1. **O que o README descreve hoje?** Estado atual (Entrega 3), instruções de execução com `npm run api`, organização do projeto e escopo.
2. **Por que o checklist tem ID 19 e ID 24 sem marcar?** O ID 19 (ESLint e Prettier) não foi feito. O ID 24 tem o erro tratado testado, mas o sucesso com dados reais não foi verificado, por causa do limite da Google Books.
3. **Onde está o que não foi feito?** Na seção "Escopo da Entrega 3".
4. **Como outra pessoa roda o projeto?** `npm install`, `npm run api` e abrir `index.html` com o Live Server.

### ID 18 — Estrutura modular

Arquivos: pasta `js/` (`config.js`, `utils/`, `services/`, `pages/`).

1. **Qual a responsabilidade de cada pasta?** `utils/` tem funções puras (validação e `localStorage`); `services/` faz as chamadas HTTP; `pages/` conecta a interface aos serviços e utilitários.
2. **Por que o `index.html` usa `type="module"`?** Para importar só o que a página usa e evitar variáveis globais.
3. **Onde ficam as configurações?** Em `js/config.js`: URL da API, usuário fixo de demonstração e chaves do Web Storage.
4. **Como uma mudança fica isolada?** Trocar a URL da API muda só `config.js`; trocar a Google Books muda só `services/google-books.js`.

### ID 20 — jQuery (DOM, eventos e animações)

Arquivos: `js/pages/estante.js` (linhas 118, 122–134, 157) e `js/pages/livro-form.js` (linhas 88–114).

1. **Quais partes da página usam jQuery?** Eventos dos filtros (`.on('click')`), da busca e da ordenação; animações `fadeIn` da grade e `slideDown`/`slideUp` dos avisos; `.text()` nos avisos.
2. **Por que `.text()` e não `.html()` nos avisos?** Para não interpretar HTML vindo da API como código.
3. **O que faz o `fadeIn` da grade?** Cada atualização da lista esconde a grade e mostra de novo com `$(grade).hide().fadeIn(300)`.
4. **Como o jQuery entra na página?** Pelo CDN (`code.jquery.com`), antes do módulo, no `index.html` (linha 138) e no `livro-form.html` (linha 170).

### ID 21 — Plugin jQuery (Mask)

Arquivos: `js/pages/livro-form.js` (linha 85) e `livro-form.html` (linha 171).

1. **Qual plugin e para quê?** jQuery Mask 1.14.16, para o campo de ano aceitar só quatro dígitos.
2. **Como ele é ligado?** `$(campoAno).mask('0000')`.
3. **A máscara substitui a validação?** Não. Ela limita a digitação; a regex `^\d{4}$` continua valendo no envio.
4. **Por que ele vem do cdnjs e não do npm?** Para a página funcionar com o Live Server e sem passo de build.

### ID 22 — POST no JSON Server

Arquivos: `js/services/json-server.js` (linhas 23–29) e `js/pages/livro-form.js` (linhas 181–203).

1. **Como o envio é feito?** `criarLivro` faz `fetch` com `method: 'POST'`, cabeçalho `Content-Type: application/json` e corpo em JSON (`JSON.stringify`).
2. **Como o ISBN repetido é evitado?** Antes do POST, `buscarLivrosPorIsbn` faz um GET com `?isbn=` e bloqueia o envio se já existir registro.
3. **O que acontece se o servidor estiver fora?** `requisitar` lança um erro, e a página mostra o aviso e mantém os campos preenchidos.
4. **Onde o registro fica?** No `db.json`, na chave `livros`, criado pelo JSON Server com `id` automático.

### ID 23 — GET para exibir dados

Arquivos: `js/services/json-server.js` (linhas 13–15), `js/pages/estante.js` (linhas 29–72, 104–119, 136–150).

1. **Como a lista é carregada?** `carregarEstante` chama `listarLivros()` com `await` e monta os cards com `criarCard`.
2. **Por que `createElement` e `textContent` e não `innerHTML`?** Os dados vêm da API. Com `textContent`, um título com HTML aparece como texto, sem executar nada.
3. **Como os filtros funcionam sem nova chamada à API?** `livrosVisiveis` filtra e ordena a lista que já está em memória.
4. **O que a página mostra enquanto carrega e se der erro?** O spinner `#carregando`, e no erro o alerta `#erro-api`.

### ID 24 — API pública (Google Books)

Arquivos: `js/services/google-books.js` (linhas 4–33) e `js/pages/livro-form.js` (linhas 124–159).

1. **Qual endpoint e qual parâmetro?** `volumes?q=isbn:{isbn}`, com `fetch` e `async/await`.
2. **Os três casos tratados?** Carregando (spinner e botão desabilitado), sem resultado (`null`, mensagem para preencher manualmente) e erro (rede ou HTTP, com aviso e campos preservados).
3. **O que não foi verificado?** O sucesso com dados reais: a Google Books retornou limite de cota (HTTP 429) durante os testes. O erro foi testado; o caminho de sucesso não pôde ser testado ao vivo.
4. **Por que não há chave de API?** A consulta é anônima. Com chave, o limite seria maior; isso fica como melhoria, fora desta entrega.

---

## Fora desta entrega

- ID 19 (ESLint e Prettier) não foi configurado.
- Login, cadastro de conta, detalhes, avaliações e edição não foram implementados.
