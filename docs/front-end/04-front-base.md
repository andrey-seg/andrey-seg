# 04 — Front: base

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** front-end

## 1. Objetivo
Preparar o front-end para as seções do site: cores, fontes, favicon, tipos dos dados e a busca do currículo na API. A `HomePage` ainda é provisória e mostra só nome, título e cidade.

## 2. Arquivos
Caminhos a partir de `front-end/`.

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | idioma, descrição, favicon e fontes do Google |
| `public/favicon.png` | ícone da aba, 32×32 |
| `public/fonts/` | Apfel Grotezk Regular e Fett, e a licença delas |
| `src/index.css` | fontes locais, cores e estilo base da página |
| `src/vite-env.d.ts` | diz ao TypeScript que `VITE_API_URL` é um texto |
| `src/types/` | 13 arquivos: cópia dos DTOs, do `IApiResponse` e do enum do back |
| `src/services/profileService.ts` | única função que chama a API |
| `src/hooks/useProfile.ts` | guarda o perfil, o carregamento e o erro |
| `src/utils/formatMonth.ts` | `2026-06` → `06/2026` |
| `src/utils/formatPeriod.ts` | junta início e fim; sem fim, mostra "atual" |
| `src/pages/HomePage.tsx` | mostra um dos quatro estados da tela |
| `src/tests/CreateProfile.ts` | perfil de exemplo usado pelos testes |

## 3. Como funciona
A página nunca chama a API diretamente: ela usa o hook, que usa o service.

```mermaid
flowchart LR
    P[HomePage] --> H[useProfile]
    H --> S[profileService.getProfile]
    S -->|GET /profile| A[API]
    H -->|loading| L[Carregando]
    H -->|error| E[Erro e Tentar de novo]
    H -->|profile null| V[Vazio]
    H -->|profile| O[Currículo]
```

As cores declaradas em `@theme` viram classes do Tailwind: `--color-accent` permite usar `text-accent`, `bg-accent` e `border-accent`.

## 4. Regras de negócio implementadas
- Cargo sem data de fim aparece como "atual" → `formatPeriod`.
- Falha de rede ou resposta que não é JSON vira mensagem de erro, sem quebrar a página → `getProfile`.

## 5. Contrato
- `getProfile(): Promise<IApiResponse<IProfileDto>>`: nunca lança erro.
- `useProfile()` devolve `{ profile, loading, error, reload }`.
- `formatMonth(month: string): string`
- `formatPeriod(startMonth: string, endMonth: string | null): string`
- `HomePage`: sem props.

| Classe de cor | Valor | Uso |
|---|---|---|
| `bg` | `#0e0e0e` | fundo |
| `surface` | `#161616` | cartões, lateral, rodapé |
| `line` | `#2a2a2a` | bordas |
| `accent` | `#c8f55a` | destaque |
| `accent2` | `#5af5c8` | hover, foco, datas |
| `ink` | `#e8e8e0` | texto |
| `muted` | `#888888` | texto secundário |
| `card-text` | `#b0b0a8` | texto dentro de cartão |

Fontes: `font-display` (Apfel Grotezk), `font-mono` (Space Mono) e `font-sans` (DM Sans, a padrão).

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| DM Sans e Space Mono vêm do Google Fonts | é como o protótipo faz, sem baixar arquivos | guardar as fontes em `public/` |
| Favicon extraído do `favicon.html` | o `favicon.png` do protótipo é a prancha de apresentação, não o ícone | recortar a prancha |
| Texto do erro escrito na página, em português | o padrão pede mensagens de erro do código em inglês | mostrar ao visitante o texto vindo do service |
| Vazio significa sucesso sem dados | a API responde "Profile not found" como erro, com `400` | comparar o texto do erro |
| `VITE_API_URL` sem valor padrão no código | um valor padrão esconderia o esquecimento no deploy | usar `localhost` como padrão |

## 7. Verificação
- `npm run typecheck`: sem erros, executado depois de cada arquivo `.ts`.
- `npm run test`: 12 testes passando, em 4 arquivos.
- `npm run build`: concluído, testado com a base `/andrey-seg/` do GitHub Pages. Os endereços das fontes e do favicon foram ajustados sozinhos.
- Os 13 arquivos de `types/` foram comparados com os do back: iguais, exceto pelo caminho do import do enum.
- API e site rodando juntos, no Brave: com a API ligada apareceu o currículo, e com ela desligada, o erro. Fontes e cores conferidas na imagem.

| Grupo | O que cobre |
|---|---|
| `tests/utils/` | mês, período com e sem fim |
| `tests/services/` | sucesso, erro da API, rede fora e resposta que não é JSON |
| `tests/hooks/` | carregamento, sucesso, erro e nova tentativa |
| `tests/pages/` | os quatro estados e o botão "Tentar de novo" |

**Não testado:** celular físico, Firefox e Safari.

## 8. Como dar manutenção
- Para mudar uma cor, altere só o `@theme` em `src/index.css`.
- Se um DTO mudar no back, repita a mudança em `src/types/`. Nada avisa quando os dois ficam diferentes.
- Antes do primeiro `npm run dev`, copie `.env.example` para `.env`. Sem isso, a página sempre mostra o erro.
- Depois de mudar o `.env`, reinicie o Vite.
- Use `http://localhost:5173`, e não `127.0.0.1`: a API só libera o primeiro endereço.

## 9. Pendências e próximos passos
- Parte 05: as sete seções substituem o conteúdo provisório da `HomePage`.
- Parte 05: faltam o PDF do currículo e os textos expandidos das soft skills, que o dono precisa fornecer.
- Parte 07: o loader substitui o texto "Carregando currículo…".
- Parte 09: configurar a base `/andrey-seg/` e o `VITE_API_URL` de produção.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
