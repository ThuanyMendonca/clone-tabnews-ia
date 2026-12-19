# clone-tabnews-ia

O objetivo deste projeto de estudo é recriar o [TabNews](https://tabnews.com.br) acompanhando o [curso.dev](https://curso.dev) com o auxílio de agentes de IA.

## Comandos

Execute os comandos na raiz do projeto.

- `npm run dev` inicia o servidor de desenvolvimento.
- `npm run build` gera a versão de produção.
- `npm start` inicia o servidor de produção após a execução de `npm run build`.
- `npm run lint` verifica o código com o ESLint.
- `npm run format` formata os arquivos com o Prettier.
- `npm run format:check` verifica a formatação sem alterar os arquivos.

## Antes de cada commit

Use Node.js 22.22.1 ou superior. Ao instalar as dependências com `npm ci`, o script `prepare` ativa o Husky. Para reativar o hook, execute `npm run prepare`.

O hook `pre-commit` executa `npx lint-staged` nos arquivos preparados com `git add`. O ESLint verifica JavaScript e TypeScript. O Prettier verifica a formatação dos arquivos compatíveis. Se houver erros, corrija os arquivos e prepare as alterações novamente antes de repetir o commit.

## Orientações para o agente

- Responda em português brasileiro.
- Explique as alterações e os motivos de cada decisão para facilitar o aprendizado.
- Priorize código simples e legível e siga a estrutura existente.
- Evite adicionar dependências desnecessárias.
- Atualize este arquivo sempre que mudar os comandos ou as orientações de desenvolvimento do projeto.
