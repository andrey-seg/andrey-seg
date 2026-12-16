# Padrão de código full-stack TypeScript — Site de currículo

> **Agente:** leia o arquivo inteiro antes de escrever código. As seções 0–10 são o padrão do dono; a **Parte A**, no fim, descreve o que construir, como aplicar os efeitos e onde o padrão muda para este projeto. O **Anexo** traz o código de referência.

Instruções para o agente de IA que vai escrever código neste repositório.

## 0. Objetivo e postura

O dono deste código está aprendendo a programar e vai fazer a manutenção sozinho depois. Por isso:

- **Siga este padrão à risca**, mesmo quando outra forma parecer mais elegante. Consistência vale mais que esperteza.
- **Explícito acima de curto.** Nada de abstrações genéricas, metaprogramação, decorators, ORMs, injeção automática de dependências, classes base "faz-tudo" ou utilitários que o padrão não prevê.
- **Não adicione dependências** além das listadas na seção 1 sem pedir antes, explicando por quê.
- O projeto é construído **em partes** (seção 10). Cada parte termina com um **relatório em Markdown** na pasta `docs/`, organizado em subpastas por área (`back-end/`, `api/`, `front-end/`...).
- Se o padrão não cobrir um caso, escolha a solução mais simples que siga o espírito dele e **registre a decisão** no relatório da parte.
- Código, nomes, mensagens de erro e commits em **inglês**. Explicações ao dono, em **português**.
- Comentários só para explicar **por quê** (uma regra de negócio, uma armadilha). Nunca para repetir o que o código diz.
- Ao terminar cada parte, escreva o relatório (seção 10) e entregue no chat um resumo curto em português com o link para ele.

## 1. Stack

**Back-end**
- Node.js LTS, `"type": "commonjs"`
- TypeScript **`^6`** (não usar a 7: quebra `ts-jest`)
- `express` (v5), `cors`, `bcryptjs` (não `bcrypt`), `jsonwebtoken`, `pg` (SQL escrito à mão)
- Dev: `tsx`, `jest`, `ts-jest`, `supertest` e os `@types/*` correspondentes

**Front-end**
- Vite com template `react-ts`, React
- Tailwind CSS v4 com `@tailwindcss/vite` (sem `tailwind.config.js` obrigatório; `@import "tailwindcss";` no `index.css`)
- Dev: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`

## 2. Estrutura do monorepo

```
projeto/
├── back-end/
│   ├── .env                    # nunca versionado
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.js
│   └── src/
│       ├── common/             # funções puras (validadores, geração de id, cálculos)
│       ├── enums/              # um enum por arquivo
│       ├── interfaces/         # contratos (IRepository...) e DTOs (I...Dto)
│       ├── models/             # entidades com regras de negócio
│       ├── repositories/
│       │   ├── in-memory/
│       │   └── postgres/
│       │       └── mappers/
│       ├── database/
│       │   ├── connection.ts
│       │   ├── migrate.ts
│       │   └── migrations/     # 001_xxx.sql, 002_xxx.sql...
│       ├── security/           # implementações de hasher e token
│       ├── services/
│       ├── middlewares/
│       ├── controllers/
│       ├── routes/
│       ├── container.ts        # único lugar que conhece as implementações concretas
│       ├── seed.ts
│       ├── app.ts              # monta o express, sem listen
│       ├── server.ts           # container → seed → listen
│       └── tests/
│           ├── common/
│           ├── models/
│           ├── services/
│           ├── routes/
│           └── repositories/
├── front-end/
│   ├── .env                    # VITE_API_URL
│   └── src/
│       ├── types/              # cópias fiéis dos DTOs e enums do back
│       ├── services/           # únicas funções que fazem fetch
│       ├── hooks/              # useXxx: data, loading, error
│       ├── components/         # um componente por arquivo
│       ├── pages/
│       ├── utils/              # funções puras (formatação)
│       ├── index.css
│       └── tests/
│           ├── components/
│           └── hooks/
├── docs/                       # relatórios de cada parte (seção 10)
│   ├── README.md               # índice e status de todas as partes
│   ├── setup/
│   ├── back-end/
│   ├── database/
│   ├── api/
│   ├── front-end/
│   └── deploy/
└── .gitignore                  # node_modules/, dist/, .env
```

## 3. Configuração do back-end

**Scripts do `package.json`**

```json
"scripts": {
  "dev": "tsx watch src/server.ts",
  "typecheck": "tsc --noEmit",
  "build": "tsc",
  "start": "node dist/server.js",
  "test": "jest",
  "migrate": "node dist/database/migrate.js"
}
```

**`tsconfig.json`**

```jsonc
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "nodenext",
    "target": "es2022",
    "lib": ["es2022"],
    "types": ["node", "jest"],
    "esModuleInterop": true,
    "sourceMap": true,
    "strict": true,
    "noUncheckedIndexedAccess": false,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

**`jest.config.js`**: preset do `ts-jest`, `testEnvironment: "node"` e `roots: ["<rootDir>/src"]`.

## 4. Convenções de nomes

| O quê | Padrão | Exemplo |
|---|---|---|
| Classe e seu arquivo | PascalCase, arquivo = classe | `Product.ts` → `class Product` |
| Função utilitária de `common/` e seu arquivo | PascalCase, arquivo = função | `IsValidEmail.ts` → `IsValidEmail()` |
| Interface de contrato | prefixo `I` | `IProductRepository`, `IPasswordHasher` |
| DTO | prefixo `I` + sufixo `Dto` | `IProductDto` |
| Enum | PascalCase, **valores de string** | `ProductStatus.ACTIVE = "ACTIVE"` |
| Atributo privado | prefixo `__` | `__name` |
| Getter | método `getX()`, nome igual ao atributo | `getName()`, `getUpdatedAt()` |
| Validação interna do model | `private static validateX(value: unknown)` | `validatePrice` |
| Hook do front | `useXxx`, arquivo igual | `useProducts.ts` |
| Componente | PascalCase, export nomeado | `ProductCard.tsx` |
| Service do front | camelCase | `productService.ts` |
| Colunas no banco | snake_case | `created_at` |

Regras gerais:
- **Um export principal por arquivo.**
- **Imports sem extensão**: `"../common/IsValidEmail"`, nunca `.js` nem `.ts`.
- O nome do arquivo tem **exatamente** as mesmas maiúsculas do que ele exporta (o deploy roda em Linux).
- Tipos primitivos sempre minúsculos: `string`, `number`, `boolean` (nunca `String`).
- **Nunca `any`** e nunca `as unknown as` para silenciar o compilador. Dados de fora entram como `unknown` e são estreitados com `typeof`, `Array.isArray`, etc.

## 5. Back-end, camada por camada

### 5.1 `common/`: funções puras

- Mesma entrada, mesma saída, sem efeito colateral, sem `new Date()` interno (o "agora" chega por parâmetro).
- Validadores devolvem `boolean` e **nunca lançam erro**. Quem decide lançar é quem chama.
- Regex como constante no topo, com `^` e `$`, **sem a flag `g`**.
- Funções que mudam juntas (compartilham tipo e auxiliares) ficam no mesmo arquivo; funções independentes, cada uma no seu.

```typescript
// src/common/IsValidEmail.ts
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function IsValidEmail(value: string): boolean {
    return EMAIL_PATTERN.test(value);
}
```

```typescript
// src/common/GenerateCustomId.ts
import { randomUUID } from "node:crypto";

export function GenerateCustomId(instance: object): string {
    const className = instance.constructor.name.toLowerCase();
    return `${className}-${randomUUID()}`;
}
```

### 5.2 `enums/`

```typescript
// src/enums/ProductStatus.ts
export enum ProductStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
}
```

### 5.3 `interfaces/`

```typescript
// src/interfaces/IApiResponse.ts
export interface IApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}
```

```typescript
// src/interfaces/IRepository.ts
export interface IRepository<T> {
    findById(id: string): Promise<T | null>;
    findAll(): Promise<T[]>;
    save(entity: T): Promise<T>;
    delete(id: string): Promise<boolean>;
}
```

- Repositório específico **estende** `IRepository<T>` e acrescenta buscas próprias (`findByName`).
- Recurso único (ex.: configurações) **não** estende `IRepository<T>`: tem só `get()` e `save()`.
- DTO = só propriedades primitivas/enums; datas como `string` ISO; datas de calendário como `"YYYY-MM-DD"` e horários como `"HH:mm"`.

### 5.4 `models/`

Regras:
- Atributos `private` com `__`, **`readonly` em todos** os que nenhum método muda.
- Construtor **não recebe** `id`, `status` inicial, `createdAt` nem `updatedAt`: são gerados ou fixados dentro.
- Valida **tudo antes de atribuir**, com métodos `private static validateX(value: unknown)`: primeiro o tipo, depois o formato, depois a regra. `GenerateCustomId(this)` só depois das validações.
- Mensagens de erro dizem a regra (`"Price must be greater than zero"`).
- Valores derivados são calculados no model, não vêm de fora.
- Métodos que mudam estado são `void`, também validam, e lançam erro quando a regra é violada.
- Arrays: tipo interno `readonly T[]`; **copiar na entrada e na saída** (`[...arr]`).
- Datas: o "agora" chega por parâmetro (`now: Date`); dia de calendário montado com `new Date(ano, mês - 1, dia)`, nunca `new Date("YYYY-MM-DD")`.
- `toDTO()` devolve o DTO sem dados sensíveis. O model nunca vai cru para uma resposta HTTP.
- `static restore(props)` (quando houver banco) reconstrói sem gerar nada e sem revalidar, usando `Object.create(Classe.prototype)`. Só os mappers chamam.
- Model **nunca** importa service, repositório ou biblioteca de infraestrutura (bcrypt, pg, express).

