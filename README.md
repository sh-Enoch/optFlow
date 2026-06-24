# OptFlow

OptFlow is a high-performance, multi-tenant B2B Micro-SaaS platform designed for developers and content creators. It automates media processing workflows by ingesting heavy raw images, asynchronously compressing and converting them into next-generation formats (WebP/AVIF), and serving them globally via edge network caching.

Built using a decoupled, event-driven architecture, OptFlow demonstrates how to optimize compute intensive operations without blocking the web application thread pool.

---

## System Architecture

OptFlow separates the request-response cycle from image processing computations using a worker pool and leverages cloud native services for global asset delivery.

```mermaid
graph TD
    %% Define Styles
    classDef client fill:#EBF5FB,stroke:#2E86C1,stroke-width:2px;
    classDef backend fill:#E8F8F5,stroke:#117A65,stroke-width:2px;
    classDef queue fill:#FEF9E7,stroke:#D4AC0D,stroke-width:2px;
    classDef cloud fill:#FBEEE6,stroke:#BA4A00,stroke-width:2px;

    %% Client Layer
    subgraph Client Layer
        A[Next.js Dashboard UI]:::client
        B[Developer Client / API Requests]:::client
    end

    %% Compute & Backend Layer
    subgraph Compute & API Gateway
        C[Django REST Framework]:::backend
        D[(PostgreSQL Database)]:::backend
    end

    %% Async Task Queue
    subgraph Asynchronous Pipeline
        E[Redis Message Broker]:::queue
        F[Celery Background Workers]:::queue
    end

    %% Infrastructure Layer
    subgraph GCP Infrastructure
        G[(Private Raw GCS Bucket)]:::cloud
        H[(Public Optimized GCS Bucket)]:::cloud
        I[Google Cloud CDN]:::cloud
    end

    %% Data Flow Connections
    A & B -->|1. Multipart Upload / API Key| C
    C -->|2. Save Metadata status: processing| D
    C -->|3. Offload Raw Media File| G
    C -->|4. Push Job Trigger| E
    E -->|5. Consume Task| F
    F -->|6. Compress to WebP & AVIF| F
    F -->|7. Stream Finished Assets| H
    F -->|8. Update Status: completed| D
    H -->|9. Edge Cache Delivery| I
    I -->|10. Sub-100ms Delivery| A
```

---

## Technical Stack

Frontend: Next.js (TypeScript), Tailwind CSS, Lucide React, Recharts (Dynamic Latency/Compression Metrics)

Backend: Django REST Framework, Celery, PostgreSQL

Message Broker: Redis

DevOps & Cloud: Google Cloud Platform (Cloud Run, Google Cloud Storage, Cloud CDN), Terraform (Infrastructure as Code), Docker

CI/CD: GitHub Actions

---

## Core Features & Capabilities

1. Multi-Channel Ingestion
   Creator Dashboard: An interactive web portal supporting multi-file drag-and-drop batch actions, live status indicators, and side-by-side interactive compression quality checks.

Developer REST API: Token-authorized endpoints secured via API Key rotation middleware (X-API-Key) allowing headless pipeline integration.

2. High-Throughput Media Engine
   Non-Blocking Operations: Implements 202 Accepted ingestion semantics, offloading heavy calculations to isolated background consumer processes.

Format Evolution: Automatically compiles raw matrices into highly optimized .webp and .avif encodings with dynamic downscaling boundaries.

3. Edge Topography & Delivery
   Static Assets Isolation: Abstracted file system dependencies decoupled from application runtime blocks utilizing isolated bucket tiers.

Sub-100ms Ingress/Egress: Leverages globally synchronized HTTP(S) Edge Balancing and caching profiles to drastically truncate Time-to-First-Byte (TTFB).

4. B2B Tier Guardrails (Monetization Vectors)
   Includes embedded token buckets enforcing request frequency caps (Rate-Limiting).

Real-time metadata byte tracking monitoring cumulative tenant egress margins to flag explicit usage thresholds (e.g., Free 2GB tier bounds).

---

## Getting Started (Local Development)

Prerequisites
Docker & Docker Compose

Google Cloud SDK (for service account access token context)

Environment Configuration
Create a .env configuration file inside the root workspace directory matching the schema below:

Code snippet
DEBUG=True
SECRET_KEY=your_django_runtime_secret
DATABASE_URL=postgres://postgres:postgres@db:5432/optflow
REDIS_URL=redis://redis:6379/0
GCP_PROJECT_ID=your_gcp_project
GCS_BUCKET_RAW=your_raw_bucket_name
GCS_BUCKET_OPTIMIZED=your_optimized_bucket_name
Launching Environment Assemblies
Execute the local multi-container composition setup script:

Bash
docker-compose up --build
The system components will initialize on the designated listener patterns:

Application API Portal: http://localhost:8000/api/v1/

Client Interface Workspace: http://localhost:3000/

---

## Infrastructure Deployment (GitOps Production)

The live application profile maps exactly to code components declared inside the terraform/ directory.

Bash
cd terraform/
terraform init
terraform plan
terraform apply
Every merge to the main stable branches invokes a programmatic action within .github/workflows/deploy.yml:

Executes formatting configurations and localized validation steps.

Compiles targeted, decoupled, multi-tier OCI images.

Signs and registers targets securely within the Google Artifact Registry.

Signals rolling structural environment upgrades directly to Google Cloud Run instances.
