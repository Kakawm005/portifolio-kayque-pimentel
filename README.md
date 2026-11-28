# Portfólio de Kayque Pimentel

Portfólio profissional em português de Kayque Pimentel, desenvolvedor Full Stack com foco em Python e estudante de Engenharia de Software.

![Prévia da abertura do portfólio com o retrato de Kayque](public/media/compartilhamento.jpg)

## Projetos

| Projeto | O que resolve | Repositório |
| --- | --- | --- |
| Reali | Apoia o planejamento da alimentação escolar com visão computacional e análise de dados. | [ApoteoseTeam/app-reali](https://github.com/ApoteoseTeam/app-reali) |
| Finly | Organiza receitas, despesas e movimentações em uma interface web. | [Kakawm005/Finly](https://github.com/Kakawm005/Finly) |
| Legado ProProfissão | Propõe um acervo digital dos projetos do Demoday como iniciativa independente da comunidade do Instituto PROA. | A divulgar |

Cada projeto tem um estudo de caso próprio. A página inicial reúne também um calendário de atividade no GitHub, uma stack filtrável, a trajetória profissional e acadêmica e um currículo para download. A interface alterna seções claras e escuras e adapta as animações de rolagem à preferência por movimento reduzido.

## Tecnologias

React, Vite, TypeScript, Tailwind CSS, Framer Motion e Lucide React. Os estudos de caso usam React Router e a atividade pública vem do GitHub.

## Execução local

Use Node.js 24.x e npm. Execute os comandos na raiz do projeto.

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run check` | Verifica os tipos TypeScript. |
| `npm run build` | Verifica os tipos e gera o site de produção em `dist/`. |
| `npm run preview` | Serve o último build localmente. Execute `npm run build` antes. |

### Configuração opcional

Use [`.env.example`](.env.example) como referência para criar um arquivo `.env.local` na raiz.

| Variável | Uso |
| --- | --- |
| `SITE_URL` | Endereço público do site, com protocolo. O build usa esse domínio nos links canônicos, nos metadados de compartilhamento e no sitemap. |
| `GITHUB_TOKEN` | Token opcional de servidor para usar a API GraphQL e ampliar o limite de requisições da API REST. Use acesso mínimo e mantenha a variável sem o prefixo `VITE_`. |

### Dados do GitHub

A rota `/api/github` consulta a API REST para repositórios, linguagens principais e eventos públicos. Com token, usa a API GraphQL para contribuições e commits. Sem token, usa o calendário público do perfil e conta os commits públicos indexados na busca nos últimos 365 dias. As duas fontes usam critérios diferentes. A função e o navegador mantêm um cache de 15 minutos e podem exibir a última resposta disponível em caso de falha temporária.

## Publicação na Vercel

1. Importe o repositório na Vercel e selecione **Vite**.
2. Use `npm run build` como comando de build, `dist` como saída e Node.js 24.x como runtime.
3. Se quiser definir o domínio canônico manualmente, configure `SITE_URL`. Com as variáveis de sistema habilitadas, a Vercel fornece o domínio de produção. Adicione `GITHUB_TOKEN` somente se quiser habilitar a integração autenticada.
4. Após publicar, confira a página inicial, as rotas `/projetos/reali`, `/projetos/finly` e `/projetos/legado-proprofissao`, além de `/api/github`, `/sitemap.xml` e `/robots.txt`.

O [`vercel.json`](vercel.json) permite abrir os estudos de caso sem a extensão `.html`. A Vercel atende `/api/github` pela [função do servidor](api/github.ts). O Vite atende a mesma rota durante o desenvolvimento e no preview local.

Em outra hospedagem estática, configure a resolução de URLs sem extensão, disponibilize a função em `/api/github` e forneça `SITE_URL` no ambiente do build para gerar o sitemap com URLs absolutas.

## Edição do conteúdo

| Conteúdo | Local |
| --- | --- |
| Perfil, e-mail, redes e caminho do currículo | [`src/data/profile.ts`](src/data/profile.ts) |
| Estudos de caso, imagens, repositórios e demos | [`src/data/projects.ts`](src/data/projects.ts) |
| Tecnologias e exemplos de engenharia | [`src/data/stack.ts`](src/data/stack.ts) |
| Trajetória, conquistas e certificados | [`src/data/journey.ts`](src/data/journey.ts) |
| Logotipos da stack | [`src/assets/icons/`](src/assets/icons) |
| Retrato, capturas e imagem de compartilhamento | [`public/media/`](public/media) |
| Currículo público | [`public/curriculo-kayque-pimentel.pdf`](public/curriculo-kayque-pimentel.pdf) |
| Paleta, responsividade e animações CSS | [`src/styles/index.css`](src/styles/index.css) |

Preencha os campos `repository` e `demo` de cada projeto quando houver URLs verificadas. Para incluir certificados ou imagens na trajetória, adicione pares `label` e `url` à lista `attachments` do item correspondente.

## Créditos

O retrato e as telas dos projetos foram fornecidos por Kayque Pimentel. Os logotipos são dos respectivos projetos, distribuídos pelo Devicon, pelo Simple Icons ou pela documentação de cada tecnologia.

A composição da abertura tem como referência o [portfólio ViitoDev](https://viitodev-portfolio.vercel.app/).
