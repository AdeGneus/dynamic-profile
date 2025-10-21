# Dynamic Profile Endpoint

A tiny Express API that exposes `/me` returning your profile plus a random cat fact from the Cat Facts API.

## Endpoint

- **GET** `/me`
- **Response Content-Type:** `application/json`

Example response:

```json
{
  "status": "success",
  "user": {
    "email": "you@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats sleep 70% of their lives."
}
```

> `timestamp` is the current UTC time in ISO 8601 format.
> `fact` comes from [https://catfact.ninja/fact](https://catfact.ninja/fact) on every request (no caching).

---

## Getting Started

### Prerequisites

- Node.js **v18+**
- yarn

### Install

```bash
yarn install
```

### Run (local)

```bash
yarn start
```

Visit: `http://localhost:8000/me`

### Quick Test

```bash
curl -s -H 'Accept: application/json' http://localhost:8000/me | jq .
```

---

## Tech Stack

- Node.js 18+
- Express

---
