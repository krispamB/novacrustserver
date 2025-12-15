# Wallet Service (NestJS)

A simple wallet service built with **NestJS** and **TypeScript**, implementing basic wallet operations such as wallet creation, funding, transfers, and transaction history tracking.

This project was built as part of a backend take-home assessment, with a focus on **clarity, correctness, and clean structure**, rather than overengineering.

---

## Features

- Create a wallet
- Fund a wallet
- Transfer funds between wallets
- Fetch wallet details and transaction history
- Idempotent fund and transfer operations
- In-memory data storage

---

## Assumptions

The following assumptions were made to keep the implementation simple and focused on the core requirements:

1. **Single Currency Support**
    - The application only processes **Nigerian Naira (NGN)**.
    - Multi-currency support, exchange rates, and currency conversion are out of scope.

2. **No Authentication or Authorization**
    - There is **no user authentication or authorization**.
    - Wallets are accessed directly by wallet ID.
    - In a real-world system, wallet access would be restricted to authenticated and authorized users.

3. **In-Memory Storage**
    - Wallets, transactions, and idempotency keys are stored **in memory**.
    - All data will be lost when the application restarts.
    - This is intentional and acceptable for the scope of this assessment.

4. **DTO Validation**
    - Request payload validation (e.g., positive amounts) is handled using `class-validator` at the DTO level.
    - Unit tests focus on **service-level business logic**, not validation behavior.

---

## Idempotency Design

- Fund and transfer operations support **idempotency** via an `idempotencyKey`.
- If the same idempotency key is reused:
    - The operation is processed only once
    - Subsequent requests return the **same response**
- This prevents duplicate balance mutations caused by retries or network issues.

> In a production environment, idempotency keys would be stored in **Redis** using atomic operations and TTLs.

---

## Project Structure

```
src/
├── wallet/
│   ├── dto/
│   ├── entities/
│   ├── enums/
│   ├── wallet.service.ts
│   ├── wallet.controller.ts
│   └── wallet.module.ts
├── app.module.ts
└── main.ts
```

---

## Setup Instructions

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

---

### Installation

```bash
git clone git@github.com:krispamB/novacrustserver.git
cd novacrustserver
npm install
```

---

### Running the Application

```bash
npm run start:dev
```

The server will start on:

```
http://localhost:3000
```

---

### Running Unit Tests

```bash
npm run test
```

---

## API Overview

### Create Wallet

```
POST /wallets
```

---

### Fund Wallet

```
POST /wallets/:id/fund
```

---

### Transfer Funds

```
POST /wallets/transfer
```

---

### Get Wallet Details

```
GET /wallets/:id
```

---

## Scaling Notes (Production Considerations)

In a real-world production system:

- Wallet data would be stored in a persistent database (e.g. PostgreSQL)
- Transfers would be wrapped in **database transactions**
- Idempotency keys would be stored in **Redis** with TTL
- Authentication and authorization would be enforced
- Concurrency control would be handled at the database level

---

## Final Notes

This implementation intentionally avoids unnecessary complexity and focuses on:

- Clean service design
- Clear business rules
- Correct balance and transaction handling
- Readable and testable code
