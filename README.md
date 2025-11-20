# Biblioteca Online – Frontend React

Aplicação SPA em React + TypeScript para gerenciar livros, autores e gêneros, consumindo a API em .NET.

## Visão Geral
- Listagem e cadastro de Livros, Autores e Gêneros
- Navegação com React Router
- Estado global com Zustand
- Serviços HTTP com Axios e interceptors
- UI responsiva com Tailwind CSS
- Notificações com Sonner

## Tecnologias
- React 18, TypeScript, Vite
- React Router, Zustand
- Axios, Sonner
- Tailwind CSS
- ESLint + TypeScript-ESLint

## Requisitos
- Node.js 18+
- pnpm 10+

## Instalação
- `pnpm install`
- configure `.env`

## Variáveis de Ambiente
- `VITE_API_BASE_URL` (ex.: `https://localhost:51498/api/v1`)
- `VITE_APP_NAME`, `VITE_APP_VERSION`, `VITE_DEBUG`

## Scripts
- `pnpm dev` – ambiente de desenvolvimento
- `pnpm build` – build de produção
- `pnpm preview` – pré-visualizar build
- `pnpm lint` – análise estática

## Estrutura
```
src/
├─ components/
│  ├─ common/       # Header, Sidebar, Footer, Layout
│  └─ ui/           # Button, Card, Input, Loading
├─ pages/           # Home, Livros, Autores, Generos
├─ services/        # api.config.ts + serviços (livros, autores, gêneros)
├─ store/           # zustand stores
├─ models/          # interfaces da API
├─ utils/           # utilitários
└─ routes/          # rotas (se aplicável)
```

## Rotas
- `/` – Home
- `/livros` – Listagem de livros
- `/autores` – Listagem de autores
- `/generos` – Listagem de gêneros

## Serviços HTTP
- Base URL: `VITE_API_BASE_URL`
- Interceptors para tratamento de erros e autenticação (Bearer, quando aplicável)

## Como Rodar
- Defina `VITE_API_BASE_URL` para sua API
- `pnpm dev`
- acesse `http://localhost:5173`