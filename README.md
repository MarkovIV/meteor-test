# meteor-test

Single-page Meteor (Blaze) app: customers and job titles from MySQL, pushed
reactively via `vlasky:mysql`. Position labels in the table are translated
through a Meteor method backed by TypeORM (Active Record) and the
`translations` table. A `MutationObserver` refreshes translations when DOM
cells update.

## Prerequisites

- [Meteor](https://docs.meteor.com/install.html)
- [Bun](https://bun.sh) or use `meteor npm install` instead of `bun install`
- Docker (for local MySQL)

## Run

1. Copy `.env.example` to `.env` and set passwords and DB name.

2. Start MySQL (schema and seed run on first empty volume):

   ```bash
   docker compose up -d
   ```

3. Install JS dependencies and build Meteor settings from `.env`:

   ```bash
   bun install
   bun run generate-settings
   ```

4. Run the app:

   ```bash
   meteor run --settings settings.json
   ```

   Or use `bun run dev` to regenerate settings and start Meteor.

Stop DB: `docker compose down`. To wipe data: `docker compose down -v`, then
`docker compose up -d`.
