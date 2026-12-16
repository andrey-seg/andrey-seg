# 07 — Loader

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** front-end

## 1. Objetivo
Mostrar a abertura "AY" em fatias de vidro enquanto o currículo é buscado na API, avisar quando o servidor demora e só então revelar a página.

## 2. Arquivos
Caminhos a partir de `front-end/src/`.

| Arquivo | Responsabilidade |
|---|---|
| `components/GlassLoader.tsx` | tempo mínimo, aviso de demora, clique para pular e saída |
| `components/GlassLetters.tsx` | mostra o vidro ou, sem WebGL2, o texto "AY" |
| `hooks/useGlassLetters.ts` | cria o `canvas`, anima quadro a quadro e libera tudo no fim |
| `utils/createGlassRenderer.ts` | conversa com o WebGL2 e devolve `draw` e `dispose` |
| `utils/glassShader.ts` | shader do Anexo B: forma, refração e cores do vidro |
| `utils/sliceLetters.ts` | corta as letras A e Y em 18 fatias |
| `utils/getSlabGrowth.ts` | tamanho de cada fatia durante a entrada |
| `components/ProfileContent.tsx` | os quatro estados da tela, que antes ficavam na `HomePage` |
| `pages/HomePage.tsx` | junta a busca dos dados, o loader e o conteúdo |

## 3. Como funciona

```mermaid
stateDiagram-v2
    [*] --> Aguardando
    Aguardando --> Aviso: 4 s sem dados
    Aguardando --> Saindo: 1,6 s e busca terminada
    Aviso --> Saindo: busca terminada
    Aguardando --> Saindo: clique
    Aviso --> Saindo: clique
    Saindo --> Removido: 0,45 s
    note right of Saindo: onDone é chamado e a página aparece por baixo
```

"Busca terminada" vale para sucesso e erro. No erro, o loader sai e aparece a tela com "Tentar de novo".

O vidro é desenhado pela placa de vídeo. Durante a entrada (1,6 s), cada quadro é independente. Depois, 32 quadros são somados para suavizar as bordas, e o desenho para: o loader parado não gasta GPU.

## 4. Regras de negócio implementadas
- Fica no mínimo 1,6 s e até a busca terminar → `leaving`, em `GlassLoader`.
- Depois de 4 s, mostra "Acordando o servidor…" → `serverIsSlow`.
- Clique ou teclado dispensam → botão "Pular abertura".
- O nome só começa a ser digitado quando o loader sai → `loaderDone`, em `HomePage`.
- Com movimento reduzido, as letras já aparecem prontas → `useGlassLetters`.

## 5. Contrato

| Item | Contrato |
|---|---|
| `GlassLoader` | `ready: boolean`, `onDone: () => void` (precisa ser estável, com `useCallback`) |
| `GlassLetters` | sem props |
| `ProfileContent` | `profile`, `loading`, `error`, `onRetry` |
| `useGlassLetters()` | `{ containerRef, supported }` |
| `createGlassRenderer(canvas)` | `{ draw(growth, sample), dispose() }` ou `null` |
| `sliceLetters()` | `{ centers, halfWidths }`, 4 discos por fatia |
| `getSlabGrowth(progress, slab)` | tamanho da fatia, de 0 a 1 |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| Sem placa de vídeo, mostra o texto | o shader por software travaria a página | desenhar de qualquer forma |
| A página só é montada quando o loader sai | a digitação do nome começa na hora certa | montar antes e pausar as animações |
| Botão invisível cobrindo a tela para pular | funciona por teclado, e o padrão proíbe `div` com clique | clique na `div` |
| `canvas` criado dentro do hook | um contexto WebGL liberado não volta a funcionar, e o React executa o efeito duas vezes em desenvolvimento | `canvas` no JSX |
| A barra para em 90% até os dados chegarem | não existe progresso real para medir | encher a barra em tempo fixo |
| Estados da tela em `ProfileContent` | deixa a `HomePage` só com a integração | tudo na `HomePage` |

## 7. Verificação
- `npm run typecheck`, `npm run test` e `npm run build`: terminaram com código 0. São 46 testes, em 16 arquivos.
- No Brave, com a placa de vídeo do dono (Radeon RX 7600):
  - imagem final comparada com o protótipo: igual;
  - com a API atrasada, o aviso apareceu depois de 4 s, e a página, quando os dados chegaram;
  - em condição normal, a página apareceu em cerca de 1,7 s, com o nome ainda por digitar;
  - pular com clique e com teclado; API fora do ar e "Tentar de novo";
  - o `canvas` é removido no fim; sem erros no console.
- Sem placa de vídeo: apareceu o texto "AY".

| Grupo | O que cobre |
|---|---|
| `tests/utils/` | quantidade e posição das fatias, e crescimento de baixo para cima |
| `tests/components/GlassLoader` | tempo mínimo, aviso, pular, remoção e texto sem WebGL2 |
| `tests/components/ProfileContent` | os quatro estados |
| `tests/pages/HomePage` | conteúdo só depois do loader, saída automática e nova tentativa |

**Não testado:** celular físico e placas de vídeo fracas, onde a animação pode perder fluidez; Firefox e Safari; servidor do Render adormecido de verdade.

## 8. Como dar manutenção
- Tempos: constantes no topo de `GlassLoader.tsx`. A entrada do vidro é `INTRO_DURATION`, em `useGlassLetters.ts`; mantenha igual a `MINIMUM_TIME`.
- Se ficar lento em celulares, diminua `MAX_WIDTH` em `useGlassLetters.ts`.
- Cores do vidro: função `tint`, em `glassShader.ts`. Elas repetem `accent2` e `accent`, e não mudam junto com o `index.css`.
- `SLAB_COUNT` vale para o JavaScript e para o shader ao mesmo tempo.
- Outras letras exigem novos polígonos em `sliceLetters.ts`, com no máximo 4 discos por fatia.

## 9. Pendências e próximos passos
- Parte 09: conferir o loader com o servidor do Render adormecido.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
| 2026-12-16 | Parte 08: fundo do rodapé aplicado; pendência atualizada |
| 2026-12-16 | Parte 08: ponteiro e selos resolvidos; pendência removida |