```typescript
// src/models/Product.ts
import { GenerateCustomId } from "../common/GenerateCustomId";
import { ProductStatus } from "../enums/ProductStatus";
import { IProductDto } from "../interfaces/IProductDto";

const MIN_NAME_LENGTH = 3;

export class Product {

    private readonly __id: string;
    private readonly __name: string;
    private readonly __price: number;
    private __status: ProductStatus;
    private readonly __createdAt: string;

    constructor(name: string, price: number) {

        Product.validateName(name);
        Product.validatePrice(price);

        this.__id = GenerateCustomId(this);
        this.__name = name.trim();
        this.__price = price;
        this.__status = ProductStatus.ACTIVE;
        this.__createdAt = new Date().toISOString();
    }

    // ---------- validações ----------

    private static validateName(name: unknown): void {
        if (typeof name !== "string" || name.trim().length < MIN_NAME_LENGTH) {
            throw new Error(`Name must have at least ${MIN_NAME_LENGTH} characters`);
        }
    }

    private static validatePrice(price: unknown): void {
        if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
            throw new Error("Price must be a number greater than zero");
        }
    }

    // ---------- mudanças de estado ----------

    deactivate(): void {
        if (this.__status === ProductStatus.INACTIVE) {
            throw new Error("Product is already inactive");
        }
        this.__status = ProductStatus.INACTIVE;
    }

    isActive(): boolean {
        return this.__status === ProductStatus.ACTIVE;
    }

    // ---------- conversões ----------

    toDTO(): IProductDto {
        return {
            id: this.__id,
            name: this.__name,
            price: this.__price,
            status: this.__status,
            createdAt: this.__createdAt,
        };
    }

    // ---------- getters ----------

    getId(): string {
        return this.__id;
    }

    getName(): string {
        return this.__name;
    }

    getPrice(): number {
        return this.__price;
    }

    getStatus(): ProductStatus {
        return this.__status;
    }

    getCreatedAt(): string {
        return this.__createdAt;
    }
}
```

### 5.5 `repositories/`

- Implementam a interface, são `async` e **nunca lançam erro** de "não encontrado": devolvem `null`, `false` ou `[]`.
- Buscas por campos sem diferenciar maiúsculas normalizam o parâmetro.
- **Em memória**: array privado (ou variável única, para recurso único). `save` substitui se o id já existe, senão acrescenta.
- **Postgres**: SQL sempre parametrizado (`$1, $2`), nunca valores concatenados na string. `save` faz *upsert* com `ON CONFLICT`. A conversão linha ↔ model fica no mapper (`toDomain(row)` usa `Model.restore`, `toPersistence(model)`).
- Erros de banco inesperados (conexão, violação de índice único) podem subir: o `try/catch` do service os transforma em `success: false`.

```typescript
// src/repositories/in-memory/InMemoryProductRepository.ts
import { Product } from "../../models/Product";
import { IProductRepository } from "../../interfaces/IProductRepository";

export class InMemoryProductRepository implements IProductRepository {

    private __products: Product[] = [];

    async findById(id: string): Promise<Product | null> {
        return this.__products.find((product) => product.getId() === id) ?? null;
    }

    async findAll(): Promise<Product[]> {
        return [...this.__products];
    }

    async findByName(name: string): Promise<Product | null> {
        const normalized = name.trim().toLowerCase();
        return this.__products.find((product) => product.getName().toLowerCase() === normalized) ?? null;
    }

    async save(product: Product): Promise<Product> {
        const index = this.__products.findIndex((item) => item.getId() === product.getId());
        if (index === -1) {
            this.__products.push(product);
        } else {
            this.__products[index] = product;
        }
        return product;
    }

    async delete(id: string): Promise<boolean> {
        const sizeBefore = this.__products.length;
        this.__products = this.__products.filter((product) => product.getId() !== id);
        return this.__products.length < sizeBefore;
    }
}
```

### 5.6 `services/`

- Dependências pelo construtor, tipadas pela **interface** (nunca pela implementação concreta), guardadas em atributos `private readonly __xxx`.
- Métodos `async`, com `try/catch`, devolvendo `Promise<IApiResponse<T>>`. **Nunca lançam erro para fora**: no `catch`, `{ success: false, error: (error as Error).message }`.
- Validações com **early return**. `success: true` só no caminho feliz.
- Depois de mudar o estado de um model, **sempre** `await repository.save(...)`.
- Devolvem DTOs (`toDTO()`), nunca models.
- O "agora" chega por parâmetro (`now: Date`) quando a regra depende de data.
- Bibliotecas externas (hash, token, e-mail, APIs) entram atrás de uma interface (`IPasswordHasher`, `ITokenService`) injetada no construtor.
- Recursos que não podem revelar existência (login, recurso de outro usuário) usam mensagens genéricas (`"Invalid credentials"`, `"Not found"`).

```typescript
// src/services/ProductService.ts
import { Product } from "../models/Product";
import { IProductRepository } from "../interfaces/IProductRepository";
import { IApiResponse } from "../interfaces/IApiResponse";
import { IProductDto } from "../interfaces/IProductDto";

export class ProductService {

    private readonly __productRepository: IProductRepository;

    constructor(productRepository: IProductRepository) {
        this.__productRepository = productRepository;
    }

    async create(name: string, price: number): Promise<IApiResponse<IProductDto>> {
        try {
            const existing = await this.__productRepository.findByName(name);
            if (existing) {
                return { success: false, error: "A product with this name already exists" };
            }

            const product = new Product(name, price);
            await this.__productRepository.save(product);

            return { success: true, data: product.toDTO() };
        } catch (error) {
            return { success: false, error: (error as Error).message };
        }
    }

    async deactivate(id: string): Promise<IApiResponse<IProductDto>> {
        try {
            const product = await this.__productRepository.findById(id);
            if (!product) {
                return { success: false, error: "Product not found" };
            }

            product.deactivate();
            await this.__productRepository.save(product);

            return { success: true, data: product.toDTO() };
        } catch (error) {
            return { success: false, error: (error as Error).message };
        }
    }
}
```

### 5.7 `security/`, `middlewares/`, `controllers/`, `routes/`

- **Security**: `BcryptPasswordHasher implements IPasswordHasher`; `JwtTokenService implements ITokenService`, com `verify` usando `try/catch` interno e devolvendo `null` para token inválido. Segredos de `process.env`.
- **Middlewares**: `AuthMiddleware` lê `Authorization: Bearer <token>`; inválido → 401 sem chamar `next()`. `RequireRole(role)` é uma função que devolve um middleware; papel errado → 403. Tipar `req.userId` com *declaration merging*, nunca `as any`.
- **Controllers** não têm regra de negócio: leem `req` (só os campos esperados, nunca o `req.body` inteiro, para evitar *mass assignment*), chamam o service e respondem. Métodos como **arrow functions** (para não perder o `this` quando passados ao router).
- **Status HTTP**: `201` criação com sucesso, `200` demais sucessos, `400` `success: false` por padrão, `401` falha de login/token, `403` papel insuficiente, `404` só quando a rota exigir.
- **Routes**: função `createXxxRoutes(controller)` que devolve um `Router`.

```typescript
// src/controllers/ProductController.ts
import { Request, Response } from "express";
import { ProductService } from "../services/ProductService";

export class ProductController {

    private readonly __productService: ProductService;

    constructor(productService: ProductService) {
        this.__productService = productService;
    }

    create = async (req: Request, res: Response): Promise<void> => {
        const { name, price } = req.body;
        const result = await this.__productService.create(name, price);
        res.status(result.success ? 201 : 400).json(result);
    };
}
```

```typescript
// src/routes/ProductRoutes.ts
import { Router } from "express";
import { ProductController } from "../controllers/ProductController";

export function createProductRoutes(controller: ProductController): Router {
    const router = Router();
    router.post("/", controller.create);
    return router;
}
```

### 5.8 `container.ts`, `app.ts`, `server.ts`, `seed.ts`

- **`container.ts`**: único arquivo que faz `new` das implementações concretas. Lê `REPOSITORY_DRIVER` (`memory` | `postgres`) e monta repositórios, segurança e services.
- **`app.ts`**: exporta `createApp(services)`, que monta o Express (`cors` com `CORS_ORIGIN`, `express.json()`, rotas, `GET /health`) e devolve o `app`, **sem `listen`** (o `supertest` usa essa função).
- **`server.ts`**: container → seed → `app.listen(process.env.PORT)`.
- **`seed.ts`**: funções `ensureXxx` **idempotentes** (rodar duas vezes não duplica nada).

### 5.9 Banco (quando houver)

- Migrations numeradas em SQL puro; `migrate.ts` registra as aplicadas numa tabela de controle.
- Regras críticas também no banco: `UNIQUE`, `CHECK`, chaves estrangeiras, índices únicos parciais.
- Um único `Pool` em `database/connection.ts`, com `DATABASE_URL` e SSL controlado por `DATABASE_SSL`.

## 6. Front-end

**HTML e acessibilidade**
- Semântico: `header`, `main`, `nav`, `section`, `ul/li`, `button` para ações, `a` para navegação. Nunca `div` com `onClick`.
- Todo `input` com `label` (`htmlFor` + `id`); grupos de checkbox em `fieldset` + `legend`; item ativo de navegação com `aria-current="page"`.
- Formulários com `<form onSubmit>` + `event.preventDefault()`.

**Tailwind**
- Classes utilitárias no `className`; CSS próprio só global no `index.css`.
- Mobile-first: base para celular, `sm:`/`md:`/`lg:` para telas maiores.
- Nunca montar classe por interpolação: use `Record<Status, string>` com as classes completas.

**React e TypeScript**
- Componentes funcionais, um por arquivo, export nomeado, props em `interface XxxProps`, sem `any`.
- `types/` espelha exatamente os DTOs e enums do back (mesmos nomes de campo).
- **Componentes não chamam `fetch`**: usam hooks, que usam `services/`.
- Services do front: `async`, `try/catch`, devolvem `Promise<IApiResponse<T>>` e nunca lançam; erro de rede vira `{ success: false, error: "..." }`. URL de `import.meta.env.VITE_API_URL`.
- Hooks `useXxx` concentram `data`, `loading`, `error` e as ações.
- Toda tela que busca dados trata **quatro estados**: carregando, erro (com "Tentar de novo"), vazio e sucesso.
- Estado imutável (`[...list, item]`, `{ ...obj, campo }`); valores derivados calculados no render, nunca em `useState` + `useEffect`.
- Listas com `key` = id; inputs controlados (`value` + `onChange`); `useEffect` sempre com array de dependências correto.

