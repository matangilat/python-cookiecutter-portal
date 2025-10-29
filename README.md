# Cookiecutter Microservice Portal

A Next.js web portal for browsing and generating microservices using the cookiecutter template.

## Features

- 🏠 **Home Page**: Overview of the portal and features
- 📚 **Service Catalog**: Browse available services (databases, queues, caches, monitoring)
- ✨ **Create Microservice**: Interactive form to configure and generate cookiecutter commands
<img width="1507" height="1188" alt="Screenshot 2025-10-29 at 12 25 57" src="https://github.com/user-attachments/assets/fc12cc63-cc4c-4581-9857-4a898956c328" />
<img width="1299" height="893" alt="Screenshot 2025-10-29 at 12 27 07" src="https://github.com/user-attachments/assets/9b6d4ef4-5ffd-4b26-8700-a10b938c7f37" />
<img width="1357" height="1183" alt="Screenshot 2025-10-29 at 12 27 19" src="https://github.com/user-attachments/assets/97ffafe0-5858-4cf5-93ef-ad237de5594c" />

## Repository

This portal generates microservices from:
**https://github.com/matangilat/python-cookiecutter-microservice**

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

### Home (`/`)
- Overview of the cookiecutter microservice template
- Quick navigation to catalog and create pages
- Feature highlights

### Catalog (`/catalog`)
- Browse all available services
- Filter by category (frameworks, databases, queues, caches, monitoring)
- View service features and deployment options

### Create Microservice (`/create`)
- Interactive form to configure your microservice
- Configure:
  - Project information
  - Web framework (FastAPI/Flask)
  - Database (PostgreSQL/MySQL/MongoDB)
  - Message queue (Kafka/RabbitMQ/SQS)
  - Cache (Redis/Memcached)
  - Monitoring and observability
  - CI/CD pipeline
- Generate cookiecutter command with all configurations
- Copy-to-clipboard functionality

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios (ready for API integration)

## Future Enhancements

- Backend API to execute cookiecutter directly
- GitHub integration to create repositories
- Template preview and file browser
- Saved configurations
- User authentication
- Template versioning
- Download generated projects as ZIP

## Project Structure

```
cookiecutter-portal/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── catalog/
│   │   │   └── page.tsx        # Service catalog page
│   │   └── create/
│   │       └── page.tsx        # Create microservice page
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## License

MIT
