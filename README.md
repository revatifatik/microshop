# Microshop

Microshop is a small e-commerce demo built to show how a frontend, an API gateway, and multiple Express services can work together in a microservice-style setup. The repository includes a React client, an API gateway, a product service, an order service, and a shared PostgreSQL database.

It is intentionally compact, which makes it useful for learning service boundaries, request forwarding, health checks, validation, and containerized local development.

## Architecture

```mermaid
flowchart LR
		UI[React Client\nVite + MUI] --> GW[API Gateway\nExpress]
		GW --> PS[Product Service\nExpress + PostgreSQL]
		GW --> OS[Order Service\nExpress + PostgreSQL]
		PS --> DB[(PostgreSQL)]
		OS --> DB
```

## Features

- Add and list products through the product service.
- Create and list orders through the order service.
- Route all client traffic through a dedicated API gateway.
- Validate incoming request payloads with Zod.
- Expose `health` and `ready` endpoints for service checks.
- Run the backend stack with Docker Compose.

## Tech Stack

- Frontend: React 19, TypeScript, Vite, Material UI, Axios
- Gateway: Node.js, Express, `http-proxy-middleware`
- Services: Node.js, Express, Zod, PostgreSQL driver (`pg`)
- Infrastructure: Docker, Docker Compose, PostgreSQL 16

## Services and Ports

| Component | Port | Purpose |
| --- | --- | --- |
| Gateway | `4000` | Single entry point for product and order APIs |
| Product Service | `4001` | Handles product reads and writes |
| Order Service | `4002` | Handles order reads and writes |
| PostgreSQL | `5432` | Shared database for both services |
| React Client | `5173` | Local Vite dev server |

## Repository Structure

```text
microshop/
|- client/            # React + TypeScript frontend
|- gateway/           # API gateway that proxies requests to services
|- product-service/   # Product CRUD endpoints and DB access
|- order-service/     # Order endpoints and DB access
|- docker-compose.yml # Backend orchestration
`- README.md
```

## How Requests Flow

1. The React client sends requests to `http://localhost:4000`.
2. The gateway forwards product traffic to the product service and order traffic to the order service.
3. Both services read from and write to the same PostgreSQL database.
4. The client renders live product and order data returned by the gateway.

The gateway also supports `/add-products` and `/add-orders` aliases internally, rewriting them to `/products` and `/orders` before forwarding.

## Prerequisites

Make sure you have the following installed:

- Node.js 20 or newer
- npm
- Docker Desktop or Docker Engine with Compose support
- PostgreSQL client tools if you want to initialize the schema manually from your host

## Quick Start with Docker

This is the fastest way to run the backend stack.

### 1. Start the containers

From the repository root:

```bash
docker compose up --build
```

This starts:

- PostgreSQL on `localhost:5432`
- Product service on `localhost:4001`
- Order service on `localhost:4002`
- Gateway on `localhost:4000`

### 2. Create the database schema

This repository does not currently include migrations or automatic table creation. After the database container is up, create the required tables manually.

Using `psql` from your host:

```sql
CREATE TABLE IF NOT EXISTS products (
	id SERIAL PRIMARY KEY,
	name TEXT NOT NULL,
	price NUMERIC(10, 2) NOT NULL CHECK (price > 0)
);

CREATE TABLE IF NOT EXISTS orders (
	id SERIAL PRIMARY KEY,
	product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
	quantity INTEGER NOT NULL CHECK (quantity > 0)
);
```

Connection details used by Docker Compose:

- Host: `localhost`
- Port: `5432`
- Database: `microshop`
- User: `postgres`
- Password: `postgre`

Example:

```bash
psql -h localhost -U postgres -d microshop
```

Or run it inside the database container:

```bash
docker compose exec db psql -U postgres -d microshop
```

### 3. Start the frontend

The frontend is present in the repository but is currently commented out in `docker-compose.yml`, so run it separately:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Local Development Without Docker

You can also run every service directly on your machine.

### 1. Start PostgreSQL

