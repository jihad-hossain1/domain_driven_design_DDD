# Project Architecture & DDD Guide

This document explains the architectural decisions, folder structure, and Domain-Driven Design (DDD) patterns implemented in this project.

## High-Level Architecture

The project follows a **modular implementation of DDD** combined with **Clean Architecture** principles. The codebase is organized by **Modules** (features) rather than technical layers (controllers, models, views).

### Core Folder Structure (`src/`)

- `modules/`: Contains the feature-specific implementations (e.g., `users`, `todos`). This is where the business value lives.
- `shared/`: Contains code shared across modules.
  - `core/`: The "Kernel" of the DDD architecture. Base classes for Entities, Value Objects, Results, and Guards.
  - `infra/`: Shared infrastructure code (Database connections, Base Controllers, Router Middleware).
- `infra/`: Global infrastructure configurations (API routing root, Database connection setup).

---

## Domain-Driven Design Concepts

### 1. The Domain Layer (`src/modules/*/domain`)
The heart of the software. It has **no dependencies** on external frameworks (Express, Database, etc.).

- **Entities**: Mutable objects with a unique identity (`_id`).
  - *Example*: `User`, `Todo`.
  - *Base Class*: `Entity<T>` (`src/shared/core/Entity.ts`).
- **Value Objects**: Immutable objects defined by their attributes, not identity. Used for validating and encapsulating small pieces of domain logic.
  - *Example*: `UserEmail`, `UserPassword`.
  - *Base Class*: `ValueObject<T>`.
- **Aggregates**: Clusters of domain objects treated as a single unit.
  - *Example*: `User` is an Aggregate Root that might contain `UserEmail` and `UserPassword`.
  - *Base Class*: `AggregateRoot<T>`.

### 2. The Application Layer (`src/modules/*/useCases`)
Orchestrates the domain logic to perform specific tasks.

- **Use Cases**: Encapsulate a single business feature.
  - *Pattern*: Input DTO -> Execute -> Return `Result`.
  - *Responsibilities*: Fetching entities from repositories, invoking domain methods, saving changes.
- **DTOs (Data Transfer Objects)**: Simple interfaces defining data shape for inputs/outputs.

### 3. The Infrastructure Layer (`src/modules/*/infra`)
Implements the interfaces defined in the domain/application layers.

- **Mappers**: Transform raw database data to Domain Entities and vice-versa.
  - *Example*: `UserMap` converts a SQL row to a `User` entity.
- **Repositories**: Direct access to persistence (Database). Implement repository interfaces defined in the Domain/Application layer.
  - *Example*: `SqlUserRepository` implements `IUserRepository`.
- **HTTP**: Express controllers and routers.
  - *Controllers*: Handle HTTP requests, unpack DTOs, execute Use Cases, and return responses.

---

## Data Flow Example: Creating a User

1.  **Request**: `POST /users/signup` hits `UserRouter`.
2.  **Controller**: `CreateUserController` extracts `email` and `password` from `req.body` into a DTO.
3.  **Use Case**: `CreateUserUseCase` is executed with the DTO.
    *   Validates input using Value Objects (`UserEmail.create`, `UserPassword.create`).
    *   Checks if user exists using `IUserRepository`.
    *   Creates a new `User` Aggregate.
    *   Saves via `IUserRepository`.
4.  **Repository**: `SqlUserRepository` uses `UserMap` to convert the `User` aggregate into raw data and inserts it into the database using Drizzle ORM.
5.  **Response**: Controller returns `201 Created` or `400 Bad Request` based on the Use Case `Result`.

---

## Shared Kernel (`src/shared/core`)

- **Result<T>**: A monad implementation to handle operation outcomes (Success/Failure) without throwing exceptions for business logic errors.
- **Guard**: Generic validation clauses (e.g., checking nulls).
- **AppError**: Standardized application errors.

## Tech Stack
- **Language**: JavaScript / TypeScript
- **Framework**: Express.js
- **Database**: MySQL with Drizzle ORM
- **Testing**: Jest + Supertest
- **Docs**: Swagger / OpenAPI
