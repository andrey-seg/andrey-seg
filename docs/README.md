# Documentação do projeto

Site de currículo de Andrey Segobia: back-end somente leitura (Express) e front-end em React.
O padrão de código está em [CODING-STANDARDS.md](../CODING-STANDARDS.md).

| Nº | Parte | Status | Relatório |
|---|---|---|---|
| 01 | Setup | ✅ concluída | [01-setup](setup/01-setup.md) |
| 02 | Domínio e Profile | ✅ concluída | [02-dominio-e-profile](back-end/02-dominio-e-profile.md) |
| 03 | API | ✅ concluída | [03-api](api/03-api.md) |
| 04 | Front: base | ✅ concluída | [04-front-base](front-end/04-front-base.md) |
| 05 | Front: seções | ✅ concluída | [05-front-secoes](front-end/05-front-secoes.md) |
| 06 | Efeitos CSS | ✅ concluída | [06-efeitos-css](front-end/06-efeitos-css.md) |
| 07 | Loader | ✅ concluída | [07-loader](front-end/07-loader.md) |
| 08 | Bibliotecas de efeito | ✅ concluída | [08-bibliotecas-de-efeito](front-end/08-bibliotecas-de-efeito.md) |
| 09 | Deploy | 🚧 preparado, falta publicar | [09-deploy](deploy/09-deploy.md) |

## Como rodar

Os dois projetos são independentes: rode os comandos de dentro de `back-end/` ou de `front-end/`.

Para ver o site, deixe os dois `npm run dev` abertos, cada um em um terminal. Na primeira vez, copie `front-end/.env.example` para `front-end/.env`.

| Comando | Back-end | Front-end |
|---|---|---|
| `npm install` | instala as dependências | instala as dependências |
| `npm run dev` | abre a API em `http://localhost:3333` | abre em `http://localhost:5173` |
| `npm run typecheck` | confere os tipos | confere os tipos |
| `npm run test` | Jest | Vitest |
| `npm run build` | gera `dist/` | gera `dist/` |
