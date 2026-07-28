# Tech Stack

## Recommended Framework: Express.js

Express is the most popular Node.js server framework, battle-tested, well-documented, and pairs naturally with TypeScript. It aligns with Mary's requirement for a reliable, popular stack.

## Stack

| Layer       | Choice                  | Rationale                                        |
|-------------|-------------------------|--------------------------------------------------|
| Language    | TypeScript              | Type safety, stakeholder requirement             |
| Runtime     | Node.js                 | Server-side JavaScript runtime                   |
| Framework   | Express.js              | Reliable, popular, minimal, server-side TS       |
| Database    | SQLite (better-sqlite3) | Zero-config, file-based, perfect for demo/student |
| Templating  | EJS                     | Server-rendered HTML, simple, no client JS needed |
| Styling     | CSS                     | Responsive design with media queries, attractive per Steve |

## Dev Tools

- `tsx` for TypeScript execution without a build step during development
- `typescript` for type-checking
- `vitest` for testing and validation
