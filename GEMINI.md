# GEMINI.md

## Project Overview

This project is a command-line interface (CLI) application for managing a to-do list.

**Technologies:**
*   **Backend:** Node.js
*   **Database:** SQLite3
*   **Query Builder:** Knex.js

**Architecture:**
*   `todo.js`: The main entry point for the CLI. It parses user commands and arguments.
*   `commands.js`: Implements the logic for each CLI command (e.g., `list`, `add`).
*   `db.js`: The data access layer, responsible for all interactions with the SQLite database using Knex.
*   `knexfile.js`: (User-generated) Configuration file for Knex, specifying the database connection details.
*   `migrations/`: (User-generated) Directory containing database migration files to manage the database schema.
*   `seeds/`: (User-generated) Directory containing seed files to populate the database with initial data.

## Building and Running

### 1. Installation

The `package.json` is missing `knex` and `sqlite3` from its dependencies. Install them manually:
```sh
npm install knex sqlite3
```

Then install the development dependencies:
```sh
npm install
```

### 2. Database Setup

The project uses Knex for database migrations and seeding.

1.  **Create Config:** Generate the `knexfile.js` configuration.
    ```sh
    npm run knex init
    ```
    *Note: You will need to convert this file to an ES Module by changing `module.exports` to `export default`.*

2.  **Create Migrations:** Create a new migration file to define the database schema.
    ```sh
    npm run knex migrate:make <migration_name>
    ```

3.  **Run Migrations:** Apply the migrations to create or update the database schema.
    ```sh
    npm run knex migrate:latest
    ```

4.  **Create Seeds:** Create a seed file to populate the database with test data.
    ```sh
    npm run knex seed:make <seed_name>
    ```

5.  **Run Seeds:** Execute the seed files to populate the database.
    ```sh
    npm run knex seed:run
    ```

### 3. Running the Application

To use the CLI, you can run the `todo.js` script directly with `node` or make it executable.

**Make executable (do this once):**
```sh
chmod +x todo.js
```

**Usage:**
```sh
# Using node
node todo.js <command> [arguments]

# Or, if executable
./todo.js <command> [arguments]
```

**Available Commands:**
*   `list`: Lists all the to-do items.
*   The `README.md` guides the user to implement `add`, `done`, `update`, and `search` commands.

### 4. Testing

The project is set up with `vitest` for testing.
```sh
npm test -- --run
```

## Development Conventions

*   **Code Style:** The project uses [Prettier](https://prettier.io/) for code formatting and [ESLint](https://eslint.org/) for linting, based on the `@devacademy/eslint-config` configuration.
    *   **Format:** `npm run format`
    *   **Lint:** `npm run lint`
*   **Modules:** The codebase uses ES Modules (`import`/`export` syntax). This is configured by `"type": "module"` in `package.json`.
*   **Database Interaction:** All database operations are managed through Knex.js. Schema changes are handled via migrations, and data population is done via seeds.
*   **Error Handling:** Asynchronous operations in `commands.js` use `try...catch` blocks for error handling.
*   **Connection Management:** The `db.js` module exports a `close()` function which is called within a `finally` block in `commands.js` to ensure the database connection is always closed after a command is executed.

## PromptKit Quick Reference
- Review the available artefacts when the student requests them:
  - Protocol: `promptkit/protocols/setup.md` — instructions for updating these CLI briefings.
  - Workflow: `promptkit/workflows/tutor.md` — guide for tutoring/explanation sessions.
  - Workflow: `promptkit/workflows/reflect.md` — guide for documenting outcomes and next steps.
- Student notes live in `promptkit/notes/`; The table in `progress-journal.md` is main place to update with reflections. Instructor Activities are in `promptkit/activities/` (read-only).
- When new workflows arrive, expect additional files under `promptkit/workflows/`.