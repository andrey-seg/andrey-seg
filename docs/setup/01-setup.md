# 01 — Setup

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** setup

## 1. Objetivo
Criar a base do monorepo: dois projetos independentes (`back-end/` e `front-end/`) com TypeScript, testes e build funcionando. Ainda não há regra de negócio nem visual do site.

## 2. Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `.gitignore` | ignora `node_modules/`, `dist/`, `.env`, os `.zip` e `.agents/` |
| `back-end/package.json` | dependências e scripts do back-end |
| `back-end/tsconfig.json` | regras do TypeScript (seção 3 do padrão) |
| `back-end/jest.config.js` | Jest com `ts-jest`, procurando testes em `src/` |
| `back-end/.env.example` | nomes das variáveis de ambiente do back-end |
| `back-end/src/tests/setup.test.ts` | prova que Jest, TypeScript, Express e Supertest funcionam juntos |
| `front-end/package.json` | dependências e scripts do front-end |
| `front-end/tsconfig.json` | só aponta para os dois arquivos abaixo |
| `front-end/tsconfig.app.json` | regras do TypeScript para o código do site (`src/`) |
| `front-end/tsconfig.node.json` | regras do TypeScript para o `vite.config.ts` |
| `front-end/vite.config.ts` | plugins do React e do Tailwind, e configuração do Vitest |
| `front-end/.env.example` | nome da variável de ambiente do front-end |
| `front-end/index.html` | página HTML onde o React é montado |
| `front-end/src/main.tsx` | ponto de entrada: monta a `HomePage` |
| `front-end/src/index.css` | importa o Tailwind |
| `front-end/src/pages/HomePage.tsx` | página provisória, só com o nome |
| `front-end/src/tests/setup.ts` | matchers do `jest-dom` e limpeza da tela entre testes |
| `front-end/src/tests/pages/HomePage.test.tsx` | prova que Vitest, React e Testing Library funcionam juntos |

## 3. Como funciona
Cada pasta tem o próprio `package.json` e o próprio `node_modules`. Elas não compartilham código: o front vai conversar com o back por HTTP.

```mermaid
flowchart LR
    B[Navegador] --> F[front-end: Vite + React]
    F -->|fetch em VITE_API_URL, a partir da parte 04| A[back-end: Express]
```

No front-end, o `index.html` carrega o `main.tsx`, que monta a `HomePage` dentro de `<div id="root">`.

## 4. Regras de negócio implementadas
Não se aplica.

## 5. Contrato
Variáveis de ambiente (os nomes estão no `.env.example` de cada projeto):

| Projeto | Variável | Para quê |
|---|---|---|
| back-end | `PORT` | porta do servidor |
| back-end | `CORS_ORIGIN` | endereço do front autorizado a chamar a API |
| back-end | `REPOSITORY_DRIVER` | só aceita `memory` neste projeto |
| front-end | `VITE_API_URL` | endereço da API |

Nenhuma delas é lida pelo código ainda: as do back entram na parte 03 e a do front na parte 04.

Componente `HomePage`: sem props.

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| TypeScript `^6` também no front | uma versão só nos dois projetos | TypeScript 7, que vem no template do Vite |
| Sem `erasableSyntaxOnly` no front | essa opção proíbe `enum`, e `types/` vai copiar os enums do back | manter o padrão do template |
| Sem `verbatimModuleSyntax` no front | ela obriga `import type`, diferente dos exemplos do padrão | manter o padrão do template |
| `oxlint` removido | vem no template, mas não está na lista de dependências | manter o lint |
| `@testing-library/dom` instalado | o `@testing-library/react` exige esse pacote | nenhuma |
| `bcryptjs`, `jsonwebtoken` e `pg` fora, e sem o script `migrate` | a Parte A (A1) exclui autenticação e banco | seguir a seção 1 inteira |
| Um teste simples em cada projeto | `npm run test` falha quando não existe nenhum teste | ligar a opção de passar sem testes |

## 7. Verificação
- `npm run typecheck`: sem erros nos dois projetos. Com um erro de tipo colocado de propósito, o comando falhou nos dois, como deveria.
- `npm run test`: 1 teste passando no back e 1 no front.
- `npm run build`: concluído nos dois projetos.
- `npm run dev` no front: a página respondeu com status 200 e o CSS do Tailwind foi gerado.
- `npm audit --omit=dev`: 0 vulnerabilidades nos dois. Incluindo as de desenvolvimento, o back tem 18 avisos moderados, ligados ao Jest.
- **Não testado:** aparência em navegador real, e `npm run dev`/`npm start` do back, que dependem do `server.ts` (parte 03).

## 8. Como dar manutenção
- Para adicionar um plugin do Vite, altere `front-end/vite.config.ts`.
- Ao criar uma variável de ambiente, acrescente o nome dela no `.env.example`. O `.env` nunca vai para o Git.
- Não atualize o TypeScript para a versão 7: o `ts-jest` só aceita versões menores que 7.
- Não rode `npm audit fix --force` no back: ele troca a versão do Jest. Os avisos não afetam produção.

## 9. Pendências e próximos passos
- Parte 02: DTOs, model `Profile`, repositório em memória e service.
- Parte 03: `server.ts`, e como carregar o `.env` (não há `dotenv` na lista de dependências).
- Parte 04: cores, fontes, favicon, `types/` e `services/`.
- Parte 05: faltam o PDF do currículo e os textos expandidos das soft skills, que o dono precisa fornecer.
- Parte 08: no Anexo C, os desenhos de REST APIs, POO e Lógica saíram com HTML misturado. Conferir com o protótipo.
- Parte 08: conferir a licença da ReactDrops antes de publicar, porque o repositório do GitHub já é público.
- O protótipo está em `prototipos-curriculo-andrey/alta-fidelidade/`, e não em `docs/referencia/`. Ele será usado de onde está.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