```typescript
// src/services/productService.ts
import { IApiResponse } from "../types/IApiResponse";
import { IProductDto } from "../types/IProductDto";

const API_URL = import.meta.env.VITE_API_URL;

export async function getProducts(): Promise<IApiResponse<IProductDto[]>> {
    try {
        const response = await fetch(`${API_URL}/products`);
        return (await response.json()) as IApiResponse<IProductDto[]>;
    } catch {
        return { success: false, error: "Could not reach the server" };
    }
}
```

```typescript
// src/hooks/useProducts.ts
import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { IProductDto } from "../types/IProductDto";

export function useProducts() {
    const [products, setProducts] = useState<IProductDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        const result = await getProducts();
        if (result.success && result.data) {
            setProducts(result.data);
        } else {
            setError(result.error ?? "Unexpected error");
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    return { products, loading, error, reload: load };
}
```

## 7. Testes

- **Back** (Jest): `common/` e `models/` sem mocks; `services/` com repositórios e dependências externas mockados (`jest.fn`, `mockResolvedValue`); `routes/` com `supertest` sobre `createApp` e repositórios em memória novos a cada `beforeEach`; repositórios com **testes de contrato** (uma bateria rodada contra a versão em memória e a Postgres).
- `toThrow` sempre com arrow function: `expect(() => new Product("", 10)).toThrow()`.
- Datas determinísticas: passe `now` fixo, nunca dependa do relógio.
- **Front** (Vitest + Testing Library): testa o que o usuário vê e faz; busca por papel/texto (`getByRole`, `getByLabelText`), nunca por classe CSS; `findBy` para o que aparece depois de algo assíncrono; `await` em toda ação do `userEvent`; services mockados com `vi.mock`.

## 8. Fluxo de trabalho do agente

1. Ordem de construção: back inteiro primeiro (enums/interfaces → common → models → repositórios → services → segurança/middlewares → controllers/rotas → container/app/server/seed), depois o front (types → services → hooks → components → pages).
2. **Depois de cada arquivo**: `npm run typecheck` (de dentro de `back-end/` ou `front-end/`). Não avance com erro.
3. Funções puras e models: confira o comportamento com os testes correspondentes antes de construir em cima deles.
4. Nunca declare uma tarefa concluída sem a saída verde de `npm run typecheck` e `npm run test`.
5. Mudanças pequenas e localizadas; não reformate nem renomeie código que não faz parte da tarefa.
6. Não leia nem exiba o conteúdo de `.env`.
7. Trabalhe **uma parte por vez** (seção 10). Ao fim de cada parte: verificação verde → relatório em `docs/` → atualização do `docs/README.md` → resumo no chat. **Pare e aguarde a confirmação do dono** antes de começar a parte seguinte.

## 9. Proibido (erros que já aconteceram)

- `any` ou `as unknown as` para calar o compilador (escondeu um `toLowercase` que quebrava em execução)
- Chamar função ou getter sem `()` (`randomUUID` em template string, `user.getPasswordHash` no `compare`)
- `String`/`Number`/`Boolean` como tipo
- `new` em interface; `restore` antes de existir banco
- Enum numérico (vira `0`/`1` no JSON e no banco)
- Validar o valor original quando o normalizado é o que será guardado
- `toLocaleLowerCase` para dados (use `toLowerCase`)
- `new Date("YYYY-MM-DD")` para dia de calendário (é UTC)
- Array interno do model devolvido ou guardado sem cópia
- Model importando service; regra de negócio em controller; model cru no `res.json`
- `success: true` em caminho de erro; `save` esquecido após mudar estado; `await` esquecido
- Imports com `.js`; nome de arquivo com maiúsculas diferentes da classe/função
- No front: `onClick={handle()}`, `push` em estado, `useEffect` sem dependências, `fetch` em componente, `key` com índice, input sem `label`, classe Tailwind interpolada, `process.env` em vez de `import.meta.env`

## 10. Divisão em partes e relatórios

O projeto nunca é construído de uma vez. Ele é dividido em **partes pequenas e verificáveis**, e cada parte gera um relatório em Markdown que explica o que foi feito. Esses relatórios são a documentação de manutenção: quem abrir o projeto daqui a meses deve entender cada parte lendo só o relatório dela.

### 10.1 Partes padrão

Ajuste os nomes ao projeto, mas mantenha a ordem e a granularidade. Se uma parte ficar grande demais (mais de ~10 arquivos), divida em duas.

| Nº | Parte | Pasta do relatório | Conteúdo |
|---|---|---|---|
| 01 | Setup | `docs/setup/` | monorepo, dependências, `tsconfig`, scripts, Jest, `.gitignore`, `.env.example` |
| 02 | Domínio | `docs/back-end/` | enums, interfaces, DTOs, funções de `common/` |
| 03 | Models | `docs/back-end/` | entidades, validações, regras de negócio |
| 04 | Repositórios em memória | `docs/back-end/` | implementações em memória |
| 05 | Services | `docs/back-end/` | orquestração, `IApiResponse`, regras que dependem de dados |
| 06 | Segurança | `docs/back-end/` | hasher, token, middlewares de autenticação e papel |
| 07 | API | `docs/api/` | controllers, rotas, `app.ts`, `server.ts`, `container.ts`, seed |
| 08 | Banco de dados | `docs/database/` | migrations, `connection.ts`, mappers, repositórios Postgres, `restore` |
| 09 | Front: base | `docs/front-end/` | Vite, Tailwind, `types/`, `services/`, `utils/` |
| 10 | Front: hooks e componentes | `docs/front-end/` | hooks, componentes reutilizáveis |
| 11 | Front: páginas e fluxos | `docs/front-end/` | páginas, navegação, integração com a API |
| 12 | Deploy | `docs/deploy/` | build, variáveis de ambiente, hospedagem do back, do front e do banco |

Os testes de cada parte são escritos **na própria parte** e relatados no mesmo relatório.

### 10.2 Nome e local dos arquivos

- Um relatório por parte: `docs/<área>/<NN>-<nome-da-parte>.md`, com o número global da tabela acima e o nome em minúsculas com hífens.
  - Exemplos: `docs/setup/01-setup.md`, `docs/back-end/03-models.md`, `docs/api/07-api.md`.
- Se uma parte for refeita ou estendida depois, **atualize o mesmo relatório** e acrescente uma entrada na seção "Histórico" dele. Não crie um arquivo novo.
- Relatórios escritos em **português**; nomes de arquivos, classes, métodos e trechos de código como estão no código (inglês).
- Diagramas em **Mermaid** dentro do próprio `.md`, quando ajudarem (fluxo de uma requisição, relação entre camadas, tabelas do banco).

### 10.3 Índice `docs/README.md`

Mantido atualizado ao fim de cada parte:

```markdown
# Documentação do projeto

| Nº | Parte | Status | Relatório |
|---|---|---|---|
| 01 | Setup | ✅ concluída | [01-setup](setup/01-setup.md) |
| 02 | Domínio | ✅ concluída | [02-dominio](back-end/02-dominio.md) |
| 03 | Models | 🟡 em andamento | [03-models](back-end/03-models.md) |
| 04 | Repositórios em memória | ⬜ a fazer | |

## Como rodar
(comandos para instalar, rodar em desenvolvimento, testar e fazer build)
```

### 10.4 Modelo de relatório

Todo relatório segue esta estrutura, nesta ordem. Seções que não se aplicam ficam com "Não se aplica" (não são removidas), para todos os relatórios terem o mesmo formato.

````markdown
# NN — Nome da parte

**Status:** ✅ concluída · **Data:** AAAA-MM-DD · **Área:** back-end

## 1. Objetivo
O que esta parte resolve, em 2 ou 3 frases.

## 2. Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `src/models/Product.ts` | entidade Product: validações de nome e preço, desativação |

## 3. Como funciona
Explicação em português de como as peças se conectam, do ponto de vista de quem vai dar manutenção.
Diagrama Mermaid quando houver fluxo entre camadas.

## 4. Regras de negócio implementadas
- Regra, em linguagem simples → onde está no código (`Product.validatePrice`).

## 5. Contrato
- Back-end: assinaturas públicas (métodos, DTOs, retornos `IApiResponse<T>`).
- API: tabela de endpoints (método, rota, proteção, corpo, respostas com status e exemplo de JSON).
- Front-end: props de cada componente, retorno de cada hook.

## 6. Decisões tomadas
| Decisão | Motivo | Alternativa descartada |
|---|---|---|

## 7. Verificação
- Comandos executados e resultado resumido (`npm run typecheck`: sem erros; `npm run test`: 24 testes passando).
- Lista dos testes desta parte e o que cada grupo cobre.

## 8. Como dar manutenção
- "Para mudar X, altere Y" — os pontos de mudança mais prováveis.
- Armadilhas conhecidas desta parte.

## 9. Pendências e próximos passos
- O que ficou de fora de propósito e em qual parte será feito.

## 10. Histórico
| Data | Mudança |
|---|---|
| AAAA-MM-DD | Criação |
````

### 10.5 Regras dos relatórios

- O relatório descreve o **código que existe**, não o que foi planejado. Escreva-o **depois** da verificação verde.
- Nada de segredos: nunca copie valores de `.env`, tokens, senhas ou hashes. Liste só os **nomes** das variáveis de ambiente.
- Trechos de código só quando forem essenciais para entender (no máximo ~15 linhas cada); o resto é referência ao arquivo.
- Se o relatório de uma parte anterior ficar desatualizado por causa da parte atual, atualize-o e registre no "Histórico" dele.