Create a local database named `microshop` and run the same schema shown above.

Default local connection string expected by both services:

```text
postgres://postgres:postgre@localhost:5432/microshop
```

### 2. Run the backend services

Open separate terminals for each service.

Gateway:

```bash
cd gateway
npm install
npm run dev
```

Product service:

```bash
cd product-service
npm install
npm run dev
```

Order service:

```bash
cd order-service
npm install
npm run dev
```

### 3. Run the frontend

```bash
cd client
npm install
npm run dev
```

## Environment Variables

These defaults are already hardcoded in the services, so `.env` files are optional for local development.

### Gateway

| Variable | Default |
| --- | --- |
| `PORT` | `4000` |
| `PRODUCT_SERVICE_URL` | `http://localhost:4001` |
| `ORDER_SERVICE_URL` | `http://localhost:4002` |
| `NODE_ENV` | `development` |

### Product Service

| Variable | Default |
| --- | --- |
| `PORT` | `4001` |
| `DATABASE_URL` | `postgres://postgres:postgre@localhost:5432/microshop` |
| `NODE_ENV` | `development` |

### Order Service

| Variable | Default |
| --- | --- |
| `PORT` | `4002` |
| `DATABASE_URL` | `postgres://postgres:postgre@localhost:5432/microshop` |
| `NODE_ENV` | `development` |

## API Reference

All client-facing API requests should go through the gateway at `http://localhost:4000`.

### Health Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Gateway health check |
| `GET` | `/ready` | Gateway readiness check against downstream services |
| `GET` | `http://localhost:4001/health` | Product service health |
| `GET` | `http://localhost:4001/ready` | Product service readiness check against PostgreSQL |
| `GET` | `http://localhost:4002/health` | Order service health |
| `GET` | `http://localhost:4002/ready` | Order service readiness check against PostgreSQL |

### Products

#### List products

```http
GET /products
```

Example response:

```json
[
	{
		"id": 1,
		"name": "Keyboard",
		"price": "99.99"
	}
]
```

#### Create a product

```http
POST /products
Content-Type: application/json
```

Request body:

```json
{
	"name": "Mechanical Keyboard",
	"price": 99.99
}
```

Validation rules:

- `name` must be a non-empty string.
- `price` must be a positive number.

### Orders

#### List orders

```http
GET /orders
```

Example response:

```json
[
	{
		"id": 1,
		"product_id": 1,
		"quantity": 2,
		"name": "Mechanical Keyboard",
		"price": "99.99"
	}
]
```

#### Create an order

```http
POST /orders
Content-Type: application/json
```

Request body:

```json
{
	"product_id": 1,
	"quantity": 2
}
```

Validation rules:

- `product_id` must be a positive integer.
- `quantity` must be a positive integer.
- `product_id` must reference an existing product row.

## Example Manual API Test

Create a product:

```bash
curl -X POST http://localhost:4000/products \
	-H "Content-Type: application/json" \
	-d '{"name":"Mouse","price":49.99}'
```

Create an order:

```bash
curl -X POST http://localhost:4000/orders \
	-H "Content-Type: application/json" \
	-d '{"product_id":1,"quantity":3}'
```

List data:

```bash
curl http://localhost:4000/products
curl http://localhost:4000/orders
```

## Frontend Notes

- The React client currently calls the gateway directly at `http://localhost:4000`.
- The UI provides two workflows: add products and place orders.
- Product and order tables are loaded when the page mounts.

## Current Limitations

- No migration or seed system is included yet.
- Both backend services share one database rather than owning separate datastores.
- The client container exists, but it is not enabled in the root Docker Compose file.
- There are no automated tests in the repository yet.

## Suggested Improvements

- Add database migrations and seed scripts.
- Add service-level tests and end-to-end tests.
- Add a dedicated client service to Docker Compose.
- Introduce product inventory and order status workflows.
- Add observability tooling such as structured logs and metrics.

## License

This project does not currently declare a license. Add one before publishing if you want to define reuse terms clearly on GitHub.
