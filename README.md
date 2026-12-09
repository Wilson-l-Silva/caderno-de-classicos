# 📚 Caderno de Clássicos

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![.NET 10](https://img.shields.io/badge/.NET-10-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

Aplicação full stack multiplataforma voltada à organização de leituras e à exploração de clássicos da literatura. O projeto combina um aplicativo desenvolvido em React Native e TypeScript com uma API REST em C# e ASP.NET Core, utilizando PostgreSQL e Docker para o ambiente de backend.

## 📖 Sobre o projeto

O Caderno de Clássicos é um projeto de estudo independente, construído de forma incremental para aplicar conceitos de desenvolvimento mobile, web, backend, bancos de dados e conteinerização em um mesmo sistema.

A proposta é permitir que o leitor explore um catálogo de obras literárias, organize sua estante pessoal, acompanhe o status de suas leituras e registre anotações. Além do catálogo local, o projeto prevê uma tela independente para consultar os livros disponibilizados pela API.

> Projeto educacional, sem vínculo oficial com clubes literários. Não inclui autenticação real, pagamentos ou assinaturas comerciais.

## ✨ Funcionalidades

Escopo previsto para a versão final do laboratório:

- Catálogo de clássicos literários com título, autor, gênero e tipo de edição.
- Pesquisa por título, autor ou gênero, sem distinção de acentos e maiúsculas.
- Filtro por gênero e ordenação alfabética (A–Z).
- Navegação entre telas e detalhes de livros por identificador.
- Estante pessoal com os status **Quero ler**, **Lendo** e **Lido**.
- Inclusão e remoção de livros da estante, com anotações de até 500 caracteres.
- Indicador de livros já presentes na estante.
- Persistência local da estante e das anotações com AsyncStorage.
- Simulador de elegibilidade para acesso à loja de um clube literário.
- Consulta ao catálogo remoto via API REST, com tratamento de carregamento, falhas e nova tentativa.
- Persistência do catálogo remoto em PostgreSQL.
- Testes unitários das regras de domínio.

## 🛠️ Tecnologias utilizadas

| Camada | Tecnologias | Responsabilidade |
| --- | --- | --- |
| Frontend | React Native, Expo, TypeScript | Interface mobile e web |
| Navegação | Expo Router | Rotas, abas e telas de detalhes |
| Estado | React Hooks, Context API | Estado compartilhado da estante |
| Armazenamento local | AsyncStorage | Status de leitura e anotações |
| Backend | C#, .NET 10, ASP.NET Core Minimal APIs | Endpoints HTTP e regras demonstrativas |
| Banco de dados | PostgreSQL 17, Npgsql, SQL | Catálogo remoto e acesso aos dados |
| Infraestrutura | Docker, Docker Compose | Build e execução da API e do banco |
| Testes | Node.js Test Runner, tsx | Validação das funções de domínio |
| Versionamento | Git | Controle de versões |

## 🏗️ Arquitetura

```mermaid
flowchart LR
    U[Mobile / Web] --> F[React Native + Expo]
    F --> S[AsyncStorage]
    F -->|HTTP :5080| A
    subgraph Docker Compose
        A[ASP.NET Core :8080] -->|Npgsql / SQL| D[(PostgreSQL :5432)]
        D --- V[(Volume pgdata)]
    end
```

O frontend é executado no host com Expo, enquanto a API e o PostgreSQL são executados em contêineres Docker. A API é acessada pela porta `5080` do host e se comunica com o banco pela rede privada do Compose.

A estante pessoal permanece no armazenamento local do aplicativo. O catálogo remoto é armazenado no PostgreSQL e consultado por uma tela separada; não existe sincronização da estante com o backend nesta versão.

## 📂 Estrutura do projeto

```text
caderno-estudo/
├── mobile/
│   ├── app/
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   ├── catalogo.tsx
│   │   │   ├── estante.tsx
│   │   │   ├── clube.tsx
│   │   │   └── conta.tsx
│   │   ├── livro/
│   │   │   └── [id].tsx
│   │   ├── _layout.tsx
│   │   └── catalogo-api.tsx
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── domain/
│   │   ├── state/
│   │   ├── services/
│   │   └── theme.ts
│   ├── app.json
│   ├── package.json
│   └── tsconfig.json
├── backend-demo/
│   ├── CatalogApi.csproj
│   ├── Program.cs
│   ├── Dockerfile
│   └── .dockerignore
├── database/
│   └── init.sql
├── compose.yaml
├── .gitignore
└── README.md
```

## 🚀 Como executar o projeto

As instruções abaixo consideram a estrutura final do laboratório e o ambiente Windows/PowerShell.

### Pré-requisitos

- [Git](https://git-scm.com/)
- [Node.js LTS](https://nodejs.org/) compatível com o SDK Expo do projeto, com npm
- [.NET SDK 10](https://dotnet.microsoft.com/download/dotnet/10.0) para desenvolvimento local do backend
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) com Docker Compose e contêineres Linux
- [Expo Go](https://expo.dev/go) compatível com o SDK do aplicativo (opcional para testar no celular)

### 1. Clone o repositório

```bash
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO
```

Substitua `SEU-USUARIO` e `SEU-REPOSITORIO` pelos dados do repositório.

### 2. Configure o backend

Na raiz do projeto, crie um arquivo `.env`:

```dotenv
POSTGRES_PASSWORD=troque_esta_senha_local
```

Utilize uma senha própria de desenvolvimento. Não versione esse arquivo.

### 3. Inicie a API e o banco de dados

Com o Docker Desktop em execução, execute na raiz:

```bash
docker compose up -d --build
docker compose ps
```

Verifique se o banco está saudável e se a API está respondendo:

```powershell
Invoke-RestMethod http://localhost:5080/health
Invoke-RestMethod http://localhost:5080/v1/catalog/books
```

O script `database/init.sql` inicializa a tabela de livros com três obras demonstrativas quando o volume de dados é criado pela primeira vez.

### 4. Configure o frontend

Em outro terminal, acesse a pasta `mobile` e instale as dependências:

```bash
cd mobile
npm ci
```

Crie o arquivo `mobile/.env` com a URL da API:

```dotenv
EXPO_PUBLIC_API_BASE_URL=http://localhost:5080
```

Inicie o Expo:

```bash
npx expo start --clear --port 8081
```

Pressione `w` para abrir a versão web ou escaneie o QR code para testar em um dispositivo compatível com Expo Go.

| Ambiente | URL da API |
| --- | --- |
| Navegador no computador | `http://localhost:5080` |
| Emulador Android padrão | `http://10.0.2.2:5080` |
| Celular físico | `http://IP-DO-COMPUTADOR:5080` |

Para o celular físico, utilize a mesma rede local do computador e permita acesso à porta 5080 somente em uma rede confiável. Reinicie o Expo após alterar o `.env`. Alguns ambientes nativos podem restringir HTTP sem TLS.

## 🔌 Endpoints da API

URL base local: `http://localhost:5080`

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/health` | Verifica se o processo da API está ativo |
| GET | `/v1/catalog/books` | Retorna o catálogo de livros |
| GET | `/v1/catalog/books?search=dante` | Pesquisa livros por título, autor ou gênero |
| GET | `/demo/shop-eligibility?plan=annual&active=true&renewals=0` | Simula elegibilidade para acesso à loja |

Exemplo de retorno da pesquisa por `dante`:

```json
[
  {
    "id": "divina-comedia",
    "title": "A Divina Comédia",
    "author": "Dante Alighieri",
    "genre": "Poesia"
  }
]
```

Exemplo de retorno da simulação de elegibilidade:

```json
{
  "allowed": true
}
```

A regra demonstrativa permite acesso para planos anuais ativos ou trimestrais ativos com pelo menos uma renovação bem-sucedida. Não representa autorização real.

## 🧪 Testes e qualidade de código

Na pasta `mobile`, execute:

```bash
npm test
npm run check
```

Os testes unitários previstos verificam mudanças de status sem mutação, remoção de livros, limite de caracteres das anotações, validação da estante e elegibilidade de assinaturas. O comando `npm run check` verifica a tipagem TypeScript.

Para validar a integração com o banco, execute na raiz:

```bash
docker compose exec db psql -U catalogo -d catalogo -c "SELECT * FROM books;"
```

## 🐳 Comandos Docker úteis

| Comando | Finalidade |
| --- | --- |
| `docker compose up -d --build` | Constrói e inicia os serviços |
| `docker compose ps` | Lista o estado dos serviços |
| `docker compose logs -f api` | Acompanha os logs da API |
| `docker compose logs db` | Consulta os logs do PostgreSQL |
| `docker compose stop` | Para os serviços |
| `docker compose start` | Reinicia os serviços existentes |
| `docker compose down` | Remove contêineres e rede, preservando os dados |

> **Atenção:** `docker compose down -v` também remove os volumes e apaga os dados persistidos do banco. Use somente quando desejar reinicializar o ambiente descartável.

## 🎯 Objetivos de aprendizagem

- Desenvolver interfaces multiplataforma com React Native e TypeScript.
- Trabalhar com componentes reutilizáveis, navegação, estado e persistência local.
- Separar regras de domínio, apresentação e integração HTTP.
- Desenvolver APIs REST com C# e ASP.NET Core.
- Integrar aplicações a bancos relacionais com SQL e Npgsql.
- Gerenciar serviços, redes, imagens e volumes com Docker.
- Aplicar testes unitários, validação de contratos e tratamento de erros.

## 🗺️ Próximas evoluções

- [ ] Pesquisa e filtros na tela de catálogo remoto.
- [ ] Paginação de resultados e detalhes de livros remotos.
- [ ] Entity Framework Core e migrações de banco de dados.
- [ ] Testes automatizados de integração da API.
- [ ] Containerização da versão web estática.
- [ ] Pipeline de CI/CD.
- [ ] Autenticação e autorização no servidor.
- [ ] HTTPS e gerenciamento adequado de segredos.

## 🔒 Segurança e limitações

O ambiente é destinado a desenvolvimento local. Não armazene senhas em variáveis `EXPO_PUBLIC_*`, pois elas são incluídas no bundle do frontend. Mantenha arquivos `.env` fora do Git e não reutilize credenciais de desenvolvimento em produção.

O PostgreSQL não possui porta publicada no host. O endpoint `/health` verifica o processo da API, não a conectividade com o banco. A política CORS do laboratório permite as origens web `http://localhost:8081` e `http://127.0.0.1:8081`.

---

Projeto desenvolvido para aprendizado prático de engenharia de software, unindo literatura, desenvolvimento full stack e infraestrutura.
