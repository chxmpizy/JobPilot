# JobPilot

AI-assisted job hunting: track every application on one board, match your resume against a job posting, see the skills you're missing, and draft a tailored cover letter.

> Built in public over 6 weeks as a portfolio project covering Full-stack + AI, DevOps and Cloud.

## Features

- [ ] Track applications on a Kanban board (interested → applied → interview → offer / rejected)
- [ ] Log in so each user sees only their own data
- [ ] Upload a resume (PDF) and extract skills with an LLM
- [ ] Match score + missing skills for any job posting (pgvector embeddings)
- [ ] Tailored cover letter draft, grounded only in the resume
- [ ] Runs anywhere with Docker; deployed to AWS with Terraform and Kubernetes

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js, TypeScript |
| Backend | FastAPI (Python), PostgreSQL + pgvector |
| AI | LLM API with structured output, embeddings, eval set |
| DevOps | Docker, GitHub Actions, Trivy, Helm, Argo CD, Prometheus, Grafana |
| Cloud | AWS, Terraform, GitHub OIDC deploys |
| Monorepo | Turborepo, Bun |

## Repository layout

```
apps/
  web/    Next.js frontend
  api/    FastAPI backend
  docs/   documentation site
packages/
  ui/                 shared React components
  eslint-config/      shared lint rules
  typescript-config/  shared tsconfig
```

## Run locally

Requirements: Node 24+, Bun 1.2+, Python 3.12+ and a PostgreSQL database (a free [Neon](https://neon.tech) project works).

### Frontend

```sh
bun install
bun run dev --filter=web    # http://localhost:3000
```

### Backend

Install the dependencies and create your `.env`:

```sh
cd apps/api
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Set `DATABASE_URL` in `apps/api/.env` to your database. Never commit this file. Then, still in `apps/api`:

```sh
alembic upgrade head             # create the tables
python seed.py                   # optional: add 10 sample applications
uvicorn app.main:app --reload    # http://localhost:8000/docs
```

Check the API is up: `curl localhost:8000/health` returns `{"status":"ok"}`.

## Run the tests

The tests drop and recreate every table, so they need their own database. Its name must end in `_test`, or the tests refuse to run.

1. Create an empty database, for example `CREATE DATABASE jobpilot_test;`.
2. Set `TEST_DATABASE_URL` in `apps/api/.env` to that database.
3. From `apps/api`, with the virtualenv active, run:

```sh
pytest -v
```

## Roadmap

| Week | Focus | Status |
| --- | --- | --- |
| 1 | Full-stack core: CRUD, Kanban, login, tests | In progress |
| 2 | AI layer: resume parsing, pgvector match, cover letter, eval | |
| 3 | Docker + CI/CD: compose, GitHub Actions, image scanning | |
| 4 | AWS + Terraform: HTTPS, OIDC deploys | |
| 5 | Kubernetes + monitoring: Helm, Argo CD, Grafana, alerts | |
| 6 | Ship: ADRs, load test, demo video, write-up | |

## License

MIT
