# vercel-nest-teste

Modelo de app stateless na Vercel: **NestJS 12 (API)** + **Vue 3 (Vite)** + **Postgres (Neon)**, num projeto só.

| Pasta | O que é | Como roda na Vercel |
|---|---|---|
| `backend/` | API NestJS com TypeORM (`src/visits/` é o módulo de exemplo) | Container Runtime, pelo `backend/Dockerfile` (beta) |
| `frontend/` | Vue 3 + Vite, sem SSR | nativo (framework `vite`) |
| `vercel.json` | `/api/(.*)` vai para o Nest; o resto, para o Vue (com fallback para o `index.html`) | services (beta) |

Rotas de exemplo: `GET /api/status`, `GET /api/hello?nome=...` e `POST /api/visitas` (grava no banco).

## Variáveis de ambiente (projeto na Vercel)

Só a `DATABASE_URL`, criada pela integração do Neon. A conexão usa SSL e no máximo 3 conexões (`src/database.ts`).

As migrations do TypeORM rodam sozinhas a cada subida (`migrationsRun: true`). Cada migration nova entra na lista `migrations` de `src/database.ts`.

## Rodar local

```bash
cd backend && npm install && DATABASE_URL=postgres://... PGSSLMODE=disable npm run start:dev
cd frontend && bun install && bun run dev   # repassa /api para http://localhost:3000
```

## Usar como ponto de partida

1. Copie a pasta, troque o nome no `README` e no `/api/status` (`src/app.controller.ts`).
2. Crie o repositório no GitHub e importe na Vercel (New Project → Import).
3. Ligue um banco Neon ao projeto.

Vale para apps **stateless**: nada guardado no disco ou na memória da instância. Filas e cron em memória (`@nestjs/schedule`, Bull), uploads em disco e sessão em memória precisam de alternativas (Queues/Schedules, Blob, token).

**Por que container e não o preset nativo do NestJS:** dentro de `services`, o preset nativo publicou a função sem o `node_modules` da subpasta (`Cannot find module '@nestjs/core'`), com e sem `entrypoint`. Pelo Dockerfile funciona como no Rails e no .NET.

**Módulos em CommonJS:** o scaffold do Nest 12 vem em ESM (`"type": "module"`), mas na Vercel o `main.js` é carregado sem esse `package.json` e quebra (`Cannot use import statement outside a module`). Por isso o `package.json` não tem `"type"` e o `tsconfig` usa `nodenext`, que gera CommonJS.

**Removido do scaffold do Nest 12:** os arquivos para agentes de IA (`AGENTS.md`, `.claude/`, `.agents/`), o `@nestjs/observe` e o `@nestjs/mau` (serviços externos com cadastro) e os testes de exemplo.
