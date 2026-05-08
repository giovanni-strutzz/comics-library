<div align="center">

# 📚 Comics Catalog API

### A smart, AI-powered GraphQL API for managing comic book collections — enriched automatically by Google Gemini.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.x-E0234E?style=flat-square&logo=nestjs)](https://nestjs.com/)
[![GraphQL](https://img.shields.io/badge/GraphQL-Code--First-E10098?style=flat-square&logo=graphql)](https://graphql.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-Caching-DC382D?style=flat-square&logo=redis)](https://redis.io/)
[![Gemini](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=flat-square&logo=google)](https://deepmind.google/technologies/gemini/)
[![CQRS](https://img.shields.io/badge/Architecture-CQRS-blueviolet?style=flat-square)]()

</div>

---

## 🧭 Overview

**Comics Catalog** is a backend API designed for comic book enthusiasts who want to organize their reading universe. Users can register individual comics, then group them into thematic collections — say, *"Spider-Man Complete Arcs"* or *"X-Men Classics"*.

The standout feature: every time a new collection is created, **Google Gemini AI** automatically kicks in to enrich it with contextual metadata — suggesting related story arcs, companion volumes, characters, and connected storylines — turning a simple list into a curated reading experience.

---

## 🚀 The Problem It Solves

Managing a large comic library is chaotic. Readers often don't know which volumes belong to an arc, what reading order to follow, or which series are connected. This API solves that by:

- Giving collectors a structured way to catalog and group their comics.
- Automatically providing AI-generated context for each collection — no manual research needed.
- Exposing everything through a clean, flexible GraphQL API that clients can query exactly as they need.

---

## 🏗️ Architecture

This project follows **CQRS (Command Query Responsibility Segregation)**, implemented via `@nestjs/cqrs`. The write side (commands) and read side (queries) are fully decoupled, making the system easier to scale, test, and reason about.

```
src/
├── modules/
│   ├── collections/         # Collection bounded context
│   │   ├── application/
│   │   │   ├── commands/    # Write operations (create, update)
│   │   │   └── queries/     # Read operations (list, find)
│   │   ├── domain/
│   │   │   ├── events/      # Domain events (e.g. CollectionCreated)
│   │   │   └── repositories/# Repository interfaces
│   │   └── presentation/
│   │       └── graphql/     # Resolvers, DTOs, GQL types
│   │
│   ├── comics/              # Comics bounded context (same structure)
│   │
│   └── ai/
│       ├── services/        # Gemini AI integration
│       ├── infrastructure/
│       │   └── prompts/     # YAML-based prompt templates
│       └── application/
│           └── listeners/   # Domain event listeners (enrich on create)
│
└── shared/
    ├── database/            # MongoDB schemas & concrete repositories
    └── cache/               # Redis module & provider
```

### Data Flow

```
GraphQL Mutation
      │
      ▼
  Resolver → CommandBus → CommandHandler → Repository (MongoDB)
                                │
                                ▼
                         Domain Event published
                                │
                                ▼
                    AI Listener picks up event
                                │
                                ▼
                    Gemini enriches collection metadata
```

---

## 🛠️ Tech Stack & Decisions

| Technology | Role | Why |
|---|---|---|
| **TypeScript** | Language | Type safety across the entire codebase; reduces runtime errors and improves DX in large projects |
| **NestJS** | Framework | Opinionated, modular architecture with native DI, CQRS, and decorators — perfect for domain-driven backend services |
| **GraphQL (Code-First)** | API layer | Lets clients request exactly what they need; code-first approach keeps schema in sync with TypeScript types at all times |
| **MongoDB + Mongoose** | Database | Flexible document model suits the schema of comics and collections, which vary widely in metadata |
| **Redis** | Caching | Speeds up repeated reads on collections and comics; reduces DB load in high-traffic scenarios |
| **Google Gemini** | AI enrichment | Provides rich contextual metadata (arcs, volumes, related series) for each collection automatically |
| **CQRS Pattern** | Architecture | Separates reads from writes, enabling independent scaling, cleaner testing, and a clear domain boundary |
| **Event-Driven (Domain Events)** | Decoupling | The AI enrichment is triggered via a `CollectionCreated` domain event — the core domain has zero knowledge of the AI module |
| **DataLoader** | Performance | Batches and deduplicates comic loading in GraphQL resolvers, preventing N+1 query problems |
| **YAML Prompt Templates** | AI prompts | Externalizes Gemini prompt definitions from code, enabling iteration on prompts without touching business logic |

---

## ✨ Key Features

- **Comic Management** — Create and query individual comics with full metadata.
- **Thematic Collections** — Group comics under a user-defined theme or reading arc.
- **AI-Powered Enrichment** — Upon collection creation, Gemini automatically suggests related arcs, companion volumes, and reading context.
- **GraphQL API** — Flexible, self-documenting API with strong typing.
- **Event-Driven Architecture** — Core domain is completely decoupled from AI integration via domain events.
- **Caching Layer** — Redis integration for performant repeated queries.
- **DataLoader** — N+1 query prevention for nested GraphQL resolvers.
- **Test Coverage** — Unit tests for listeners, services, and handlers (coverage reports included).

---

## 📡 GraphQL API — Quick Reference

### Create a Comic

```graphql
mutation {
  createComic(input: {
    title: "The Amazing Spider-Man #1"
    author: "Stan Lee"
    year: 1963
  }) {
    id
    title
    author
  }
}
```

### Create a Collection (triggers AI enrichment)

```graphql
mutation {
  createCollection(input: {
    name: "Spider-Man Origin Arcs"
    theme: "Origin stories and early villains"
    comicIds: ["<comic_id_1>", "<comic_id_2>"]
  }) {
    id
    name
    meta {
      relatedArcs
      suggestedVolumes
      aiSummary
    }
  }
}
```

### Query Collections

```graphql
query {
  collections {
    id
    name
    theme
    meta {
      relatedArcs
      suggestedVolumes
    }
    comics {
      title
      author
    }
  }
}
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 20+
- MongoDB instance
- Redis instance
- Google Gemini API key

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/comics-catalog.git
cd comics-catalog

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file at the project root:

```env
# Application
PORT=3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/comics-catalog

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key_here
```

### Running the App

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod
```

### Testing

```bash
# Unit tests
npm run test

# Unit tests with coverage
npm run test:cov

# End-to-end tests
npm run test:e2e
```

The GraphQL Playground will be available at: `http://localhost:3000/graphql`

---

## 🧪 Test Coverage

The project includes unit tests for all core application logic:

- `EnrichCollectionListener` — verifies the AI integration is triggered on domain events
- `GeminiService` — validates prompt construction and response handling
- Command/Query Handlers — ensures correct orchestration of domain and infrastructure layers

Coverage reports are generated in `coverage/lcov-report/index.html`.

---

## 📁 Project Structure Summary

```
src/
├── modules/
│   ├── ai/              # Gemini integration + event listeners
│   ├── collections/     # Collections CQRS module
│   └── comics/          # Comics CQRS module
└── shared/
    ├── cache/           # Redis
    └── database/        # MongoDB repositories & schemas
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/my-feature`)
3. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/)
4. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

Built with ☕ and a love for comics.

</div>