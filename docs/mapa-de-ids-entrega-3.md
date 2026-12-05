# Mapa de IDs — Entrega 3 (O Motor)

Links apontam para as linhas do código na tag [`entrega-3`](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/tree/entrega-3). Os números de linha foram conferidos com `git grep -n` sobre o commit `74aa837`, que é o código desta entrega.

Base dos links: `https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/`

| ID | Requisito (README) | Onde está no código | Verificação | Situação |
|---|---|---|---|---|
| 11 | Validação HTML nativa com mensagens | [livro-form.html L70, L89, L96, L112](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/livro-form.html#L70); [js/pages/livro-form.js L27-L40 (mensagens), L42-L61 (mensagem e erro por campo), L70-L82, L162-L176 (submit)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L27-L40) | Envio vazio: 4 campos marcados, mensagens em português, foco no ISBN, nenhum POST | Concluído |
| 12 | Regex para validações customizadas | [js/utils/validacao.js L4 (ISBN), L7 (ano), L10-L24](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/utils/validacao.js#L4-L24); [livro-form.html L70, L105 (pattern)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/livro-form.html#L105); [livro-form.js L64-L67, L126](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L64-L67) | ISBN repetido bloqueado com mensagem; ano limitado a quatro dígitos | Concluído |
| 13 | Select, radio e checkbox | [livro-form.html L112-L117 (select status), L122-L138 (radio formato), L140-L143 (checkbox favorito)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/livro-form.html#L112-L143); [livro-form.js L190, L200](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L190-L200) | Livro salvo com `status_leitura`, `formato` e `favorito` lidos desses campos | Concluído |
| 14 | Web Storage (localStorage e sessionStorage) | [js/utils/armazenamento.js L4-L43](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/utils/armazenamento.js#L4-L43); [js/config.js L12-L16 (chaves)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/config.js#L12-L16); [js/pages/estante.js L25-L26 (restaura), L124 e L132 (grava)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/estante.js#L25-L26) | Após recarregar, o filtro e a ordenação voltaram como estavam; aviso do cadastro aparece uma vez; valor salvo fora da lista (ex.: `"xyz"`) volta ao padrão em vez de esvaziar a grade (`lerEscolha`, armazenamento.js L47-L50) | Concluído |
| 17 | README padronizado com checklist preenchido | [README.md, seção "Checklist"](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/README.md) | Estado atual, instruções `npm run api` e escopo atualizados | Concluído |
| 18 | Estrutura modular | [js/ (config, utils, services, pages)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/tree/entrega-3/js); [imports em estante.js L4-L6](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/estante.js#L4-L6) e [livro-form.js L4-L8](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L4-L8); módulos em [index.html L141](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/index.html#L141) e [livro-form.html L173](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/livro-form.html#L173) | Cada página importa só o que usa | Concluído |
| 20 | jQuery para DOM, eventos e animações | [estante.js L118 (fadeIn), L122-L126 (filtros), L128 (busca), L130-L134 (ordenação), L157 (slideDown)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/estante.js#L118-L157); [livro-form.js L88-L114 (avisos e capa com slide e fade)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L88-L114); jQuery em [index.html L138](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/index.html#L138) e [livro-form.html L170](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/livro-form.html#L170) | Filtros, busca e ordenação testados no navegador | Concluído |
| 21 | Plugin jQuery (Mask) | [livro-form.js L85 (`$(campoAno).mask('0000')`)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L85); [livro-form.html L171 (CDN)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/livro-form.html#L171) | Digitado "a1b2c3d45", o campo ficou com "1234" | Concluído |
| 22 | POST assíncrono no JSON Server | [json-server.js L23-L29 (criarLivro, POST)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/services/json-server.js#L23-L29); [livro-form.js L181 (checagem de ISBN), L191-L203 (envio)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L181-L203) | Livro gravado em `db.json` via `npm run api`; segundo envio com o mesmo ISBN bloqueado | Concluído |
| 23 | GET assíncrono para exibir dados | [json-server.js L13-L15 (listarLivros)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/services/json-server.js#L13-L15); [estante.js L29-L72 (criarCard com createElement), L104-L119 (desenharGrade), L136-L150 (carregarEstante)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/estante.js#L29-L72) | Cards vieram do GET; sem JSON Server, aparece a mensagem `#erro-api` | Concluído |
| 24 | API pública (Google Books) com erros tratados | [google-books.js L4-L33](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/services/google-books.js#L4-L33); [livro-form.js L124-L159 (loading, sem resultado, erro)](https://github.com/isaquecordeiro9856/gerenciador-de-leituras/blob/entrega-3/js/pages/livro-form.js#L124-L159) | Erro tratado e testado. **Sucesso com dados reais não verificado**: a API retornou limite de cota (HTTP 429) | **Pendente** (não marcado no README) |

## Fora desta entrega

- **ID 19 (ESLint e Prettier):** não configurado.
- **Login, cadastro de conta, detalhes do livro, avaliações e edição:** não implementados (ver escopo no README).

## Como conferir

```powershell
git clone https://github.com/isaquecordeiro9856/gerenciador-de-leituras.git
cd gerenciador-de-leituras
git checkout entrega-3
npm install
npm run api
```

Depois abra `index.html` com o Live Server.
