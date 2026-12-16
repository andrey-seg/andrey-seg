# 06 — Efeitos CSS

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** front-end

## 1. Objetivo
Dar movimento ao site sem bibliotecas: nome digitando, entrada de cargos e projetos na rolagem, reações ao mouse, faixa de tecnologias e a janela que explica cada uma.

## 2. Arquivos
Caminhos a partir de `front-end/`.

| Arquivo | Responsabilidade |
|---|---|
| `src/index.css` | animações e classes `reveal-on-scroll`, `grow-on-scroll`, `logo-edge` e `logo-light-outline` |
| `src/components/TechnologyBelt.tsx` | faixa em movimento, pausas e navegação por teclado |
| `src/components/TechBadge.tsx` | desenho de um selo, pequeno ou grande |
| `src/components/TechnologyDialog.tsx` | janela da tecnologia |
| `src/components/BadgeStage.tsx` | área da janela onde o selo gira com o mouse |
| `src/components/TechnologiesSection.tsx` | guarda qual tecnologia está aberta |
| `src/components/HeroSection.tsx`, `ExperienceItem.tsx`, `ProjectList.tsx`, `ProjectCard.tsx`, `SoftSkillCard.tsx` | receberam as classes dos efeitos |
| `src/hooks/useIsVisible.ts` | diz se um elemento está na tela |
| `src/utils/getBadgeRotation.ts` | calcula a rotação conforme a região do mouse |
| `src/utils/technologyIconPaths.ts` | desenhos de SQL, REST APIs, POO e Lógica |
| `public/logos/` | 10 logos e a licença do Devicon |
| `src/tests/setup.ts` | versões mínimas de `dialog` e `IntersectionObserver` para os testes |

## 3. Como funciona
**Rolagem.** `reveal-on-scroll` liga a animação à posição do elemento na tela, sem JavaScript. Em navegador sem esse recurso, o conteúdo aparece parado e visível.

**Faixa.** A lista aparece duas vezes, lado a lado, e anda até a metade. Nesse ponto a cópia está no lugar da original, e a volta recomeça sem emenda visível. A cópia fica escondida de leitores de tela e do Tab.

**Janela.**

```mermaid
sequenceDiagram
    participant U as Visitante
    participant B as TechnologyBelt
    participant S as TechnologiesSection
    participant D as TechnologyDialog
    U->>B: clique no selo (original ou cópia)
    B->>B: foco no selo original
    B->>S: onSelect(technology)
    S->>D: abre com a tecnologia
    U->>D: Fechar, Esc ou clique fora
    D->>S: onClose
    Note over B: o navegador devolve o foco ao selo original
```

## 4. Regras de negócio implementadas
- Com movimento reduzido, nada se move sozinho e a faixa vira uma grade parada → classes `motion-safe:` e `index.css`.
- A faixa para com o mouse em cima, com foco do teclado e fora da tela → `TechnologyBelt`.
- Com foco do teclado, a faixa volta ao início e rola até o selo → `showFocusedBadge`.
- No centro da área, o selo mostra o verso; nas bordas, inclina → `getBadgeRotation`.

## 5. Contrato

| Item | Contrato |
|---|---|
| `TechnologyBelt` | `technologies`, `onSelect(technology)` |
| `TechBadge` | `technologyId`, `size` (`small` ou `large`) |
| `TechnologyDialog` | `technology`, `onClose()` |
| `BadgeStage` | `technologyId` |
| `useIsVisible<T>(margin?)` | `{ ref, isVisible }` |
| `getBadgeRotation(horizontalRatio, verticalRatio)` | `{ x, y }` em graus; as entradas vão de 0 a 1 |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| Logos extraídos do protótipo do dono | já estavam embutidos nele, então nada foi baixado | baixar do Devicon |
| Faixa feita nesta parte | é só CSS, e a janela depende dela | deixar para a parte 08 |
| Selo em CSS por enquanto | a parte 08 troca o interior do `TechBadge` pela ReactDrops | esperar a parte 08 |
| Janela com `<dialog>` | Esc, foco preso e retorno do foco já vêm do navegador | janela feita com `div` |
| A palavra DEV surge ao abrir | está no protótipo, embora não na tabela A5.5 | deixar parada |
| Elementos na rolagem usam `li`, e o hover usa o cartão | as duas animações mexem na posição e brigariam no mesmo elemento | tudo no mesmo elemento |

## 7. Verificação
- `npm run typecheck`: sem erros.
- `npm run test`: 33 testes passando, em 12 arquivos, mas com 2 erros não capturados, percebidos e corrigidos só na parte 07 (ver Histórico).
- `npm run build`: concluído.
- No Brave, com mouse e teclado simulados:
  - nome digitando, cargos e projetos entrando em ordem, e a linha crescendo;
  - pausa da faixa com mouse e fora da tela; cartões reagindo ao mouse;
  - janela abrindo pelo selo original e pela cópia, e fechando com botão, Esc e clique fora, com o foco de volta no selo;
  - os 14 selos visíveis ao navegar com Tab em 390, 1280 e 1920px;
  - movimento reduzido: nenhuma animação ativa;
  - sem rolagem horizontal em 320, 390, 1280 e 1920px, e sem erros no console.
- **Problema encontrado e corrigido:** com Tab, selos já passados recebiam foco fora da tela.

| Grupo | O que cobre |
|---|---|
| `tests/components/TechnologiesSection` | cópia ignorada, abrir, fechar pelo botão e por clique fora |
| `tests/utils/getBadgeRotation` | centro, bordas e cantos |

**Não testado:** celular físico, Firefox, Safari e leitor de tela.

## 8. Como dar manutenção
- Velocidade da faixa: `--animate-belt`, em `index.css` (36 s por volta).
- O nome digita em 6 e 7 passos, um por letra de "Andrey" e "Segobia". Se o nome mudar, ajuste o `steps()`.
- Nova tecnologia: acrescente no `seed.ts` e salve `public/logos/<id>.svg`. Sem logo oficial, acrescente o desenho em `technologyIconPaths.ts`.
- Efeito novo que se move sozinho precisa do prefixo `motion-safe:`.
- `overflow-hidden` em volta de um elemento com `reveal-on-scroll` quebra o efeito.

## 9. Pendências e próximos passos
- Parte 08: trocar o selo em CSS pelo Enamel Badge, e conferir a licença da ReactDrops antes de publicar.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
| 2026-12-16 | Parte 07: corrigido o `npm run test`, que terminava com erro porque o ambiente de testes não tem `scrollIntoView`. O site não era afetado |
| 2026-12-16 | Parte 08: `useIsVisible` ganhou a margem opcional |
