# Lippaus Web

Frontend web do catálogo de produtos da **Lippaus Distribuição**, consumindo a API do `lippaus-api`.

Projeto desenvolvido como **teste técnico para a vaga de Desenvolvedor FullStack na Lippaus**.

Stack: **Next.js 16 (App Router)** + TypeScript + **Tailwind CSS** + **Base UI** (shadcn) + **TanStack React Query** + **axios** + **react-hook-form** + **zod**.

## Requisitos

- Node 20+ (testado no 22)
- `lippaus-api` em execução (a API consumida por este frontend)

## Como rodar (local)

```bash
# 1. variáveis de ambiente (por padrão aponta para a API local em :3000)
cp .env.example .env.local

# 2. dependências
npm install

# 3. subir o app em dev
npm run dev
```

- App: `http://localhost:3001`

Ajuste `NEXT_PUBLIC_API_URL` no `.env.local` caso a API esteja em outro endereço (ex.: a API publicada).

## Autenticação

O app é um backoffice autenticado. Crie uma conta em `/register` ou entre em `/login`. O token de sessão é persistido em cookie e enviado como `Authorization: Bearer` nas chamadas à API; as rotas internas são protegidas por middleware (sem sessão → redireciona para `/login`).

## Telas

| Rota                    | Descrição                                            | Auth |
| ----------------------- | ---------------------------------------------------- | ---- |
| `/login`                | Entrar                                               | não  |
| `/register`             | Criar conta                                          | não  |
| `/`                     | Redireciona para `/produtos`                         | sim  |
| `/produtos`             | Catálogo (lista paginada, busca e filtro por status) | sim  |
| `/produtos/novo`        | Cadastro de produto (com upload de foto)             | sim  |
| `/produtos/[id]/editar` | Edição de produto                                    | sim  |

## Variáveis de ambiente

| Variável              | Descrição                                                       |
| --------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | URL base da API (`lippaus-api`) — ex.: `http://localhost:3000`. |

## Estrutura

Arquitetura modular por feature:

- `src/features/<domínio>/` — `services` (acesso à API), `hooks` (estado e lógica), `components` (telas) e `schemas` (validação zod)
- `src/lib/` — infraestrutura compartilhada: `http` (cliente axios + interceptors de auth e erro) e `query` (React Query)
- `src/components/` — UI compartilhada (`ui`, `layout`, `brand`)
- `src/app/` — rotas (App Router): grupo `(auth)` público e grupo `(app)` autenticado

A regra do projeto: lógica em hooks, telas declarativas e acesso à API isolado na camada de `services`.

## Scripts

- `npm run dev` — dev server (porta 3001)
- `npm run build` / `npm run start`
- `npm run lint` / `npm run lint:fix`
- `npm run format` — Prettier (também roda no pre-commit via husky + lint-staged)
