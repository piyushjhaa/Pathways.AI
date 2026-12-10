# Pathways AI deployment configuration

This repository intentionally contains deployment and project configuration only.
The application source code, environment secrets, local database, build output, and
installed dependencies are excluded.

## Included

- Package and dependency manifest
- TypeScript, Next.js, and ESLint configuration
- Safe environment-variable template
- Git exclusions for secrets and generated files

## Required secret

Copy `.env.example` to `.env.local` in the application workspace and set
`SESSION_SECRET` to a long, random value. Never commit `.env.local`.