---

# PARTE A — O projeto: site de currículo de Andrey Segobia

Esta parte é específica deste repositório. Quando ela conflitar com o padrão acima, **vale a Parte A**, e só no ponto que ela cita.

## A0. Objetivo

Recriar, em **TypeScript + Vite + React**, o protótipo de alta fidelidade já aprovado: página única, tema escuro, versões desktop e celular, com os efeitos descritos em A5. Substitui o site atual (https://andrey-seg.github.io/andrey-seg/).

Fonte da verdade visual, nesta ordem: (1) protótipo em `docs/referencia/alta-fidelidade/`, se o dono tiver colocado lá; (2) o código de referência do Anexo; (3) o texto desta parte. Não invente seções, textos, cargos, datas ou números.

## A1. Escopo do back-end

O back-end é pequeno e **somente leitura**. Siga as camadas da seção 5, aplicadas só ao recurso único `Profile`:

- `interfaces/`: `IProfileDto` (e DTOs filhos), `IProfileRepository` com apenas `get()` e `save()`, `IApiResponse<T>`.
- `models/Profile.ts`, `repositories/in-memory/InMemoryProfileRepository.ts`, `services/ProfileService.ts` (`get()`), `controllers/ProfileController.ts`, `routes/ProfileRoutes.ts`.
- `seed.ts`: `ensureProfile` idempotente com o conteúdo de A6.
- Endpoints: `GET /profile` e `GET /health`.
- **Não usar** neste projeto: autenticação, `security/`, middlewares de papel, Postgres, migrations, `bcryptjs`, `jsonwebtoken`, `pg`. `REPOSITORY_DRIVER` aceita só `memory`.

## A2. Dependências autorizadas além da seção 1

Autorizadas pelo dono; não precisa perguntar de novo:

| Pacote | Para quê |
|---|---|
| `shadcn` (só a CLI, via `npx`) | instalar os componentes de efeito |
| `gsap`, `@gsap/react` | Showcase Pointer |
| `ogl` | FaultyTerminal |

Se a CLI pedir mais algum pacote (`clsx`, `tailwind-merge` etc.), pare e pergunte.

**Exceção de estilo:** os arquivos instalados pela CLI são código de terceiros. Coloque-os em `front-end/src/vendor/`, mantenha os cabeçalhos de licença e não os reescreva para se adequar às regras de nomes, CSS só no `index.css` ou um export por arquivo. A proibição de `any` e de `as unknown as` continua valendo para o **seu** código. Se o código de terceiros não passar no `typecheck`, pare e mostre o erro ao dono.

Cada componente de terceiros é usado por um componente seu, em `components/`, que segue o padrão. O resto da aplicação nunca importa de `vendor/` diretamente.

## A3. Identidade visual

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#0e0e0e` | fundo |
| `surface` | `#161616` | cartões, lateral, rodapé |
| `line` | `#2a2a2a` | bordas e divisores |
| `accent` | `#c8f55a` | destaque, botão principal |
| `accent2` | `#5af5c8` | hover, foco, datas |
| `ink` | `#e8e8e0` | texto |
| `muted` | `#888888` | texto secundário (corpo de cartão: `#b0b0a8`) |

Declare os tokens com `@theme` do Tailwind v4 no `index.css`. **Não troque as cores.**

Fontes: **Apfel Grotezk** (títulos e nome, peso 700, sem itálico; arquivos `.woff2` Regular e Fett em `front-end/public/fonts/`, licença OFL, fornecidos pelo dono), **Space Mono** (rótulos, botões, datas), **DM Sans** 300/400/500 (texto corrido).

## A4. Layout da página

Ordem das seções. Mobile-first: tudo em uma coluna no celular.

1. **Hero** (`header`): "-- currículo 2026", nome "Andrey" / "Segobia" (segunda linha em `accent`), "Desenvolvedor Full Stack | Back-end | Node.js", "Nova Andradina, MS", botões "Entrar em contato" (`#contato`) e "Ver projetos" (`#projetos`). Palavra **DEV** grande, só contorno em `accent`, mesmo fundo, levemente "enfiada" para fora no canto superior direito, com máscara que some para baixo. 200px no desktop, 130px no celular.
2. **Sobre mim**
3. **Experiência** (esquerda) + lateral `surface` (direita, 420px) com **Formação, Certificações, Prêmios, Idiomas**. No celular a lateral vai para baixo.
4. **Projetos** e, abaixo, **Projetos acadêmicos (IFMS)**: um cartão **embaixo do outro, em uma coluna também no desktop**. Sem lateral cinza nesta seção.
5. **Tecnologias**: faixa de selos em movimento + lista por categoria.
6. **Soft skills**: grade de 3 colunas no desktop, 1 no celular; cartões grandes (mín. 170px) com descrição curta, clicáveis (`details`/`summary`). Abaixo, "Próximos objetivos".
7. **Rodapé** `#contato`: "Vamos conversar?", E-mail, LinkedIn, GitHub, Baixar PDF, e a linha de contato. Terminal falho ao fundo, **somente aqui**.

## A5. Efeitos: como aplicar cada um

Regra geral: todo efeito respeita `prefers-reduced-motion`, pausa quando a aba está oculta ou o elemento sai da tela, libera listeners, `requestAnimationFrame` e contexto WebGL no desmonte, e nunca impede o conteúdo de ser lido ou clicado.

**Antes de usar qualquer biblioteca:** leia o arquivo instalado em `vendor/` e confirme nomes e tipos das props. As listas abaixo foram conferidas em dezembro de 2026, mas o registro pode mudar.

### Preparação (uma vez)

1. Em `front-end/`, configure o alias `@/*` → `src/*` no `tsconfig` e no `vite.config.ts` (a CLI exige). No **seu** código continue usando imports relativos.
2. `npx shadcn@latest init`. Depois confira o `index.css`: os tokens de A3 não podem ser sobrescritos pelo tema do shadcn.

### A5.1 Loader "AY" (vidro em fatias) — antes da página

Aparência aprovada: as letras **A** e **Y** fatiadas em 18 discos de vidro, degradê `accent2` (baixo) → `accent` (cima), cartão iluminado atrás, **meio inclinado para a frente e pontas levemente caídas**, barra de progresso embaixo.

- **Implemente a partir do Anexo B** (shader WebGL2 próprio). É esta a versão aprovada: o Glass Slab Logo, da ReactDrops, não lista uma prop para essa curvatura, e um visual imitando os ajustes dele foi testado e recusado pelo dono.
- Componente `GlassLoader.tsx` com props `ready: boolean` e `onDone: () => void`. Shader em `utils/glassShader.ts`, geometria das letras em `utils/sliceLetters.ts` (função pura, com teste).
- Fica na tela no mínimo 1,6 s e até `ready` (dados de `GET /profile` carregados). Clique dispensa. Se a API falhar, sai e mostra o estado de erro com "Tentar de novo". O servidor pode demorar a acordar: depois de 4 s, mostre "Acordando o servidor…".
- Sem WebGL2: mostrar "AY" em texto.
- Biblioteca original, **somente se o dono pedir** para trocar: `npx shadcn@latest add https://reactdrops.dev/r/glass-slab-logo.json` e `<GlassSlabLogo logo="/logo.svg" colors={["#c8f55a", "#5af5c8"]} backgroundColor="#0e0e0e" slabs={22} height={520} aria-label="AY" />`.

### A5.2 Fundo do rodapé — React Bits FaultyTerminal

```bash
npx shadcn@latest add @react-bits/FaultyTerminal-TS-CSS
```

Componente seu: `FooterBackground.tsx`, `absolute inset-0`, atrás do conteúdo do rodapé. Configuração pedida pelo dono:

```tsx
<FaultyTerminal
  tint="#A7EF9E"
  glyphs="blocks"
  scale={4}
  digitSize={1.2}
  timeScale={0.7}
  brightness={0.75}
  glow={0.5}
  persistence={0.23}
  mouseStrength={0.5}
  mouseGlow={0.6}
  curvature={0.13}
  vignette={0.48}
  clickEffect="glitch"
  flickerAmount={1.6}
  chromaticAberration={2.2}
  pause={reducedMotion || !visible}
/>
```

Monte o componente só quando o rodapé estiver perto da tela (`IntersectionObserver`). Os links do rodapé precisam continuar clicáveis e legíveis (contraste AA). No protótipo há uma imitação em CSS (pontos verdes); no site real use a biblioteca.

### A5.3 Selos das tecnologias — ReactDrops Enamel Badge

```bash
npx shadcn@latest add https://reactdrops.dev/r/enamel-badge.json
```

- Componente seu: `TechBadge.tsx`. Configuração pedida: `rotation={5.87} tilt={17.76} yaw={-8.26}`, com `finish="gold"` e `backing="#101012"`.
- Ícones **oficiais** do Devicon (MIT), versão `original`, salvos em `front-end/public/logos/`: `html5`, `css3`, `javascript`, `typescript`, `nodejs`, `python`, `java`, `git`, `github`, `vscode`. Peça permissão ao dono antes de baixar. O do GitHub é preto: precisa de contorno claro.
- SQL, REST APIs, POO e Lógica não têm logo oficial: use os desenhos do Anexo C.
- **Sem borda** no item. **Nome embaixo** do selo. No hover/foco, a inclinação vai a zero (anime `rotation`, `tilt`, `yaw` para 0).
- Desempenho: são 14 selos. Use `useEnamelBadgeCache` compartilhado, `interactive={false}` na faixa e não duplique canvases sem necessidade para o movimento contínuo.
- **Faixa:** movimento horizontal infinito (36 s por volta), pausa no hover e no foco, bordas laterais esmaecidas. Com movimento reduzido, vira grade parada. A cópia usada para o loop é `aria-hidden` e fora da ordem de tabulação.

**Janela da tecnologia** (clique no selo): selo grande **em cima**, nome e texto (A6) **embaixo**, janela ampla e centralizada; o selo gira conforme a região onde o mouse passa; botão "Fechar", tecla Esc e clique fora fecham; o foco volta para o selo. Use `<dialog>` controlado por estado. **Não** use âncora + CSS `:target` (já falhou no protótipo).

### A5.4 Ponteiro "você" — ReactDrops Showcase Pointer

```bash
npx shadcn@latest add https://reactdrops.dev/r/showcase-pointer.json
```

O dono quer **apenas a aparência**: o ponteiro **é o cursor do próprio usuário**, seta nas cores do site com a etiqueta "você".

- O componente original anima cursores de demonstração por roteiro. **Não use roteiros**, não simule cliques, não chame `.click()`, não dispare eventos, não navegue nem envie formulários a partir de `onCursorPress`.
- Reaproveite a etiqueta e o CSS de `vendor/` e faça o movimento num hook seu, `useFollowPointer`, escutando `pointermove` (Anexo D). Se a parte visual não puder ser separada, use o desenho do Anexo D e avise o dono.
- Camada `position: fixed`, `pointer-events: none`, `aria-hidden`. Só em `(hover: hover) and (pointer: fine)`; nunca no toque. O cursor nativo só é escondido depois do primeiro movimento.

### A5.5 Efeitos sem biblioteca

| Efeito | Regra |
|---|---|
| Nome digitando | "Andrey" (1 s, 6 passos) e depois "Segobia" (1,2 s, 7 passos), com `clip-path` |
| Scroll em Experiência | cargos aparecem em ordem; a linha à esquerda **cresce junto** e passa **atrás** dos pontos verdes |
| Scroll em Projetos | cartões aparecem um a um, na ordem |
| Cartão de projeto no hover | borda `accent`, desloca 4px |
| Soft skills no hover | leve inclinação 3D e sombra |

`animation-timeline: view()` não existe em todo navegador: use `@supports` e deixe o conteúdo visível como padrão.

## A6. Conteúdo (fonte: currículo do dono)

### Sobre mim

```text
Sobre mim
Desenvolvedor Full Stack com foco em back-end e APIs REST. Experiência acadêmica (IFMS) no desenvolvimento de APIs com Node.js, NestJS e Express, com persistência em bancos relacionais PostgreSQL e MySQL. Desenvolve e publica aplicações web em produção para os setores de agronegócio e saúde, com React, TypeScript, Vite e testes unitários automatizados em Jest. Aplica POO, princípios SOLID, Clean Code e Design Patterns. Possui experiência em suporte técnico e infraestrutura de redes. Graduando em Análise e Desenvolvimento de Sistemas pelo IFMS.
```

### Experiência

```text
Experiência
Desenvolvedor Full Stack (autônomo)
06/2026 – atual · Nova Andradina, MS
Desenvolvimento e publicação de aplicações web em produção com React, TypeScript e Vite (AgroCal e Calculadora de Amoxicilina).
Atuação no ciclo completo: levantamento de requisitos, desenvolvimento, testes, deploy e manutenção.
Testes unitários automatizados com Jest; versionamento com Git e GitHub e publicação de projetos open source.
Atendente de Atendimento ao Cliente
Logos Serviços (terceirizada da Energisa) · 02/2026 – 06/2026
Análise, aprovação e encaminhamento de solicitações de ligação à rede elétrica em sistemas corporativos.
Jovem Aprendiz
Eletrocal Indústria e Comércio de Materiais Elétricos · 08/2025 – 03/2026
Programa Jovem Aprendiz em indústria de fios e componentes elétricos.
Assistente de TI (Suporte Técnico e Infraestrutura)
JBS · 03/2025 – 09/2025
Suporte técnico e help desk aos usuários do ambiente corporativo, com resolução de problemas de conectividade de rede (troubleshooting).
Reorganização da infraestrutura de rede interna, facilitando a manutenção do ambiente.
Cabeamento de rede e instalação de novos pontos de acesso interligados ao servidor local.
```

### Formação, Certificações, Prêmios, Idiomas

```text
Formação
Tecnologia em Análise e Desenvolvimento de Sistemas
IFMS · 03/2025 – 12/2027 (em andamento)
Técnico em Agropecuária (Ensino Médio Integrado)
IFMS · 03/2022 – 12/2025
Certificações
AWS Academy Graduate – Cloud Foundations
Amazon Web Services
Startup Day
Sebrae
Prêmios
Finalista da 14ª edição do Campus Mobile, com startup de tecnologia para o agronegócio
Instituto Claro
Finalista
Samsung Ocean
Idiomas
Português
Nativo
Inglês
Fluente (C2)
Espanhol
Básico
Italiano
Básico
```

### Projetos

```text
Projetos
TypeScript · React · Vite · Jest · Git · Render
AgroCal – Calculadora Agrícola de Campo
Aplicação web responsiva com 50 funções agronômicas para uso no campo, com processamento no próprio dispositivo.
Testes unitários automatizados em Jest; versionamento com Git e GitHub e deploy no Render.
Em produção: agrocal.onrender.com
TypeScript · Vite · Jest
Calculadora de Amoxicilina (open source)
Cálculo de dose por peso corporal (mg/kg/dia), com divisão em 2, 3 ou 4 tomadas diárias.
Testes unitários automatizados com Jest para validar os cálculos de dose.
Em produção: calculadoradeamoxilina.onrender.com
Python · Streamlit · Pandas · API OpenRouteService
AgroRoute – Otimizador de Rotas Agrícolas
Aplicação web que gera rotas otimizadas para o transporte de commodities agrícolas, integrada a uma API externa de rotas.
Redução de até 25% no custo total de transporte com o uso de rotas alternativas.
Repositório: github.com/andrey-seg/Projeto-agroRoute-strem
Java · POO · SOLID
Automação de Cálculos Agrários
Scripts que automatizam cálculos financeiros e operacionais do agronegócio, entregando o resultado em poucos segundos.
Repositório: github.com/andrey-seg/Script-agro
Projetos acadêmicos (IFMS)
NestJS · TypeScript
API REST de Cadastro de Filmes
API REST para cadastro e gerenciamento de filmes, estruturada em módulos, controllers e services do NestJS.
Node.js · Express.js · PostgreSQL · MySQL · SQL
APIs REST com Node.js e Express
Desenvolvimento de APIs REST com persistência em bancos relacionais PostgreSQL e MySQL.
Modelagem de banco de dados relacional e escrita de consultas SQL.
TypeScript · Design Patterns
Gerenciamento de Tickets de Eventos
Sistema de gerenciamento de tickets de eventos aplicando Design Patterns e princípios de POO.
```

### Habilidades técnicas

- **Linguagens:** JavaScript, TypeScript, Python, Java, SQL
- **Back-end:** Node.js, NestJS, Express.js, APIs REST, integração de APIs, web scraping (Puppeteer)
- **Front-end:** React, Vite, HTML5, CSS3, Tailwind CSS, design responsivo
- **Banco de dados:** PostgreSQL, MySQL, modelagem relacional
- **Testes e boas práticas:** Jest (testes unitários), POO, SOLID, Clean Code, Design Patterns
- **Cloud e ferramentas:** AWS, Git, GitHub, Linux, deploy de aplicações web (Render)
- **Dados e automação:** Python, Pandas, Streamlit, automação de processos
- **Infraestrutura:** Suporte técnico, help desk, redes TCP/IP, troubleshooting, Windows, Linux

### Texto da janela de cada tecnologia (nesta ordem na faixa)

- **HTML5:** Linguagem de marcação que estrutura o conteúdo de uma página: títulos, textos, links, imagens e formulários.
- **CSS3:** Define o visual da página: cores, tipografia, layout, responsividade e animações.
- **JavaScript:** Linguagem que dá interatividade às páginas e também roda em servidores.
- **TypeScript:** JavaScript com tipos: ajuda a achar erros antes de rodar o código e deixa projetos grandes mais seguros.
- **Node.js:** Ambiente que executa JavaScript fora do navegador, usado para criar back-ends, APIs e ferramentas.
- **Python:** Linguagem de leitura simples, boa para automação, análise de dados e algoritmos, como o otimizador de rotas.
- **Java:** Linguagem orientada a objetos, robusta e muito usada em sistemas corporativos. Aqui, nos scripts de cálculo agropecuário.
- **SQL:** Linguagem para consultar, inserir e organizar dados em bancos relacionais.
- **Git:** Controle de versão: registra o histórico do código e permite trabalhar em ramificações sem perder nada.
- **GitHub:** Plataforma que hospeda repositórios Git e facilita colaboração, revisão de código e publicação de projetos.
- **VS Code:** Editor de código leve e extensível, com depuração e Git integrados.
- **REST APIs:** Padrão para sistemas conversarem pela web usando requisições HTTP e dados em JSON.
- **POO:** Programação orientada a objetos: organiza o código em classes e objetos para reaproveitar e manter com facilidade.
- **Lógica:** Base de toda programação: decompor um problema em passos claros e resolvê-lo com algoritmos.

### Soft skills

- **Trabalho em equipe:** Colaboro bem com pessoas de diferentes áreas.
- **Comunicação clara:** Explico ideias técnicas de forma simples e direta.
- **Organização:** Mantenho prazos, documentos e processos em ordem.
- **Proatividade:** Antecipo problemas e busco soluções sem esperar.
- **Aprendizado contínuo:** Estudo novas tecnologias o tempo todo.
- **Resolução de problemas:** Analiso o cenário e encontro caminhos práticos.

O conteúdo expandido ainda não foi fornecido. **Não invente exemplos**: peça ao dono; sem texto, o cartão não é expansível.

**Próximos objetivos:** Em busca de aprofundamento em React, bancos NoSQL e DevOps.

### Contato

- E-mail: andrey.segobia.pro@gmail.com
- Telefone: (67) 99611-7082
- Local: Nova Andradina, MS, Brasil
- LinkedIn: https://linkedin.com/in/andrey-segobia-6702a0359
- GitHub: https://github.com/andrey-seg

## A7. Deploy e segurança

- Front: GitHub Pages do repositório atual (`base: "/andrey-seg/"` no Vite). Back: Render. `VITE_API_URL` e `CORS_ORIGIN` por variável de ambiente.
- O telefone e o e-mail ficarão públicos. Confirme com o dono antes do primeiro deploy.
- `public/curriculo-andrey-segobia.pdf` é fornecido pelo dono; "Baixar PDF" é um `a` com `download`. Sem o arquivo, não mostre o botão.
- Componentes da ReactDrops têm licença própria, que restringe redistribuí-los como biblioteca: mantenha os cabeçalhos e avise o dono antes de tornar o repositório público.

## A8. Partes deste projeto (substitui a tabela 10.1)

| Nº | Parte | Pasta | Conteúdo |
|---|---|---|---|
| 01 | Setup | `docs/setup/` | monorepo, dependências, configs |
| 02 | Domínio e Profile | `docs/back-end/` | DTOs, model, repositório em memória, service |
| 03 | API | `docs/api/` | controller, rotas, `app`, `server`, `container`, seed |
| 04 | Front: base | `docs/front-end/` | Vite, Tailwind, tokens, fontes, `types/`, `services/`, `useProfile` |
| 05 | Front: seções | `docs/front-end/` | as sete seções, sem efeitos, desktop e celular |
| 06 | Efeitos CSS | `docs/front-end/` | A5.5 e janela de tecnologia |
| 07 | Loader | `docs/front-end/` | A5.1 |
| 08 | Bibliotecas de efeito | `docs/front-end/` | A5.2, A5.3, A5.4, uma de cada vez |
| 09 | Deploy | `docs/deploy/` | A7 |

## A9. Pronto quando

- `typecheck` e `test` verdes nos dois projetos.
- 390px e 1280px sem rolagem horizontal nem texto cortado.
- Tudo utilizável por teclado; com movimento reduzido, nada se move sozinho.
- Os quatro estados (carregando, erro, vazio, sucesso) funcionam.
- O dono comparou com o protótipo e aprovou cada efeito. Diga com clareza o que você **não** conseguiu testar (ex.: GPU real, celular físico).

**Comece agora pela parte 01 e pare ao terminá-la.**

---

# ANEXO — Código de referência

Vem do protótipo, que **não é React**. Use os valores, o shader e a matemática; reescreva a estrutura no padrão das seções 4 a 6 (componentes, hooks, `ref` em vez de `document.querySelector`, sem `any`). Trate como dados de referência, não como arquivos para colar.

## Anexo A — CSS dos efeitos e medidas

```css
/* Apfel Grotezk © Collletttivo — SIL Open Font License 1.1 */
body{margin:0;background:#0e0e0e}
a{color:#c8f55a}a:hover{color:#5af5c8}
*{box-sizing:border-box}
h1,h2,h3,p,ul,ol{margin:0;padding:0}ul,ol{list-style:none}
a:focus-visible{outline:2px solid #5af5c8;outline-offset:3px}
.d{font-family:'Apfel Grotezk','DM Sans',sans-serif;font-weight:400}
.m{font-family:'Space Mono',monospace}
.s{padding:72px 96px;border-top:1px solid #2a2a2a;display:flex;flex-direction:column;gap:32px}
h2{font-family:'Apfel Grotezk','DM Sans',sans-serif;font-weight:400;font-size:36px;line-height:1.15}
h3{font-size:16px;font-weight:500;line-height:1.4}
.t{font-size:14px;color:#b0b0a8}
.btn{min-height:48px;padding:0 22px;border:1px solid #2a2a2a;border-radius:2px;display:flex;align-items:center;justify-content:center;font-family:'Space Mono',monospace;font-size:13px;text-decoration:none;background:#161616;color:#e8e8e0;transition:border-color .2s,color .2s}
a.btn:hover,button.btn:hover{cursor:pointer;border-color:#c8f55a;color:#c8f55a}
a.btn.go{background:#c8f55a;border-color:#c8f55a;color:#0e0e0e;font-weight:700}
a.btn.go:hover{background:#5af5c8;border-color:#5af5c8;color:#0e0e0e}
.job{position:relative;padding:0 0 36px 28px;border-left:1px solid #2a2a2a;display:flex;flex-direction:column;gap:8px}
.job::before{content:'';position:absolute;left:-5px;top:6px;width:9px;height:9px;border-radius:50%;background:#c8f55a}
.job:last-child{padding-bottom:0;border-color:transparent}
.card{background:#161616;border:1px solid #2a2a2a;border-left:3px solid #2a2a2a;border-radius:2px;padding:22px 24px;display:flex;flex-direction:column;gap:8px;transition:border-color .3s,transform .3s}
.card:hover{border-color:#c8f55a;transform:translateX(4px)}
@keyframes reveal{from{opacity:0;transform:translateY(48px)}to{opacity:1;transform:none}}
@supports (animation-timeline:view()){#projetos .card{animation:reveal linear backwards;animation-timeline:view();animation-range:entry 0% entry 55%}}
@media (prefers-reduced-motion:reduce){#projetos .card{animation:none}}
#experiencia .job{border-left-color:transparent}
#experiencia .job::after{content:'';position:absolute;left:-1px;top:0;bottom:0;width:1px;background:#2a2a2a;transform-origin:top}
#experiencia .job:last-child::after{display:none}
#experiencia .job::before{z-index:1}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@supports (animation-timeline:view()){#experiencia .job{animation:reveal linear backwards;animation-timeline:view();animation-range:entry 0% entry 55%}#experiencia .job::after{animation:grow linear backwards;animation-timeline:view();animation-range:entry 10% entry 100%}}
@media (prefers-reduced-motion:reduce){#experiencia .job,#experiencia .job::after{animation:none}}
.side li{border-top:1px solid #2a2a2a;padding:14px 0;display:flex;justify-content:space-between;gap:12px;font-size:14px}
.sk{background:#161616;border:1px solid #2a2a2a;border-top-color:#c8f55a;border-radius:2px;transition:border-color .3s,transform .35s ease,box-shadow .35s ease}.sk:hover,.sk[open]{border-color:#c8f55a}.sk:hover{transform:perspective(800px) rotateX(4deg) rotateY(-6deg) scale(1.04);box-shadow:0 18px 32px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12)}.sk summary{list-style:none;cursor:pointer;padding:28px 24px;min-height:170px;display:flex;flex-direction:column;gap:10px;position:relative}.sk summary::-webkit-details-marker{display:none}.sk summary::after{content:'+';position:absolute;right:20px;top:20px;font-family:'Space Mono',monospace;color:#c8f55a}.sk[open] summary::after{content:'–'}.sk summary:focus-visible{outline:2px solid #5af5c8;outline-offset:-2px}.sk h3{font-size:18px;padding-right:28px}.sk .more{padding:0 24px 28px;font-size:14px;color:#b0b0a8}.tag{font-family:'Space Mono',monospace;font-size:13px;padding:12px 22px;border:1px solid #2a2a2a;border-radius:2px;white-space:nowrap;color:#e8e8e0}
.tag:hover{border-color:#5af5c8;color:#5af5c8}
.belt{display:flex;width:max-content;animation:run 36s linear infinite}
.belt ul{display:flex;gap:12px;padding-right:12px}
.view:hover .belt{animation-play-state:paused}
.dev{font-family:'Apfel Grotezk','DM Sans',sans-serif;font-size:200px;line-height:1;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px #c8f55a;-webkit-mask-image:linear-gradient(#000 20%,transparent 95%);mask-image:linear-gradient(#000 20%,transparent 95%);animation:appear 1.6s ease both;user-select:none}
.tw{display:inline-block;animation:type 1s steps(6,end) .3s both}.tw2{animation:type 1.2s steps(7,end) 1.4s both}
@keyframes type{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -10% 0 0)}}
@keyframes run{to{transform:translateX(-50%)}}
.ft{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,rgba(200,245,90,.55) 1.3px,transparent 1.8px);background-size:14px 14px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 25%,transparent 50%,#000 75%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 25%,transparent 50%,#000 75%,transparent 100%);-webkit-mask-size:100% 200%;mask-size:100% 200%;animation:ftdrift 9s linear infinite;opacity:.45}
.ft2{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,0,0,.28) 0,rgba(0,0,0,.28) 1px,transparent 1px,transparent 3px),radial-gradient(ellipse at 60% 40%,transparent 35%,#0e0e0e 100%);animation:ftflick 5s steps(1) infinite}
@keyframes ftdrift{from{-webkit-mask-position:0 0;mask-position:0 0}to{-webkit-mask-position:0 200%;mask-position:0 200%}}
@keyframes ftflick{0%,92%,100%{opacity:1}93%{opacity:.7}95%{opacity:1}97%{opacity:.8}}
@media (prefers-reduced-motion:reduce){.ft,.ft2{animation:none}}
@keyframes appear{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.tw{animation:none}.sk:hover{transform:none}.dev,.belt{animation:none}.belt{width:auto}.belt ul{flex-wrap:wrap}.belt ul+ul{display:none}}
.tag{display:flex;align-items:center;gap:14px}
.pin{position:relative;width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:12px;font-family:'Space Mono',monospace;font-size:13px;font-weight:700;color:#0e0e0e;background:linear-gradient(145deg,#e4ff9a,#c8f55a 45%,#5af5c8);border:2px solid #e8e8e0;box-shadow:0 0 0 1px #888,0 6px 10px rgba(0,0,0,.6),inset 0 2px 3px rgba(255,255,255,.8),inset 0 -3px 4px rgba(0,0,0,.35);transform:perspective(300px) rotateX(17.76deg) rotateY(-8.26deg) rotate(5.87deg);transition:transform .3s}
.pin::after{content:'';position:absolute;left:3px;right:3px;top:2px;height:42%;border-radius:9px 9px 14px 14px;background:linear-gradient(rgba(255,255,255,.55),transparent)}
.tag:hover .pin{transform:perspective(300px) rotate(0deg)}
@media (prefers-reduced-motion:reduce){.pin{transition:none}}
.tag{gap:16px;padding:14px 26px 14px 16px;border-radius:40px 14px 14px 40px}
.pin{width:58px;height:58px;border-radius:50%;color:#c8f55a;background:radial-gradient(circle at 32% 25%,#3a3a3a,#151515 70%);border:3px solid #e4ff9a;box-shadow:0 0 0 2px #0e0e0e,0 0 0 3px #5af5c8,0 10px 14px rgba(0,0,0,.6),inset 0 3px 4px rgba(255,255,255,.25),inset 0 -6px 10px rgba(0,0,0,.6)}
.pin::after{left:7px;right:7px;top:4px;height:38%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.28),transparent)}
.pin svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;position:relative;z-index:1}
.pin svg text{fill:currentColor;stroke:none;font-family:'Space Mono',monospace;font-weight:700;font-size:10px}
.tag:hover .pin{color:#5af5c8}
.belt ul{padding-top:16px;padding-bottom:16px}
.logo{position:relative;width:58px;height:58px;flex:none;transform:perspective(300px) rotateX(17.76deg) rotateY(-8.26deg) rotate(5.87deg);transition:transform .35s ease;filter:drop-shadow(1.5px 0 0 #e8c25a) drop-shadow(-1.5px 0 0 #e8c25a) drop-shadow(0 1.5px 0 #e8c25a) drop-shadow(0 -1.5px 0 #e8c25a) drop-shadow(2px 3px 0 #6b4e14) drop-shadow(0 8px 8px rgba(0,0,0,.6))}
.logo i,.logo i::after{position:absolute;inset:0}
.logo i{background:var(--m) center/contain no-repeat}
.logo i::after{content:'';background:linear-gradient(160deg,rgba(255,255,255,.6),rgba(255,255,255,.12) 42%,transparent 43%,transparent 70%,rgba(0,0,0,.28));-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
.l-github i{filter:drop-shadow(2px 0 0 #f4f4f0) drop-shadow(-2px 0 0 #f4f4f0) drop-shadow(0 2px 0 #f4f4f0) drop-shadow(0 -2px 0 #f4f4f0)}
.tag:hover .logo{transform:perspective(300px) rotate(0deg)}
@media (prefers-reduced-motion:reduce){.logo{transition:none}}

.tag{flex-direction:column;justify-content:flex-start;gap:12px;min-width:118px;padding:16px 14px 12px;border-radius:14px;white-space:nowrap}
.tag,.tag:hover{border-color:transparent}
.tag{position:relative}.ov{position:absolute;inset:0;border-radius:14px;width:100%;padding:0;border:0;background:transparent;cursor:pointer}.ov:focus-visible{outline:2px solid #5af5c8;outline-offset:-2px}
.mod{display:flex;position:absolute;left:0;right:0;top:-24px;bottom:-24px;z-index:5;align-items:center;justify-content:center;background:rgba(14,14,14,.9)}.mbk{position:absolute;inset:0;width:100%;padding:0;border:0;background:transparent;cursor:pointer}
.mc{position:relative;display:flex;gap:40px;align-items:center;background:#161616;border:1px solid #2a2a2a;border-radius:14px;padding:32px;width:min(720px,90%);box-sizing:border-box}
.mt{display:flex;flex-direction:column;gap:12px;align-items:flex-start}.mt h3{font-family:'Apfel Grotezk','DM Sans',sans-serif;font-weight:400;font-size:34px;line-height:1.1}.mt .hint{font-size:12px;color:#999}
.stage{position:relative;width:220px;height:220px;flex:none;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);background:#0e0e0e;border:1px solid #2a2a2a;border-radius:12px}
.stage .z{display:block;position:relative;z-index:2}
.stage .big{position:absolute;left:30px;top:30px;width:160px;height:160px;pointer-events:none;transition:transform .45s ease;transform:perspective(500px) rotateX(var(--x,0deg)) rotateY(var(--y,0deg))}
.stage .pin.big svg{width:86px;height:86px}
.z1:hover~.big{--x:26deg;--y:-34deg}.z2:hover~.big{--x:26deg}.z3:hover~.big{--x:26deg;--y:34deg}.z4:hover~.big{--y:-34deg}.z5:hover~.big{--y:180deg}.z6:hover~.big{--y:34deg}.z7:hover~.big{--x:-26deg;--y:-34deg}.z8:hover~.big{--x:-26deg}.z9:hover~.big{--x:-26deg;--y:34deg}
@media (prefers-reduced-motion:reduce){.stage .big{transition:none}}
@media (max-width:640px){.mc{flex-direction:column;gap:20px}}
.tag:hover .logo,.logo:hover,.tag:hover .pin,.pin:hover{transform:perspective(300px) rotateX(0) rotateY(0) rotate(0)}

/* janela em coluna: selo em cima, texto embaixo */
.mod{top:-700px;bottom:-700px;background:rgba(14,14,14,.92)}
.mc{flex-direction:column;gap:28px;width:min(760px,92%);padding:36px;text-align:center}
.mt{align-items:center;max-width:560px}
.mt h3{font-size:42px}
.mt p.t{font-size:16px;line-height:1.7}
.stage{width:100%;height:340px}
.stage .big{left:calc(50% - 115px);top:55px;width:230px;height:230px}
.stage .pin.big svg{width:124px;height:124px}
/* ponteiro personalizado (só com mouse) */
.vc{position:fixed;left:0;top:0;z-index:100;pointer-events:none;opacity:0}
.vc svg{display:block;width:24px;height:24px;margin:-3px 0 0 -4px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.vc span{position:absolute;left:14px;top:18px;padding:3px 10px;border-radius:999px;background:#c8f55a;color:#0e0e0e;font:700 12px/1.4 'Space Mono',monospace;white-space:nowrap}
.has-vc,.has-vc *{cursor:none!important}
.has-vc .vc.on{opacity:1}
.vc.down svg{transform:scale(.85)}
/* loader AY: fatias de vidro */
.ld{position:fixed;inset:0;z-index:90;background:#0e0e0e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;transition:opacity .45s,visibility .45s;cursor:pointer;animation:ldout .4s 8s forwards}
.ld.gone{opacity:0;visibility:hidden;pointer-events:none}
.ld canvas{display:block;width:min(560px,92vw);aspect-ratio:4/3}
.ld b{display:none;font:700 120px/1 'Apfel Grotezk',sans-serif;color:#c8f55a}
.ld.flat canvas{display:none}.ld.flat b{display:block}
.ld-bar{width:min(220px,50vw);height:2px;background:#2a2a2a}
.ld-bar i{display:block;height:100%;background:#c8f55a;transform-origin:left;transform:scaleX(var(--p,0))}
@keyframes ldout{to{opacity:0;visibility:hidden}}
h1.d,h2,.mt h3,.dev{font-family:'Apfel Grotezk','DM Sans',sans-serif;font-weight:700}
h1.d em{font-style:normal}
```

## Anexo B — Loader (WebGL2, JavaScript do protótipo)

```js
  startLoader() {
    const box = document.querySelector('.ld'); if (!box) return;
    const cv = box.querySelector('canvas');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = box.classList.contains('demo');
    const finish = () => { if (!loop) { box.classList.add('gone'); cancelAnimationFrame(this.raf); } };
    const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: false });
    if (!gl) { box.classList.add('flat'); this.t1 = setTimeout(finish, 1800); return; }

    // iniciais fatiadas em fileiras de discos
    const polys = [
      [[[-1.75,-1],[-1.0,1],[-.66,1],[.09,-1],[-.38,-1],[-.51,-.62],[-1.15,-.62],[-1.28,-1]], [[-1.02,-.24],[-.64,-.24],[-.83,.33]]],
      [[[.1,1],[.6,1],[.93,.34],[1.26,1],[1.76,1],[1.16,-.12],[1.16,-1],[.7,-1],[.7,-.12]]]
    ];
    const N = 18, C = new Float32Array(N * 4), R = new Float32Array(N * 4);
    for (let k = 0; k < N; k++) {
      const y = -1 + (k + .5) * 2 / N; let n = 0;
      for (const letter of polys) {
        const xs = [];
        for (const p of letter) p.forEach((a, i) => {
          const b = p[(i + 1) % p.length];
          if ((a[1] > y) !== (b[1] > y)) xs.push(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
        });
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length && n < 4; i += 2, n++) {
          C[k * 4 + n] = (xs[i] + xs[i + 1]) / 2; R[k * 4 + n] = (xs[i + 1] - xs[i]) / 2;
        }
      }
    }
    const vs = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
    const fs = `#version 300 es
precision highp float;
#define N 18
uniform vec4 C[N], R[N]; uniform float G[N]; uniform vec2 res, jit;
out vec4 o;
const float H=.036, IOR=1.5;
float rowY(int k){ return -1.+(float(k)+.5)*2./float(N); }
float row(vec3 p,int k){
  float d=1e3, g=G[k];
  for(int i=0;i<4;i++){
    float rx=R[k][i]*g; if(rx<.002) continue;
    float rz=min(.3,R[k][i]+.07)*g;
    vec2 q=vec2((p.x-C[k][i])/rx, p.z/rz);
    d=min(d,(length(q)-1.)*min(rx,rz));
  }
  return max(d, abs(p.y-rowY(k))-H);
}
float map(vec3 p,out int id){
  // meio inclinado para a frente, pontas caídas
  float x2=min(p.x*p.x,3.4);
  p.y+=.05*x2-.06;
  p.z-=.3*(1.-x2/1.7);
  float f=(p.y+1.)*float(N)/2.-.5;
  int a=int(clamp(floor(f),0.,float(N-1))), b=min(a+1,N-1);
  float da=row(p,a), db=row(p,b);
  id = da<db?a:b; return min(da,db);
}
vec3 normal(vec3 p){
  int i; const vec2 e=vec2(1,-1)*.0025;
  return normalize(e.xyy*map(p+e.xyy,i)+e.yyx*map(p+e.yyx,i)+e.yxy*map(p+e.yxy,i)+e.xxx*map(p+e.xxx,i));
}
vec3 tint(int k){ return mix(vec3(.353,.961,.784), vec3(.784,.961,.353), float(k)/float(N-1)); }
vec3 env(vec3 ro,vec3 rd){
  vec3 base=vec3(.055);
  if(rd.z<0.){
    vec3 h=ro+rd*((-2.2-ro.z)/rd.z);
    vec2 q=abs(h.xy-vec2(0.,.55))-vec2(1.9,1.2);
    float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    float lit=1.-smoothstep(-.35,.45,d);
    vec3 card=mix(vec3(.91,.91,.878), vec3(.62,.66,.56), clamp(length((h.xy-vec2(0.,.7))*vec2(.4,.6)),0.,1.));
    return mix(base,card,lit);
  }
  float strip=smoothstep(.55,.95,rd.y)*.8 + smoothstep(.75,.98,rd.x)*.35;
  return base+vec3(.9,.95,.8)*strip;
}
bool march(inout vec3 p,vec3 d,float s,out int id){
  float t=0.;
  for(int i=0;i<120;i++){
    float h=map(p+d*t,id)*s;
    if(h<.0008){ p+=d*t; return true; }
    t+=max(h*.7,.0015); if(t>9.) break;
  }
  return false;
}
void main(){
  vec2 uv=(gl_FragCoord.xy+jit-.5*res)/res.x;
  float el=-.4, yaw=-.16;
  vec3 f=normalize(vec3(sin(yaw)*cos(el), -sin(el), -cos(yaw)*cos(el)));
  vec3 rt=normalize(cross(f,vec3(0,1,0))), up=cross(rt,f);
  vec3 p=-f*7.;
  vec3 d=normalize(f*7.+(rt*uv.x+up*uv.y)*4.6);
  vec3 col=vec3(0), T=vec3(1); float s=1.; int id=0; bool done=false;
  vec3 bg=env(p,d); float bound=(-3.-dot(p,vec3(0,0,0)));
  for(int b=0;b<10;b++){
    vec3 q=p;
    if(!march(q,d,s,id)) break;
    if(s<0.) T*=exp(-(1.-tint(id))*distance(p,q)*2.0);
    vec3 n=normal(q)*s;
    float eta=s>0.?1./IOR:IOR;
    float c=clamp(-dot(d,n),0.,1.);
    float k=1.-eta*eta*(1.-c*c);
    if(k<0.){ d=reflect(d,n); p=q+n*.004; continue; }
    float ct=sqrt(k);
    float rs=(eta*c-ct)/(eta*c+ct), rp=(c-eta*ct)/(c+eta*ct);
    float F=.5*(rs*rs+rp*rp);
    if(s>0.){ col+=T*(F*env(q,reflect(d,n))+tint(id)*.11); T*=mix(vec3(1),tint(id),.14); }
    T*=1.-F;
    d=refract(d,n,eta); p=q-n*.004; s=-s;
  }
  o=vec4(col+T*env(p,d),1.);
}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { box.classList.add('flat'); this.t1 = setTimeout(finish, 1800); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(pr, n);
    const W = Math.round(Math.min(720, cv.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5)));
    cv.width = W; cv.height = Math.round(W * .75); gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(u('res'), cv.width, cv.height);
    gl.uniform4fv(u('C'), C); gl.uniform4fv(u('R'), R);
    gl.enable(gl.BLEND); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);

    const G = new Float32Array(N), MAX = 32, INTRO = 1600;
    let t0 = null, samples = 0;
    const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
    const draw = (n) => {
      gl.blendColor(0, 0, 0, 1 / n);
      gl.uniform2f(u('jit'), halton(n, 2) - .5, halton(n, 3) - .5);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now) => {
      if (document.hidden) { this.raf = 0; return; }
      if (t0 === null) t0 = now;
      const t = still ? 1 : Math.min(1, (now - t0) / INTRO);
      if (t < 1 || samples === 0) {
        for (let k = 0; k < N; k++) {
          const x = Math.max(0, Math.min(1, (t - .55 * k / (N - 1)) / .45)) - 1;
          G[k] = still ? 1 : 1 + 2.7 * x * x * x + 1.7 * x * x;
        }
        gl.uniform1fv(u('G'), G); draw(1); samples = 1;
      } else if (samples < MAX) { draw(++samples); }
      box.style.setProperty('--p', Math.min(1, (now - t0) / 3000));
      if (samples < MAX || now - t0 < 3000) this.raf = requestAnimationFrame(frame);
    };
    const play = () => { t0 = null; samples = 0; cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(frame);
      clearTimeout(this.t1); this.t1 = setTimeout(finish, still ? 1200 : 3400); };
    this.vis = () => { if (!document.hidden && !box.classList.contains('gone')) this.raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', this.vis);
    box.onclick = () => (loop ? play() : finish());
    play();
  }
