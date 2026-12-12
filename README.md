# 🎬 CineSenai

Sistema web de reserva de ingressos de cinema, desenvolvido como **projeto final do curso de React do SENAI**. O usuário navega pelo catálogo de filmes, consulta as sessões disponíveis, escolhe suas poltronas em um mapa interativo e acompanha/cancela suas reservas.

---

## 📋 Sumário

- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como rodar localmente](#-como-rodar-localmente)
- [Mock server (API de teste)](#-mock-server-api-de-teste)
- [Endpoints da API](#-endpoints-da-api)
- [Rotas do front-end](#-rotas-do-front-end)
- [Deploy](#-deploy)
- [Próximos passos](#-próximos-passos)
- [Autor](#-autor)

---

## ✨ Funcionalidades

**Para todos os visitantes**
- Catálogo de filmes com **banner de destaque** (carrossel com os 5 primeiros filmes)
- **Busca** por título ou descrição e **filtro por gênero**, com botão "Limpar"
- Página de **detalhes do filme** (pôster, gênero, duração e sinopse)
- Listagem de **sessões** por filme, com horário, data, sala e preço

**Para usuários autenticados**
- Login com token salvo no `localStorage`
- **Seleção de poltronas** em um mapa de assentos (disponível / selecionado / ocupado) com resumo do pedido e valor total
- **Minhas Reservas**: lista de ingressos com status (Ativa / Cancelada) e opção de cancelar

**Para administradores**
- Rota protegida `/admin`, acessível somente para o cargo `ADMIN` (painel em desenvolvimento)

**Outros detalhes**
- Rotas protegidas com `ProtectedRoute` (redireciona para o login ou para a home)
- Logout automático quando a API responde `401`/`403`
- Formatação de data, hora e moeda em pt-BR

---

## 🛠 Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Interface | [React 19](https://react.dev/) |
| Roteamento | [React Router DOM 7](https://reactrouter.com/) |
| Build / Dev server | [Vite 6](https://vite.dev/) |
| Estado global | Context API (`AuthContext`) |
| Estilização | CSS puro (um arquivo por página/componente) |
| Qualidade de código | ESLint 9 |
| Mock da API | Node.js (módulo `http` nativo, sem dependências) |
| Deploy | Vercel (front-end) + Render (back-end) |

---

## 📁 Estrutura do projeto

```
Projeto-final---Cine-Senai/
└── CursoReact/
    └── cinesenai/
        ├── mock-server/
        │   └── server.js          # API fake para testar o front-end
        ├── public/
        ├── src/
        │   ├── components/        # NavBar, FilmeCard, Rodape, ProtectedRoute...
        │   ├── context/
        │   │   └── AuthContext.jsx    # Estado de autenticação (user, login, logout)
        │   ├── pages/             # Home, DetalheFilme, Sessoes, ReservaAssentos,
        │   │                      # MinhasReservas, Login (+ CSS de cada uma)
        │   ├── services/
        │   │   └── api.js         # Cliente HTTP centralizado (fetch + token)
        │   ├── Utils/
        │   │   ├── assentos.js    # Agrupa assentos por fileira
        │   │   └── formatar.js    # Formata data, hora e preço
        │   ├── App.jsx            # Rotas da aplicação
        │   └── main.jsx
        ├── index.html
        ├── vite.config.js         # Porta 3000 + proxy /api -> localhost:8080
        ├── vercel.json            # Rewrites para a API e para o SPA
        └── package.json
```

---

## 🚀 Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Otavio-Menezes/Projeto-final---Cine-Senai.git

# 2. Entre na pasta do projeto
cd Projeto-final---Cine-Senai/CursoReact/cinesenai

# 3. Instale as dependências
npm install
```

O front-end precisa de uma API para funcionar. Para desenvolver sem o back-end real, use o **mock server** incluído no projeto. Abra **dois terminais** na pasta `cinesenai`:

```bash
# Terminal 1 — API fake em http://localhost:8080
npm run mock

# Terminal 2 — front-end em http://localhost:3000
npm run dev
```

Acesse **http://localhost:3000**.

### Scripts disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o front-end com Vite (porta 3000) |
| `npm run mock` | Inicia o mock da API (porta 8080) |
| `npm run build` | Gera a build de produção em `dist/` |
| `npm run preview` | Serve localmente a build de produção |
| `npm run lint` | Executa o ESLint |

> Para usar o back-end real em vez do mock, altere o `target` do proxy em `vite.config.js` para a URL da sua API.

---

## 🧪 Mock server (API de teste)

O arquivo `mock-server/server.js` simula a API completa, sem nenhuma dependência externa. Os dados ficam **em memória**: ao reiniciar o servidor, tudo volta ao estado inicial.

**Contas de teste**

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Administrador | `admin@cine.com` | `123456` |
| Usuário | `user@cine.com` | `123456` |

**Dados iniciais:** 7 filmes (Duna: Parte Dois, Divertida Mente 2, Oppenheimer, Interestelar, Parasita, Batman: O Cavaleiro das Trevas e Barbie), 2 salas (Sala 1 com 40 assentos e Sala 2 VIP com 18) e 12 sessões distribuídas entre hoje e amanhã.

---

## 🔌 Endpoints da API

Todos os caminhos começam com `/api`. Rotas marcadas com 🔒 exigem login e 👑 exigem cargo `ADMIN` (token enviado no header `Authorization: Bearer <token>`).

| Método | Rota | Descrição | Acesso |
| --- | --- | --- | --- |
| POST | `/auth/login` | Autentica e retorna `token`, `nome` e `cargo` | Público |
| POST | `/auth/cadastro` | Cria uma conta de usuário | Público |
| GET | `/filmes` | Lista os filmes | Público |
| GET | `/filmes/:id` | Detalhes de um filme | Público |
| POST / PUT / DELETE | `/filmes` · `/filmes/:id` | Cria, altera e remove filmes | 👑 |
| POST / DELETE | `/filmes/:id/imagem` | Envia / remove o pôster | 👑 |
| GET | `/filmes/:id/avaliacoes` | Lista avaliações do filme | Público |
| POST | `/filmes/:id/avaliacoes` | Avalia um filme (nota de 1 a 5) | 🔒 |
| GET | `/salas` · `/salas/:id` | Lista / busca salas | Público |
| POST / DELETE | `/salas` · `/salas/:id` | Cria e remove salas | 👑 |
| GET | `/sessoes?filmeId=&data=` | Lista sessões (com filtros opcionais) | Público |
| GET | `/sessoes/:id` | Detalhes de uma sessão | Público |
| GET | `/sessoes/:id/assentos` | Assentos da sessão e disponibilidade | Público |
| POST / DELETE | `/sessoes` · `/sessoes/:id` | Cria e remove sessões | 👑 |
| POST | `/reservas` | Cria reserva (`sessaoId`, `assentoIds`) | 🔒 |
| GET | `/reservas/minhas` | Reservas do usuário logado | 🔒 |
| DELETE | `/reservas/:id` | Cancela uma reserva | 🔒 |
| GET | `/admin/reservas` | Todas as reservas | 👑 |
| GET | `/admin/relatorios` | Total de reservas, receita e reservas por filme | 👑 |
| PATCH | `/admin/usuarios/:id/promover` | Promove um usuário a administrador | 👑 |

---

## 🧭 Rotas do front-end

| Rota | Página | Acesso |
| --- | --- | --- |
| `/` | Catálogo (Home) | Público |
| `/filmes/:id` | Detalhes do filme | Público |
| `/sessoes?filmeId=` | Sessões disponíveis | Público |
| `/login` | Login | Público |
| `/reservas/nova/:sessaoId` | Escolha de poltronas e reserva | 🔒 Logado |
| `/minhas-reservas` | Minhas reservas | 🔒 Logado |
| `/admin` | Painel administrativo | 👑 Admin |

---

## ☁️ Deploy

O `vercel.json` já está configurado para publicar o front-end na **Vercel**:

- as chamadas para `/api/*` são redirecionadas (rewrite) para o back-end hospedado no Render (`https://cinesenai-api.onrender.com`);
- qualquer outra rota é direcionada para o `index.html`, permitindo o roteamento do React (SPA).

---

## 🗺 Próximos passos

- [ ] Criar a página de **cadastro** de usuários (a API e o link na tela de login já existem)
- [ ] Implementar o **painel administrativo** (filmes, salas, sessões, relatórios)
- [ ] Interface para **avaliações** de filmes
- [ ] Testes automatizados

---

## 👨‍💻 Autor

Desenvolvido por **Otavio Menezes** como projeto final do curso do SENAI.

[![GitHub](https://img.shields.io/badge/GitHub-Otavio--Menezes-181717?logo=github)](https://github.com/Otavio-Menezes)
