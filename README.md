Wallet
======

## Getting started

```sh
make up     # docker compose up (database + app replicas behind nginx)
make down   # stop and remove containers and volumes
```

Or:

```sh
docker compose up --build
```

- Use `make up background=yes` to run in the background. Add `log=yes` to follow all logs.
- Both replicas reload changes in `src/`. Run `make logs` to follow them.
- See `prisma/schema.prisma` for the models and `prisma/migrations/` for the data.
- For local editor types, optionally run `npm ci` with Node.js 24.
- Run `make down` to stop the services. The database is preserved.
