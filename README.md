# Lippaus Web

Frontend web do catálogo de produtos da **Lippaus Distribuição**, consumindo a API do `lippaus-api`.

Projeto desenvolvido como **teste técnico para a vaga de Desenvolvedor FullStack na Lippaus**.

Stack: **Next.js 16 (App Router)** + TypeScript + **Tailwind CSS** + **shadcn/ui**.

## Requisitos

- Node 20+ (testado no 22)
- `lippaus-api` em execução (a API consumida por este frontend)

## Como rodar

```bash
cp .env.example .env.local   # API_URL já aponta para a API publicada
npm install
npm run dev
```

- App: `http://localhost:3001`

## Variáveis de ambiente

| Variável  | Descrição                       |
| --------- | ------------------------------- |
| `API_URL` | URL base da API (`lippaus-api`) |

## Scripts

- `npm run dev` — dev server (porta 3001)
- `npm run build` / `npm run start`
- `npm run lint` / `npm run format`
