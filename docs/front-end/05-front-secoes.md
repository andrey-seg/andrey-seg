# 05 — Front: seções

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** front-end

## 1. Objetivo
Montar as sete seções do site com o conteúdo vindo da API, no desktop e no celular. Os efeitos ficam nas partes 06 a 08.

## 2. Arquivos
Caminhos a partir de `front-end/src/`.

| Arquivo | Responsabilidade |
|---|---|
| `components/ProfileContent.tsx` | escolhe o estado da tela e monta as seções na ordem (até a parte 06, ficava na `HomePage`) |
| `components/Section.tsx`, `SectionTitle.tsx` | espaçamento, linha de cima e título das seções |
| `components/LinkButton.tsx` | link com aparência de botão (`primary` ou `secondary`) |
| `components/HeroSection.tsx` | abertura: nome, título, botões e a palavra DEV |
| `components/AboutSection.tsx` | Sobre mim |
| `components/ExperienceSection.tsx`, `ExperienceItem.tsx` | lista de cargos com a linha do tempo |
| `components/ProfileSidebar.tsx`, `SidebarGroup.tsx` | Formação, Certificações, Prêmios e Idiomas |
| `components/ProjectsSection.tsx`, `ProjectList.tsx`, `ProjectCard.tsx`, `ProjectLink.tsx` | projetos pessoais e acadêmicos |
| `components/TechnologiesSection.tsx` | faixa de tecnologias (parte 06) e lista por categoria |
| `components/SoftSkillsSection.tsx`, `SoftSkillCard.tsx` | soft skills e próximos objetivos |
| `components/ContactFooter.tsx` | rodapé com os contatos |
| `utils/formatUrl.ts` | mostra o link sem `https://` |
| `index.css` | entrelinha padrão de 1,65 e peso 300 |

## 3. Como funciona
Só o `ProfileContent` conhece o perfil inteiro. Ela entrega a cada seção apenas os dados que a seção usa.

```mermaid
flowchart TD
    H[ProfileContent] --> A[HeroSection]
    H --> B[AboutSection]
    H --> C[ExperienceSection] --> C1[ExperienceItem]
    H --> D[ProfileSidebar] --> D1[SidebarGroup]
    H --> E[ProjectsSection] --> E1[ProjectList] --> E2[ProjectCard] --> E3[ProjectLink]
    H --> F[TechnologiesSection]
    H --> G[SoftSkillsSection] --> G1[SoftSkillCard]
    H --> I[ContactFooter] --> I1[LinkButton]
```

As classes sem prefixo valem para o celular. As que começam com `lg:` valem a partir de 1024px, quando a lateral vai para a direita.

## 4. Regras de negócio implementadas
- Projetos pessoais vêm antes dos acadêmicos → `ProjectsSection`.
- Projeto sem link não mostra a linha do link → `ProjectCard`.
- Lista vazia não deixa título solto na tela → Experiência, Projetos, Tecnologias e grupos da lateral.
- Formação não concluída mostra "(em andamento)" → `describeEducation`, em `ProfileSidebar`.
- Soft skill sem texto expandido não abre e não mostra o "+" → `SoftSkillCard`.
- Sem o arquivo PDF, o botão "Baixar PDF" não aparece → `ContactFooter`.

## 5. Contrato

| Componente | Props |
|---|---|
| `Section` | `id`, `title`, `children` |
| `SectionTitle` | `children` |
| `LinkButton` | `href`, `variant`, `external?`, `download?`, `children` |
| `HeroSection` | `firstName`, `lastName`, `headline`, `location` |
| `AboutSection` | `about` |
| `ExperienceSection` / `ExperienceItem` | `experiences` / `experience` |
| `ProfileSidebar` | `education`, `certifications`, `awards`, `languages` |
| `SidebarGroup` | `title`, `layout` (`stacked` ou `inline`), `items` |
| `ProjectsSection`, `ProjectList` / `ProjectCard` | `projects` / `project` |
| `ProjectLink` | `label`, `url` |
| `TechnologiesSection` | `technologies`, `skillGroups` |
| `SoftSkillsSection` / `SoftSkillCard` | `softSkills`, `nextGoals` / `softSkill` |
| `ContactFooter` | `contact`, `resumeUrl` (`null` esconde o botão) |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| Projetos em uma coluna no desktop | a A4 pede isso com todas as letras | duas colunas, como está no protótipo |
| Cinza `#888888` nos textos secundários | é o valor da A3, que proíbe trocar cores | `#999`, usado no protótipo |
| Textos longos com largura máxima | em telas largas, as linhas ficariam compridas demais para ler | ocupar toda a largura |
| `key` usa o próprio texto em `highlights` | esses itens não têm id, e o padrão proíbe usar o índice | criar ids para cada frase |
| Parte com mais de 10 arquivos | a tabela A8 define a parte assim, e os componentes são curtos | dividir em duas |

## 7. Verificação
- `npm run typecheck`: sem erros, executado depois de cada componente.
- `npm run test`: 25 testes passando, em 10 arquivos.
- `npm run build`: concluído.
- No Brave, com a API real: sem rolagem horizontal nem texto cortado em 320, 390, 1280 e 1920px (768 e 1024px foram medidos antes do ajuste de entrelinha), e sem erros no console.
- Comparação lado a lado com o protótipo: abertura no desktop; abertura, experiência, formação, idiomas e projetos no celular.

| Grupo | O que cobre |
|---|---|
| `tests/components/` | ordem e textos dos cargos, formação em andamento, grupos e listas vazias, links, cartão que abre e botão do PDF |
| `tests/pages/` | os quatro estados e os botões da abertura |
| `tests/utils/` | `formatUrl`, além dos testes da parte 04 |

**Não testado:** celular físico, Firefox, Safari, leitor de tela, e se os links externos abrem.

## 8. Como dar manutenção
- Para mudar um texto do currículo, altere `back-end/src/seed.ts`, não os componentes. Só os títulos das seções e os textos dos botões ficam no front.
- Para ativar o "Baixar PDF", salve o arquivo em `front-end/public/curriculo-andrey-segobia.pdf` e troque o `null` de `RESUME_URL`, em `ProfileContent.tsx`, pelo endereço que está no comentário.
- Para mudar a ordem das seções, mova os componentes em `ProfileContent.tsx`.
- Duas frases iguais no mesmo cargo ou projeto causam aviso de `key` repetida.
- Os ids `contato` e `projetos` são usados pelos botões da abertura.

## 9. Pendências e próximos passos
- O dono precisa fornecer o PDF do currículo e, se quiser cartões que abrem, os textos das soft skills.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
| 2026-12-16 | Parte 06: efeitos e logos adicionados, descritos no relatório 06 |
| 2026-12-16 | Parte 07: a montagem das seções passou da `HomePage` para o `ProfileContent` |
| 2026-12-16 | Parte 08: fundo do rodapé aplicado; pendência removida |
