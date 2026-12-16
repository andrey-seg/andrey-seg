# 02 — Domínio e Profile

**Status:** ✅ concluída · **Data:** 2026-12-16 · **Área:** back-end

## 1. Objetivo
Definir o formato dos dados do currículo e as regras que eles precisam respeitar. Ao fim desta parte, o service já entrega um perfil válido, mas ainda não há API nem o conteúdo real do currículo (parte 03).

## 2. Arquivos
Caminhos a partir de `back-end/src/`.

| Arquivo | Responsabilidade |
|---|---|
| `enums/ProjectCategory.ts` | separa projetos pessoais (`PERSONAL`) dos acadêmicos (`ACADEMIC`) |
| `interfaces/IApiResponse.ts` | formato de toda resposta: `success`, `data`, `error` |
| `interfaces/IProfileDto.ts` | o currículo inteiro; junta os DTOs abaixo |
| `interfaces/IContactDto.ts` | e-mail, telefone, local, LinkedIn e GitHub |
| `interfaces/IExperienceDto.ts` | um cargo |
| `interfaces/IEducationDto.ts` | um curso |
| `interfaces/ICertificationDto.ts`, `IAwardDto.ts`, `ILanguageDto.ts` | um item de cada lista da lateral |
| `interfaces/IProjectDto.ts` | um projeto |
| `interfaces/ISkillGroupDto.ts` | uma categoria de habilidades técnicas |
| `interfaces/ITechnologyDto.ts` | um selo da faixa de tecnologias |
| `interfaces/ISoftSkillDto.ts` | um cartão de soft skill |
| `interfaces/IProfileRepository.ts` | contrato do repositório: `get()` e `save()` |
| `common/IsFilledString.ts` | texto com algum caractere além de espaços |
| `common/IsValidEmail.ts` | formato de e-mail |
| `common/IsValidMonth.ts` | mês no formato `YYYY-MM` |
| `common/IsHttpsUrl.ts` | endereço que começa com `https://` |
| `common/HasUniqueIds.ts` | lista sem ids repetidos |
| `models/Profile.ts` | valida e guarda o currículo |
| `repositories/in-memory/InMemoryProfileRepository.ts` | guarda o perfil em uma variável |
| `services/ProfileService.ts` | busca o perfil e devolve um `IApiResponse` |
| `tests/CreateProfileContent.ts` | conteúdo de exemplo usado pelos testes |

## 3. Como funciona
O `Profile` recebe o conteúdo completo, valida tudo e só depois guarda uma cópia. O repositório guarda esse objeto. O service pede o perfil ao repositório e devolve o DTO, nunca o model.

```mermaid
sequenceDiagram
    participant S as ProfileService
    participant R as IProfileRepository
    participant P as Profile
    S->>R: get()
    alt perfil existe
        R-->>S: Profile
        S->>P: toDTO()
        P-->>S: IProfileDto (cópia)
        Note over S: success: true, data
    else não existe ou deu erro
        R-->>S: null ou erro
        Note over S: success: false, error
    end
```

O service só conhece a interface `IProfileRepository`. Por isso os testes dele usam um repositório falso.

## 4. Regras de negócio implementadas
- Textos obrigatórios não podem ser vazios nem só espaços → `Profile.validateText`.
- O e-mail precisa ter formato válido → `Profile.validateContact`.
- Links precisam começar com `https://` → `Profile.validateUrl`.
- Datas são meses no formato `YYYY-MM` → `Profile.validateMonth`.
- O fim não pode ser antes do início → `Profile.validatePeriod`.
- Ids não se repetem dentro da mesma lista → `Profile.validateIds`.
- A categoria do projeto é `PERSONAL` ou `ACADEMIC` → `Profile.validateProjects`.
- Listas podem ser vazias; a ordem recebida é mantida.

## 5. Contrato
- `new Profile(content: IProfileDto)`: lança erro com a regra violada.
- `profile.toDTO(): IProfileDto`
- `IProfileRepository.get(): Promise<Profile | null>` e `save(profile): Promise<Profile>`
- `ProfileService.get(): Promise<IApiResponse<IProfileDto>>`

Campos que aceitam `null`:

| Campo | `null` significa |
|---|---|
| `IExperienceDto.company` | trabalho autônomo |
| `IExperienceDto.location` | o currículo não informa o local |
| `IExperienceDto.endMonth` | cargo atual |
| `IProjectDto.liveUrl`, `repositoryUrl` | não há link |
| `ISoftSkillDto.details` | sem texto expandido: o cartão não abre |

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|
| O construtor recebe um objeto `IProfileDto` | são 16 campos; em parâmetros separados seria fácil trocar a ordem | um parâmetro por campo |
| `Profile` sem `id`, `status` e datas, e sem `GenerateCustomId` | é um recurso único e somente leitura | gerar dados que ninguém usa |
| `Profile` sem getters | só o `toDTO()` é usado; getters sem uso seriam mais código para manter | um getter por atributo |
| `structuredClone` para copiar as listas | `[...lista]` não copia as listas de dentro dos itens (`highlights`, `stack`, `skills`) | `[...lista]` |
| Itens têm `id` de texto, escrito no conteúdo | o front usa o id como `key` e para escolher o logo | gerar id aleatório a cada início do servidor |
| Datas como `YYYY-MM` | o currículo só informa mês e ano | inventar um dia |
| `inProgress` é informado, não calculado | `endMonth` da formação é uma previsão | comparar com a data de hoje |
| Parte com mais de 10 arquivos | a tabela A8 define a parte assim, e a maioria são DTOs curtos | dividir em duas |

## 7. Verificação
- `npm run typecheck`: sem erros, executado depois de cada arquivo de código.
- `npm run test`: 59 testes passando, em 9 arquivos.
- `npm run build`: concluído.

| Grupo | O que cobre |
|---|---|
| `tests/common/` | valores aceitos e recusados por cada função |
| `tests/models/` | conteúdo mantido, cópia na entrada e na saída, listas vazias e 17 casos de erro |
| `tests/repositories/` | vazio, salvar e substituir |
| `tests/services/` | sucesso, perfil inexistente e erro do repositório |

**Não testado:** a recusa de uma categoria de projeto inválida. O TypeScript já impede escrevê-la, e simular exigiria burlar os tipos, o que o padrão proíbe.

## 8. Como dar manutenção
- Para adicionar um campo, altere o DTO, depois `Profile.ts` (atributo, validação, construtor e `toDTO()`) e `CreateProfileContent.ts`. O typecheck aponta o que faltar, **menos a validação**.
- A partir da parte 04, repita a mudança do DTO em `front-end/src/types/`.
- O repositório em memória perde os dados quando o servidor reinicia. O seed da parte 03 vai recolocá-los.

## 9. Pendências e próximos passos
- Parte 03: `ensureProfile` com o conteúdo de A6, controller, rotas, `container`, `app` e `server`.
- Parte 04: o front formata as datas (`2026-06` → `06/2026`) e mostra "atual" quando `endMonth` é `null`.
- `tests/setup.test.ts`, da parte 01, pode sair na parte 03, quando houver testes de rota.

## 10. Histórico
| Data | Mudança |
|---|---|
| 2026-12-16 | Criação |
