# 08 — Bibliotecas de efeito

**Status:** 🚧 em andamento (1 de 3) · **Data:** 2026-12-16 · **Área:** front-end

## 1. Objetivo
Aplicar os três efeitos feitos com bibliotecas, um de cada vez.

| Efeito | Biblioteca | Situação |
|---|---|---|
| Fundo do rodapé | React Bits, FaultyTerminal | ✅ pronto |
| Selos das tecnologias | ReactDrops, Enamel Badge | ⬜ espera a decisão sobre a licença |
| Ponteiro "você" | ReactDrops, Showcase Pointer | ⬜ espera a decisão sobre a licença |

## 2. Arquivos
Caminhos a partir de `front-end/src/`.

| Arquivo | Responsabilidade |
|---|---|
| `vendor/react-bits/` | código da React Bits, sem alterações, e a licença dele |
| `components/FooterBackground.tsx` | configura o efeito e decide quando ele existe |
| `components/ContactFooter.tsx` | recebeu o fundo e as caixas sólidas atrás do texto |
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

## 4. Regras de negócio implementadas
- O efeito aparece somente no rodapé → `ContactFooter`.
- Com movimento reduzido, a imagem fica parada e não reage ao mouse → `FooterBackground`.
- Textos com contraste AA sobre o fundo → caixas `bg-surface`, em `ContactFooter`.
- Sem WebGL2, o rodapé continua com a cor lisa.

## 5. Contrato

| Item | Contrato |
|---|---|
| `FooterBackground` | sem props |
| `useReducedMotion()` | `boolean`, atualizado se a preferência mudar |
| `useIsVisible<T>(margin?)` | `{ ref, isVisible }`; `margin` é `"0px"` por padrão |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| Arquivo copiado do registro oficial, sem `shadcn init` | o `init` altera o `index.css` e costuma instalar pacotes não autorizados | rodar a CLI |
| `ogl` não foi instalado | a versão atual do componente não usa | instalar sem necessidade |
| Caixa sólida atrás do texto | sem ela, o contraste caía para 0,78 (o mínimo AA é 4,5) | diminuir o brilho pedido pelo dono |
| Desmontar quando o rodapé se afasta | libera a placa de vídeo | manter o `canvas` sempre criado |

### Licenças
Esta é uma leitura dos textos, não um parecer jurídico.

| Biblioteca | Licença | Código-fonte neste repositório público |
|---|---|---|
| React Bits | MIT + Commons Clause | permitido como parte de um site, com o aviso de licença junto; é proibido redistribuir os componentes em si |
| ReactDrops | ReactDrops Component License 1.0 | **não está claro**: o uso no site pronto é permitido, mas a licença não autoriza expressamente publicar o código-fonte, e proíbe publicá-lo como componente ou pacote de código |

## 7. Verificação
- `npm run typecheck`, `npm run test` e `npm run build`: terminaram com código 0. São 48 testes, em 17 arquivos.
- No Brave, com a placa de vídeo do dono, em 1280 e 390 px:
  - pior contraste medido em 12 quadros: 14,5 no título e 8,2 na linha de contato;
  - os botões continuam recebendo o clique;
  - cerca de 60 quadros por segundo (em 1280 px);
  - o `canvas` só existe perto do rodapé, inclusive depois de 20 idas e voltas;
  - imagem parada com movimento reduzido; sem erros no console.

| Grupo | O que cobre |
|---|---|
| `tests/components/FooterBackground` | existe só perto da tela e fica escondido de leitores de tela |

**Não testado:** celular físico, placas de vídeo fracas, Firefox e Safari.

## 8. Como dar manutenção
- Aparência do fundo: props em `FooterBackground.tsx`.
- Não edite `vendor/`. Para atualizar, copie de novo o arquivo de `https://reactbits.dev/r/FaultyTerminal-TS-CSS.json` e confira as props.
- Texto novo no rodapé precisa da caixa `bg-surface`.

## 9. Pendências e próximos passos
- Decidir como usar a ReactDrops nos selos e no ponteiro.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação, com o fundo do rodapé |
