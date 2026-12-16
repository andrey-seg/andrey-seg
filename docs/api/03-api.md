# 03 — API

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** api

## 1. Objetivo
Colocar o back-end no ar: um servidor Express que carrega o conteúdo do currículo ao iniciar e o entrega em `GET /profile`.

## 2. Arquivos
Caminhos a partir de `back-end/`.

| Arquivo | Responsabilidade |
|---|---|
| `src/seed.ts` | conteúdo do currículo e `ensureProfile`, que o salva se ainda não existir |
| `src/controllers/ProfileController.ts` | chama o service e escolhe o status HTTP |
| `src/routes/ProfileRoutes.ts` | liga `GET /` ao controller |
| `src/interfaces/IServices.ts` | os services que o `createApp` recebe |
| `src/interfaces/IContainer.ts` | o que o `createContainer` devolve |
| `src/container.ts` | único lugar que cria o repositório e o service |
| `src/app.ts` | monta o Express (CORS, JSON e rotas), sem abrir porta |
| `src/server.ts` | lê o `.env`, monta tudo, roda o seed e abre a porta |
| `src/tests/routes/ProfileRoutes.test.ts` | testes das rotas e do CORS |
| `src/tests/seed.test.ts`, `src/tests/container.test.ts` | testes do seed e do container |

## 3. Como funciona
Ao iniciar, o `server.ts` segue esta ordem: `.env` → `createContainer` → `ensureProfile` → `listen`. Se algo falhar, o erro aparece no terminal e o processo termina com código 1.

```mermaid
sequenceDiagram
    participant F as Front-end
    participant A as app (Express)
    participant C as ProfileController
    participant S as ProfileService
    F->>A: GET /profile
    A->>C: get
    C->>S: get()
    S-->>C: IApiResponse com IProfileDto
    C-->>F: 200 (success: true) ou 400 (success: false)
```

## 4. Regras de negócio implementadas
- O seed não substitui um perfil já salvo → `ensureProfile`.
- O conteúdo do seed passa por todas as validações do `Profile`. Com um dado inválido, o servidor não inicia.
- Só o driver `memory` é aceito → `createProfileRepository`, em `container.ts`.
- Só uma origem pode ler a API pelo navegador → `cors`, em `app.ts`.

## 5. Contrato

| Método | Rota | Proteção | Corpo | Respostas |
|---|---|---|---|---|
| GET | `/health` | nenhuma | — | `200` `{ "success": true }` |
| GET | `/profile` | nenhuma | — | `200` `{ "success": true, "data": { ... } }` · `400` `{ "success": false, "error": "Profile not found" }` |

`data` segue o `IProfileDto` (parte 02). Qualquer outra rota ou método responde `404`.

| Variável | Valor usado quando não é informada |
|---|---|
| `PORT` | `3333` |
| `CORS_ORIGIN` | `http://localhost:5173` |
| `REPOSITORY_DRIVER` | `memory` |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| `process.loadEnvFile`, do próprio Node | lê o `.env` sem instalar nada | pacote `dotenv` |
| Porta padrão `3333` | a `3000` já é usada pelo Gitea na máquina do dono | `3000` |
| Valores padrão para as variáveis | `npm run dev` funciona sem criar `.env` | exigir o `.env` |
| Perfil ausente responde `400` | é o status padrão do projeto para `success: false` | `404` |
| `createApp` recebe um `IServices` | o `supertest` monta o app com um repositório novo em cada teste | importar o container no app |
| Conteúdo dentro do `seed.ts` | fica em um lugar só, como pede a Parte A (A1) | arquivo JSON |

## 7. Verificação
- `npm run typecheck`: sem erros, executado depois de cada arquivo de código.
- `npm run test`: 69 testes passando, em 11 arquivos.
- `npm run build`: concluído.
- Servidor compilado, rodando de verdade: `/health` e `/profile` responderam 200, e as variáveis de um `.env` de teste foram lidas.
- Erros de início: com porta ocupada ou driver inválido, o processo terminou com código 1 e mensagem clara.
- `npm run dev` (via `tsx watch`): iniciou e respondeu.
- Conteúdo: 76 trechos de `/profile` foram comparados com as seções A4 e A6 do `CODING-STANDARDS.md`, sem diferenças.

| Grupo | O que cobre |
|---|---|
| `tests/routes/` | `/health`, `/profile` com e sem perfil, CORS, e métodos de escrita recusados |
| `tests/seed.test.ts` | conteúdo válido e seed rodado duas vezes |
| `tests/container.test.ts` | driver padrão e driver inválido |

**Não testado:** o servidor no Render (parte 09), e se os links dos projetos e perfis abrem.

## 8. Como dar manutenção
- Para mudar um texto do currículo, altere `PROFILE_CONTENT` em `src/seed.ts` e reinicie o servidor.
- Para tornar um cartão de soft skill expansível, troque `details: null` pelo texto.
- Não mude o `id` de uma tecnologia sem ajustar o front: ele vai escolher o logo por esse `id`.
- `CORS_ORIGIN` é só o domínio, sem caminho e sem barra no fim: `https://andrey-seg.github.io`, e não `https://andrey-seg.github.io/andrey-seg/`.

## 9. Pendências e próximos passos
- Parte 04: o front busca `GET /profile` e copia os DTOs para `types/`.
- Parte 05: faltam os textos expandidos das soft skills, que o dono precisa fornecer.
- Parte 09: definir `CORS_ORIGIN` no Render. O `PORT` é definido pelo próprio Render.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
