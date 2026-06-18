# Sessão de Conversação com IA — Demonstrador de Expressões Regulares

> **Data:** 18 de junho de 2026  
> **Modelo:** Claude Sonnet 4.6 (claude-sonnet-4-6)  
> **Projeto:** Linguagens Formais — Expressões Regulares

---

## Prompt do Usuário

> Crie um web app que demonstre o funcionamento de expressões regulares. O código do web app deve ser distribuído em um repositório do Github e deve conter um arquivo markdown com todo o teor da sessão de conversação com a IA. A resposta da atividade deve ser a URL do Github ou a URL de acesso ao web app diretamente.
>
> Aplique separação de responsabilidades, aplique uma estrutura simples. Componentize os elementos. Faça em vite e se precisar de um backend, aplique tudo dentro do mesmo repositório de modo separado.

---

## Resposta da IA

### Planejamento

O assistente planejou uma aplicação **Vite + React** com as seguintes características:

- **Sem backend** — toda a lógica de regex é executada no browser com a API nativa do JavaScript (`RegExp`).
- **Separação de responsabilidades** via componentes isolados e um hook customizado.
- **Estrutura simples e direta**, sem abstrações desnecessárias.

### Estrutura de Arquivos Criada

```
regex-demonstrator/
├── index.html
├── package.json
├── vite.config.js
├── CONVERSATION.md
└── src/
    ├── main.jsx               # Entry point React
    ├── App.jsx                # Componente raiz — orquestra estado e layout
    ├── hooks/
    │   └── useRegex.js        # Hook: executa RegExp, retorna matches e segmentos
    ├── components/
    │   ├── RegexInput.jsx      # Campo de entrada do padrão regex
    │   ├── FlagSelector.jsx    # Botões de toggle para flags (g, i, m, s, u)
    │   ├── TextInput.jsx       # Textarea para o texto de teste
    │   ├── HighlightedText.jsx # Texto com correspondências em destaque colorido
    │   ├── MatchResults.jsx    # Lista detalhada de cada match (posição, grupos)
    │   ├── ExamplesPanel.jsx   # Painel com exemplos prontos clicáveis
    │   └── CheatSheet.jsx      # Referência rápida de tokens regex
    └── styles/
        └── global.css          # Todos os estilos (tema escuro, variáveis CSS)
```

### Decisões Técnicas

| Decisão | Justificativa |
|---|---|
| Vite + React | Build rápido, HMR, template padrão para SPAs |
| Hook `useRegex` | Isola a lógica de RegExp do DOM/UI; `useMemo` evita recomputações |
| Sem biblioteca de highlight | `String.prototype` nativo + segmentação própria é suficiente |
| CSS custom properties | Tema coeso sem dependência de Tailwind/styled-components |
| Flags como string simples | Reflete exatamente a API `new RegExp(pattern, flags)` |

### Funcionalidades do App

1. **Campo regex** com delimitadores `/padrão/flags` visuais
2. **Seletor de flags** — `g`, `i`, `m`, `s`, `u` com tooltip explicativo
3. **Textarea** de texto de teste
4. **Highlight em tempo real** — correspondências com cores distintas por ordem
5. **Detalhes de matches** — valor, posição (início–fim), grupos de captura, grupos nomeados
6. **Painel de exemplos** — E-mail, URL, CPF, CEP, palavras duplicadas, HTML tags, datas com grupos nomeados, âncoras
7. **Referência rápida** (cheat sheet) de tokens regex

### Processo de Execução

```
1. npm create vite → falhou (ECONNRESET de rede)
2. Projeto criado manualmente (package.json, vite.config.js, index.html)
3. Todos os componentes escritos individualmente
4. npm install → sucesso
5. Servidor Vite iniciado na porta 5173
6. Screenshot confirmou app funcionando com highlight de e-mails
7. Repositório criado no GitHub e código publicado
```

### Componentes — Responsabilidades

#### `useRegex.js`
Hook puro que recebe `(pattern, flags, text)` e devolve:
- `matches` — array com `{ value, index, end, groups, namedGroups }`
- `segments` — array pronto para render com `{ text, highlight, matchIndex }`
- `error` — mensagem se o padrão for inválido

#### `App.jsx`
Estado central (`pattern`, `flags`, `text`, `tab`). Não contém lógica de negócio — apenas passa props.

#### `RegexInput.jsx`
Campo estilizado com aparência `/padrão/flags`. Delega FlagSelector.

#### `FlagSelector.jsx`
5 botões toggle independentes. Manipula a string de flags diretamente.

#### `TextInput.jsx`
Textarea controlada simples.

#### `HighlightedText.jsx`
Renderiza `segments` com `<mark>` colorido por índice de match. Exibe contador.

#### `MatchResults.jsx`
Lista cada match com posição, grupos numéricos e nomeados.

#### `ExamplesPanel.jsx`
4 categorias com 9 exemplos. Um clique popula `pattern`, `flags` e `text`.

#### `CheatSheet.jsx`
20 tokens regex com descrição em português.

---

## Resultado

O web app foi publicado no GitHub e pode ser acessado pelo link disponível no repositório.

**Tecnologias:** Vite 5, React 18, CSS custom properties, API RegExp nativa  
**Sem dependências de runtime além de React.**
