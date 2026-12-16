# 08 — Bibliotecas de efeito

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** front-end

## 1. Objetivo
Resolver os três efeitos previstos com bibliotecas, um de cada vez. Só o primeiro usa uma: nos outros dois, o dono escolheu a versão própria, por causa da licença da ReactDrops.

| Efeito | Solução |
|---|---|
| Fundo do rodapé | FaultyTerminal, da React Bits |
| Ponteiro "você" | versão própria, com o desenho do Anexo D |
| Selos das tecnologias | continuam em CSS, como na parte 06 |

## 2. Arquivos
Caminhos a partir de `front-end/src/`.

| Arquivo | Responsabilidade |
|---|---|
| `vendor/react-bits/` | código da React Bits, sem alterações, e a licença dele |
| `../public/licenses/react-bits.txt` | cópia da licença que vai junto com o site publicado |
| `components/FooterBackground.tsx` | configura o efeito e decide quando ele existe |
| `components/ContactFooter.tsx` | recebeu o fundo e as caixas sólidas atrás do texto |
| `components/UserPointer.tsx` | desenho da seta e da etiqueta "você" |
| `hooks/useFollowPointer.ts` | faz a camada seguir o mouse e esconde o cursor nativo |
| `pages/HomePage.tsx` | recebeu o ponteiro, que vale para a página toda |
| `hooks/useReducedMotion.ts` | diz se a pessoa pediu menos movimento |
| `hooks/useIsVisible.ts` | ganhou a margem opcional, para avisar antes de o elemento aparecer |

## 3. Como funciona

```mermaid
flowchart LR
    A[Rodapé a menos de 300 px da tela] --> B[FooterBackground monta o FaultyTerminal]
    B --> C[Desenha só com o rodapé visível e a aba aberta]
    D[Rodapé se afasta] --> E[Desmonta e libera o WebGL]
```

A pausa fora da tela e com a aba oculta já vem pronta na biblioteca.

**Ponteiro.** A camada é um `popover` manual, que o navegador desenha acima da página. Quando a janela de uma tecnologia abre, ela ficaria por cima do ponteiro; por isso `useFollowPointer` fecha e abre a camada de novo. O cursor nativo só some depois do primeiro movimento.

## 4. Regras de negócio implementadas
- O efeito aparece somente no rodapé → `ContactFooter`.
- Com movimento reduzido, a imagem fica parada e não reage ao mouse → `FooterBackground`.
- Textos com contraste AA sobre o fundo → caixas `bg-surface`, em `ContactFooter`.
- Sem WebGL2, o rodapé continua com a cor lisa.
- O ponteiro só aparece com mouse, nunca no toque, e não recebe cliques → `useFollowPointer` e `UserPointer`.
- Em navegador sem `popover`, o cursor nativo continua → `useFollowPointer`.

## 5. Contrato

| Item | Contrato |
|---|---|
| `FooterBackground` | sem props |
| `UserPointer` | sem props |
| `useFollowPointer<T>()` | `ref` da camada; controla os atributos `data-visible` e `data-pressed` |
| `useReducedMotion()` | `boolean`, atualizado se a preferência mudar |
| `useIsVisible<T>(margin?)` | `{ ref, isVisible }`; `margin` é `"0px"` por padrão |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| Arquivo copiado do registro oficial, sem `shadcn init` | o `init` altera o `index.css` e costuma instalar pacotes não autorizados | rodar a CLI |
| `ogl` não foi instalado | a versão atual do componente não usa | instalar sem necessidade |
| Caixa sólida atrás do texto | sem ela, o contraste caía para 0,78 (o mínimo AA é 4,5) | diminuir o brilho pedido pelo dono |
| Desmontar quando o rodapé se afasta | libera a placa de vídeo | manter o `canvas` sempre criado |
| Ponteiro e selos próprios | decisão do dono: a licença da ReactDrops não autoriza claramente o código em repositório público | instalar a ReactDrops fora do GitHub ou pedir autorização |
| Ponteiro em `popover` | continua visível sobre a janela das tecnologias | `z-index`, que não alcança um `<dialog>` modal |

### Licenças
Esta é uma leitura dos textos, não um parecer jurídico.

| Biblioteca | Licença | Código-fonte neste repositório público |
|---|---|---|
| React Bits | MIT + Commons Clause | permitido como parte de um site, com o aviso de licença junto; é proibido redistribuir os componentes em si |
| ReactDrops | ReactDrops Component License 1.0 | **não está claro**: o uso no site pronto é permitido, mas a licença não autoriza expressamente publicar o código-fonte, e proíbe publicá-lo como componente ou pacote de código |

## 7. Verificação
- `npm run typecheck`, `npm run test` e `npm run build`: terminaram com código 0. São 52 testes, em 18 arquivos.
- No Brave, com a placa de vídeo do dono, em 1280 e 390 px:
  - pior contraste medido em 12 quadros: 14,5 no título e 8,2 na linha de contato;
  - os botões continuam recebendo o clique;
  - cerca de 60 quadros por segundo (em 1280 px);
  - o `canvas` só existe perto do rodapé, inclusive depois de 20 idas e voltas;
  - imagem parada com movimento reduzido; sem erros no console.
- Ponteiro, no Brave em 1280 px: aparece no loader, na página e sobre a janela das tecnologias (abrir, fechar por botão e por Esc, duas vezes seguidas); os cliques passam por ele; não cria rolagem.

| Grupo | O que cobre |
|---|---|
| `tests/components/FooterBackground` | existe só perto da tela e fica escondido de leitores de tela |
| `tests/components/UserPointer` | primeiro movimento, toque, aparelho sem mouse, janela por cima e devolução do cursor |

**Não testado:** celular físico, placas de vídeo fracas, Firefox e Safari.

## 8. Como dar manutenção
- Aparência do fundo: props em `FooterBackground.tsx`.
- Não edite `vendor/`. Para atualizar, copie de novo o arquivo de `https://reactbits.dev/r/FaultyTerminal-TS-CSS.json` e confira as props. Atualize também as duas cópias da licença.
- Desenho e cor do ponteiro: `UserPointer.tsx`. A regra que esconde o cursor nativo está no fim do `index.css`.
- Para desligar o ponteiro, remova `<UserPointer />` da `HomePage`.
- Texto novo no rodapé precisa da caixa `bg-surface`.

## 9. Pendências e próximos passos
- Parte 09: publicação.
- Se a ReactDrops autorizar, só o interior do `TechBadge` precisa mudar para usar os selos 3D.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação, com o fundo do rodapé |
| 2026-12-16 | Ponteiro próprio; selos mantidos em CSS, por decisão do dono |
| 2026-12-16 | Parte 09: licença da React Bits incluída no site publicado |
