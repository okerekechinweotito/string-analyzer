# String Analyzer API

This server is a web service for analyzing strings, built with [Hono](https://hono.dev/). It allows you to get properties of a string, such as its length, whether it's a palindrome, and more. You can also filter the analyzed strings based on their properties.

## Getting Started

### Prerequisites

- Node.js (v20.11.17 or later)
- pnpm

### Installation

1. Install the dependencies:
   ```bash
   pnpm install
   ```

## Usage

### Development

To start the development server, run:

```bash
pnpm run dev
```

The server will start on `http://localhost:3000`.

## API Endpoints

### `POST /strings`

Analyzes a new string and stores its properties.

**Request Body:**

```json
{
  "value": "your string here"
}
```

**Success Response (201 Created):**

```json
{
  "id": "string-hash",
  "value": "your string here",
  "properties": {
    "length": 16,
    "is_palindrome": false,
    "unique_characters": 10,
    "word_count": 4,
    "sha256_hash": "string-hash",
    "character_frequency_map": { ... }
  },
  "created_at": "2023-10-21T12:00:00.000Z"
}
```

**Error Responses:**
- `409 Conflict`: String already exists in the system.
- `422 Unprocessable Entity`: Invalid data type for "value".

### `GET /strings`

Retrieves all analyzed strings, with optional filtering.

**Query Parameters:**

- `is_palindrome` (boolean): Filter by whether the string is a palindrome.
- `min_length` (number): Filter by minimum string length.
- `max_length` (number): Filter by maximum string length.
- `word_count` (number): Filter by the number of words in the string.
- `contains_character` (string): Filter by strings containing a specific character.

**Success Response (200 OK):**

```json
{
  "data": [ ... ],
  "count": 5,
  "filters_applied": { ... }
}
```

**Error Response:**
- `400 Bad Request`: Invalid query parameter values or types.

### `GET /strings/{string_value}`

Retrieves a specific analyzed string by its value.

**Success Response (200 OK):**

```json
{
  "id": "string-hash",
  "value": "your string here",
  ...
}
```

**Error Response:**
- `404 Not Found`: String does not exist in the system.

### `DELETE /strings/{string_value}`

Deletes a string from the system by its value.

**Success Response (204 No Content):** (Empty response body)

**Error Response:**
- `404 Not Found`: String does not exist in the system.

### `GET /strings/filter-by-natural-language`

Filters strings using a natural language query.

**Query Parameter:**

- `query` (string): The natural language query (e.g., "all single word palindromic strings").

**Success Response (200 OK):**

```json
{
  "data": [ ... ],
  "count": 3,
  "interpreted_query": {
    "original": "all single word palindromic strings",
    "parsed_filters": {
      "word_count": 1,
      "is_palindrome": true
    }
  }
}
```

**Error Responses:**
- `400 Bad Request`: Unable to parse natural language query.
- `422 Unprocessable Entity`: Query parsed but resulted in conflicting filters.

## Dependencies

- [hono](https://hono.dev/): A lightweight, fast web framework for Node.js.
- [@hono/node-server](https://hono.dev/getting-started/nodejs): Hono adapter for Node.js.
- [@hono/zod-validator](https://github.com/honojs/middleware/tree/main/packages/zod-validator): Hono middleware for Zod validation.
- [zod](https://zod.dev): A TypeScript-first schema definition language.

## Dev Dependencies

- [typescript](https://www.typescriptlang.org/): A typed superset of JavaScript that compiles to plain JavaScript.
- [tsx](https://github.com/esbuild-kit/tsx): A CLI tool to run TypeScript and ESM in Node.js.
- [@types/node](https://www.npmjs.com/package/@types/node): Type definitions for Node.js.

## Project Structure

```
/root
├───.gitignore
├───package.json
├───pnpm-lock.yaml
├───README.md
├───tsconfig.json
└───src/
    ├───app.ts
    ├───server.ts
    ├───controllers/ - Handles incoming requests and responses.
    │   └───strings.controller.ts
    ├───models/ - Defines the data structure and validators.
    │   └───string.schema.ts
    ├───routes/ - Defines the API routes.
    │   └───strings.route.ts
    ├───services/ - Contains the business logic of the application.
    │   ├───db.service.ts
    │   ├───string.service.ts
    │   └───nlp.service.ts
    └───utils/ - Contains utility functions.
        └───logger.ts
```
