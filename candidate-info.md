# Candidate Information

Name: _[Your name]_
Role: _[Your role]_
Primary Technology Stack: Node.js, TypeScript, Express, Prisma, SQLite, React, Vite
Primary AI Tool Used: Cursor
Project Option Selected: Support Ticket Management System
Assessment Start Date: _[YYYY-MM-DD]_
Submission Date: _[YYYY-MM-DD]_

## Project Summary

Built a full-stack Support Ticket Management System (TMS) for internal users. The application supports creating, listing, viewing, and updating tickets; assigning tickets to agents; adding comments; searching and filtering tickets; and moving tickets through a strict status lifecycle enforced by a backend state machine. Data persists in SQLite across restarts. The frontend is a React SPA that surfaces API validation and business-rule errors to users.

## Tools Used

- **Cursor** — planning, phased implementation, debugging, documentation
- **Node.js 18+ / npm workspaces** — monorepo for backend + frontend
- **Prisma** — ORM, migrations, seeding
- **Vitest + Supertest** — API integration tests (35 tests)

## Setup Summary

```bash
npm install
cp backend/.env.example backend/.env   # Windows: copy backend\.env.example backend\.env
npm run db:migrate
npm run db:seed
npm run dev          # API on :3001
npm run dev:frontend # UI on :5173
npm test
```
