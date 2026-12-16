# 09 — Deploy

**Status:** 🚧 preparado, ainda não publicado · **Data:** 2026-12-16 · **Área:** deploy

## 1. Objetivo
Publicar a API no Render e o site no GitHub Pages, no endereço que já existe: `https://andrey-seg.github.io/andrey-seg/`.

## 2. Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `render.yaml` | configuração do serviço da API no Render |
| `.github/workflows/deploy-site.yml` | testa, compila e publica o site |
| `front-end/vite.config.ts` | usa o caminho `/andrey-seg/` no site compilado |
| `front-end/public/licenses/react-bits.txt` | aviso de licença que acompanha o site publicado |

## 3. Como funciona

```mermaid
flowchart LR
    P[Push na main] --> R[Render compila e publica a API]
    D[Dono clica em Run workflow] --> T[GitHub testa e compila o front]
    T --> G[GitHub Pages publica o site]
    G -->|GET /profile| R
```

O site só é publicado quando alguém executa o workflow. A API é publicada pelo Render a cada push na `main`.

## 4. Regras de negócio implementadas
- A publicação para se `VITE_API_URL` faltar, não usar `https` ou terminar com barra → primeiro passo do workflow.
- A publicação para se algum teste ou o build falhar → passos do workflow.
- Somente o site publicado pode ler a API pelo navegador → `CORS_ORIGIN`, em `render.yaml`.

## 5. Contrato

| Variável | Onde fica | Valor |
|---|---|---|
| `VITE_API_URL` | GitHub, em variáveis do repositório | endereço da API no Render, sem barra no final |
| `CORS_ORIGIN` | `render.yaml` | `https://andrey-seg.github.io` (sem o caminho) |
| `REPOSITORY_DRIVER` | `render.yaml` | `memory` |
| `NODE_VERSION` | `render.yaml` | `26` |
| `PORT` | definida pelo próprio Render | — |

Nenhuma delas é segredo: o endereço da API fica visível no site.

### Primeira publicação
1. **Render:** em *New > Blueprint*, escolha o repositório `andrey-seg/andrey-seg` e confirme. O `render.yaml` preenche o resto.
2. Abra `<endereço da API>/health`. Deve aparecer `{"success":true}`.
3. **GitHub:** em *Settings > Secrets and variables > Actions > Variables*, crie `VITE_API_URL` com o endereço da API.
4. Em *Settings > Pages*, mude *Source* para **GitHub Actions**.
5. Em *Actions > Deploy site*, clique em *Run workflow*. **É este passo que troca o site.**

### Como voltar ao site antigo
Em *Settings > Pages*, mude *Source* para **Deploy from a branch**, `main`, `/ (root)`. Funciona enquanto o `index.html` da raiz existir.

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| Publicar o site à mão | um push não troca o site sem querer | publicar a cada push |
| Publicar só `front-end/dist` | hoje o Pages publica o repositório inteiro, com `docs/` e código | compilar para dentro da `main` |
| `render.yaml` no repositório | a configuração fica registrada e revisável | preencher tudo no painel |
| `index.html` antigo mantido | permite voltar atrás | apagar antes de publicar |

## 7. Verificação
Em uma cópia limpa do projeto, com os comandos do workflow e do `render.yaml`:
- API: instalação, build e execução com `NODE_ENV=production`; `/profile` respondeu 200.
- Front: `npm ci`, testes e build terminaram com código 0.
- Site compilado servido em `/andrey-seg/`, no Brave, em 320, 390, 768, 1024, 1280 e 1920 px: sem rolagem horizontal, texto cortado, imagem quebrada, arquivo faltando ou erro no console.
- `render.yaml`: campos conferidos com o esquema oficial do Render.

**Não testado:** o workflow no GitHub, o serviço no Render e o tempo real para o servidor acordar. Só dá para conferir na publicação. Também faltam celular físico, Firefox e Safari.

## 8. Como dar manutenção
- **Mudou o currículo:** edite `back-end/src/seed.ts` e faça push. O Render publica sozinho; o site não precisa ser publicado de novo.
- **Mudou o front:** faça push e execute *Deploy site*.
- **Mudou o endereço da API:** atualize `VITE_API_URL` e execute *Deploy site*.
- **O site abre, mas mostra erro:** confira `/health` e se `CORS_ORIGIN` é exatamente o endereço do site, sem caminho nem barra.
- No plano gratuito, o servidor dorme sem uso. A primeira visita demora, e o loader mostra "Acordando o servidor…".

## 9. Pendências e próximos passos
- Fazer a primeira publicação e conferir o site no ar.
- Depois de aprovado, decidir se o `index.html` antigo da raiz sai do repositório.
- PDF do currículo: colocar em `front-end/public/curriculo-andrey-segobia.pdf` e preencher `RESUME_URL`, em `ProfileContent.tsx`.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação, com a configuração preparada |
