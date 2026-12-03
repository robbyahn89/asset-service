# Asset Service

Internal service that lets creative teams upload digital assets and auto-tags
them by file type (Photoshop, Illustrator, images, video, documents).

## Run it

```bash
npm install
npm run dev        # starts on http://localhost:3000
```

## Check it

```bash
npm test           # Vitest
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## API

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/assets` | Upload an asset: `{ name, mimeType, sizeBytes, tags? }` |
| GET | `/assets` | List assets, optionally `?tag=photoshop` |
| GET | `/assets/:id` | Get one asset with its metadata |

Team conventions live in `AGENTS.md`. Open work lives in `TODO.md`.