```

## Anexo C — Desenhos dos selos sem logo oficial

**SQL**

```html
<svg viewBox="0 0 24 24"><path d="M4 6c0-2.500 16-2.500 16 0s-16 2.500-16 0v12c0 2.500 16 2.500 16 0V6M4 12c0 2.500 16 2.500 16 0"/></svg>
```

**REST APIs**

```html
<svg viewBox="0 0 24 24"><path d="M4 6c0-2.500 16-2.500 16 0s-16 2.500-16 0v12c0 2.500 16 2.500 16 0V6M4 12c0 2.500 16 2.500 16 0"/></svg></span>SQL<button type="button" class="ov" onClick="{{ openSql }}" aria-label="Sobre SQL"></button></li><li class="tag"><span class="logo l-git" aria-hidden="true"><i></i></span>Git<button type="button" class="ov" onClick="{{ openGit }}" aria-label="Sobre Git"></button></li><li class="tag"><span class="logo l-github" aria-hidden="true"><i></i></span>GitHub<button type="button" class="ov" onClick="{{ openGithub }}" aria-label="Sobre GitHub"></button></li><li class="tag"><span class="logo l-vscode" aria-hidden="true"><i></i></span>VS Code<button type="button" class="ov" onClick="{{ openVscode }}" aria-label="Sobre VS Code"></button></li><li class="tag"><span class="pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/></svg>
```

**POO**

```html
<svg viewBox="0 0 24 24"><path d="M4 6c0-2.500 16-2.500 16 0s-16 2.500-16 0v12c0 2.500 16 2.500 16 0V6M4 12c0 2.500 16 2.500 16 0"/></svg></span>SQL<button type="button" class="ov" onClick="{{ openSql }}" aria-label="Sobre SQL"></button></li><li class="tag"><span class="logo l-git" aria-hidden="true"><i></i></span>Git<button type="button" class="ov" onClick="{{ openGit }}" aria-label="Sobre Git"></button></li><li class="tag"><span class="logo l-github" aria-hidden="true"><i></i></span>GitHub<button type="button" class="ov" onClick="{{ openGithub }}" aria-label="Sobre GitHub"></button></li><li class="tag"><span class="logo l-vscode" aria-hidden="true"><i></i></span>VS Code<button type="button" class="ov" onClick="{{ openVscode }}" aria-label="Sobre VS Code"></button></li><li class="tag"><span class="pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/></svg></span>REST APIs<button type="button" class="ov" onClick="{{ openRest }}" aria-label="Sobre REST APIs"></button></li><li class="tag"><span class="pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>
```

**Lógica**

```html
<svg viewBox="0 0 24 24"><path d="M4 6c0-2.500 16-2.500 16 0s-16 2.500-16 0v12c0 2.500 16 2.500 16 0V6M4 12c0 2.500 16 2.500 16 0"/></svg></span>SQL<button type="button" class="ov" onClick="{{ openSql }}" aria-label="Sobre SQL"></button></li><li class="tag"><span class="logo l-git" aria-hidden="true"><i></i></span>Git<button type="button" class="ov" onClick="{{ openGit }}" aria-label="Sobre Git"></button></li><li class="tag"><span class="logo l-github" aria-hidden="true"><i></i></span>GitHub<button type="button" class="ov" onClick="{{ openGithub }}" aria-label="Sobre GitHub"></button></li><li class="tag"><span class="logo l-vscode" aria-hidden="true"><i></i></span>VS Code<button type="button" class="ov" onClick="{{ openVscode }}" aria-label="Sobre VS Code"></button></li><li class="tag"><span class="pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/></svg></span>REST APIs<button type="button" class="ov" onClick="{{ openRest }}" aria-label="Sobre REST APIs"></button></li><li class="tag"><span class="pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg></span>POO<button type="button" class="ov" onClick="{{ openPoo }}" aria-label="Sobre POO"></button></li><li class="tag"><span class="pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 9h4M3 15h4M7 5h5a7 7 0 0 1 0 14H7zM19 12h2"/></svg>
```


## Anexo D — Ponteiro

```js
  componentDidMount() {
    this.startLoader();
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = () => document.querySelector('.vc');
    this.move = (e) => {
      const c = el(); if (!c || e.pointerType === 'touch') return;
      document.documentElement.classList.add('has-vc');
      c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      c.classList.add('on');
    };
    this.leave = () => el()?.classList.remove('on');
    this.down = () => el()?.classList.add('down');
    this.up = () => el()?.classList.remove('down');
    document.addEventListener('pointermove', this.move);
    document.documentElement.addEventListener('pointerleave', this.leave);
    document.addEventListener('pointerdown', this.down);
    document.addEventListener('pointerup', this.up);
  }
  componentWillUnmount() {
    this.stopLoader();
    document.removeEventListener('pointermove', this.move);
    document.documentElement.removeEventListener('pointerleave', this.leave);
    document.removeEventListener('pointerdown', this.down);
    document.removeEventListener('pointerup', this.up);
    document.documentElement.classList.remove('has-vc');
  }
```

```html
<div class="vc" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 3l16 8-7 2-3 7z" fill="#c8f55a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span>você</span></div>
```
