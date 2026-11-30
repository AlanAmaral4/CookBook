# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Livro de receitas em JavaScript puro: front-end estático (Bootstrap 5 + Bootstrap Icons + Axios via CDN,
sem build) que consome a CookBook API (Spring Boot + Kotlin, repositório `API-REST-CookBook`). Não há
bundler, linter nem testes configurados. Nomes no código (funções, variáveis, propriedades, ids do HTML,
variáveis do CSS) estão em inglês; textos da tela continuam em português.

## Como rodar

- A API precisa estar no ar em `http://localhost:8080` (URL em `js/config.js`, `BASE_URL`).
- O front precisa ser servido pelo Live Server em `http://127.0.0.1:5500`: é a única origem liberada no
  CORS da API (`localhost:5500` não serve), e os scripts são módulos ES, que não rodam por `file://`.
- Usuários de teste: `dev@example.com` (ADMIN) e `user@example.com` (USUARIO), senha `123456`.

## Arquitetura

Módulos ES em `js/`, carregados por `index.html` (`js/main.js` é o único ponto de entrada):

- `config.js` — `BASE_URL` da API.
- `api.js` — objeto `api` com a camada de serviço. `http = axios.create({ baseURL })` com um interceptor
  que lê `localStorage.getItem("token")` e envia `Authorization: Bearer`. `axios` é uma variável
  **global** vinda do CDN. As receitas usam os mesmos nomes do JSON da API (`title`, `type`,
  `ingredients`, `instructions`, `averageRating`, `ratingCount`). `showError` traduz `401` (remove o
  token), `403` e `404` em mensagens em português. A busca (`searchRecipes`) filtra no navegador; a API
  não tem filtro nem paginação.
- `ui.js` — objeto `ui` que monta o DOM com `document.createElement` e `textContent` (sem `innerHTML`
  com dados). `renderRecipes(filteredRecipes = null)` marca `recipe.favorite` com `GET
  /recipes/favorites` quando há login e chama `updateSession()`. `refreshView()` redesenha a lista que
  está na tela (favoritos, busca ou todas) e é usado depois de favoritar, avaliar e excluir.
- `main.js` — controller: login, Sair, formulário de receita, busca e filtro de favoritos. O mesmo
  formulário (`#recipeForm`) cria e edita: o campo oculto `#recipeId` decide entre `api.createRecipe` e
  `api.updateRecipe(id, recipe)`. O formulário é limpo no evento `hidden.bs.modal` do `#recipeModal`.

`index.html` contém o markup estático e três modais Bootstrap: `#recipeModal` (criar/editar),
`#viewModal` (detalhes, com a nota e as estrelas para avaliar) e `#loginModal`.

## Regras da tela

- Sem login: só lista, busca e "Ver Receita". Entrar fica visível; Nova Receita, Sair, editar, excluir,
  corações, "Ver Favoritos" e as estrelas de avaliação ficam escondidos.
- Com login: editar e excluir aparecem em todos os cards; a API devolve `403` se o usuário não for o
  autor nem ADMIN. O front não sabe quem é o usuário logado (o token só traz o e-mail).
- Busca e "Ver Favoritos" se excluem: digitar desmarca o filtro; marcar o filtro limpa a busca.

## Pontos de atenção

- Os métodos de `api` tratam erros com `alert()` e devolvem `true`/`false`, `[]` ou `undefined`.
- Ingredientes são uma única string separada por vírgula, dividida com `split(",")` em
  `ui.fillViewModal`.
- O token vale 1 hora; um `401` remove o token e a tela volta para o estado sem login.
