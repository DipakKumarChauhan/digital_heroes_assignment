# Design Document: Lumina Skincare System Architecture

## 1. System Overiew
The system follows a micro-service inspired architecture with a clear separation between the presentation layer (Next.js) and the business logic layer (FastAPI).

### Data Flow Diagram
```mermaid
graph TD
    User((Customer)) -->|HTTPS| Frontend[Next.js Application]
    Frontend -->|API Calls| API[FastAPI Backend]
    API -->|SQL| DB[(PostgreSQL)]
    API -->|Logs| Logging[Structured Logs]
    Admin((Merchant)) -->|Management| API
```

## 2. API Documentation (OAS 3.0 Preview)

### Base Path: `/api/v1`

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/health` | GET | Returns service status & DB connectivity. |
| `/products` | GET | Fetch all products with filters. |
| `/products/{id}` | GET | Fetch detailed product metadata. |
| `/cart` | POST | Manage customer cart session. |
| `/checkout` | POST | Initialize simulated payment & order creation. |

## 3. Data Schema (Core Models)

### Product
- `id`: UUID (PK)
- `name`: String (Optimized for SEO)
- `description`: Text (AI-enhanced)
- `price`: Decimal
- `variants`: JSON (Size, Color, Type)
- `images`: Array<URL>

### Order
- `id`: UUID (PK)
- `status`: Enum (Pending, Processing, Completed)
- `total_price`: Decimal
- `customer_info`: JSON

## 4. Docker Strategy
We use **Multi-stage Builds** to minimize image size and maximize security.

- **Phase 1 (Build):** Install dependencies and compile assets (Next.js / Pip).
- **Phase 2 (Run):** Copy only necessary artifacts to a slim base image (e.g., `python:3.11-slim` or `node:alpine`).

## 5. UI/UX Principles
- **Color Ratio:** 60% Pearl White (#F9F9F9), 30% Forest Green (#1B3022), 10% Gold (#C5A059).
- **Typography:** Serif for Headings (Elegant), Sans-serif for Body (Readable).
- **Conversion focus:** Sticky "Add to Cart", Trust signals on checkout.
