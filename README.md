# 🚀 DevAnalytics

> Engineering Intelligence Platform that transforms GitHub activity into actionable team insights.

DevAnalytics is an engineering analytics dashboard designed for modern software teams. It aggregates repository activity, pull requests, commits, deployments, and engineering metrics into a single unified experience, helping teams make better delivery and productivity decisions.

Unlike traditional repository-centric analytics tools, DevAnalytics focuses on **team performance**, **delivery health**, and **AI-powered engineering insights**.

---

## ✨ Features

### 📊 Engineering Overview

Get a real-time snapshot of your engineering organization:

- Total Commits
- Open Pull Requests
- Build Success Rate
- Active Projects
- Engineering Trends

---

### 🤖 AI-Powered Insights

Transform raw engineering activity into meaningful narratives.

Example:

> Team velocity increased by 14% this month. Pull request review time improved by 22%, while deployment frequency remained stable across all production services.

---

### 📦 Repository Analytics

Track repository health and activity:

- Repository Performance
- Stars & Forks
- Open Issues
- Pull Request Statistics
- Commit Activity
- Contribution Heatmaps

---

### 👥 Team Performance Dashboard

Monitor engineering effectiveness across teams.

- Sprint Velocity
- Planned vs Completed Work
- Developer Metrics
- Contribution Analysis
- Engineering Health Indicators

---

### 🚀 Deployment Monitoring

Measure delivery performance with DORA-inspired metrics.

- Deployment Frequency
- Mean Time To Recovery (MTTR)
- Change Failure Rate
- Live Deployment Streams
- Pipeline Monitoring

---

### 🔍 Global Search

Search across:

- Repositories
- Developers
- Deployments
- Metrics
- Pull Requests

---

### 🔔 Real-Time Activity Feed

Stay updated with:

- Pull Requests
- Commits
- Deployments
- Reviews
- Team Activity

---

## 🎯 Vision

Most analytics tools show engineering data.

DevAnalytics aims to explain engineering performance.

Instead of answering:

> "What happened?"

DevAnalytics answers:

> "Why did it happen, and what should we do next?"

---

## 🏗️ Architecture

### MVP Architecture

```text
Next.js
│
├── App Router
├── Server Components
├── API Routes
├── Prisma
└── PostgreSQL
```

---

### Production Architecture

```text
┌──────────────────┐
│    Next.js Web   │
└─────────┬────────┘
          │
          ▼
┌──────────────────┐
│    NestJS API    │
└─────────┬────────┘
          │
 ┌────────┴────────┐
 ▼                 ▼
PostgreSQL      Redis
                     │
                     ▼
               BullMQ Worker
                     │
                     ▼
          GitHub Sync & AI Jobs
```

---

## 🛠 Tech Stack

### Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Shadcn/UI
- TanStack Query
- Recharts
- Framer Motion

### Backend

- NestJS
- Prisma ORM
- PostgreSQL
- Redis
- BullMQ

### Authentication

- GitHub OAuth
- NextAuth.js / Auth.js

### AI

- OpenAI API
- Engineering Insight Engine

### Infrastructure

- Docker
- GitHub Actions
- Railway / Coolify
- Vercel

---

## 📸 Screenshots

### Login

Engineering-grade authentication experience.

```text
/login
```

---

### Team Overview

High-level engineering intelligence dashboard.

```text
/overview
```

---

### Repository Analytics

Repository health and contribution analytics.

```text
/repositories
```

---

### Team Performance

Sprint and developer productivity insights.

```text
/team
```

---

### Deployment Monitoring

Deployment telemetry and delivery metrics.

```text
/deployments
```

---

## 🗺️ Roadmap

### Phase 1 — MVP

- [x] Authentication Flow
- [x] Dashboard UI
- [x] Repository Analytics
- [x] Team Performance Dashboard
- [x] Deployment Monitoring UI
- [x] Routing Simulation
- [ ] GitHub OAuth
- [ ] GitHub API Integration
- [ ] PostgreSQL Integration

---

### Phase 2 — Analytics Engine

- [ ] Background Sync Worker
- [ ] Repository Aggregation
- [ ] Pull Request Analytics
- [ ] Commit Analytics
- [ ] Engineering KPI Engine

---

### Phase 3 — AI Layer

- [ ] AI Weekly Summary
- [ ] Engineering Recommendations
- [ ] Sprint Health Analysis
- [ ] Productivity Insights

---

### Phase 4 — Enterprise

- [ ] Multi-Team Support
- [ ] Role-Based Access Control
- [ ] GitLab Integration
- [ ] Jira Integration
- [ ] Linear Integration
- [ ] Webhook System

---

## 📂 Project Structure

```text
devanalytics/
│
├── apps/
│   ├── web/
│   ├── api/
│   └── worker/
│
├── packages/
│   ├── ui/
│   ├── config/
│   ├── types/
│   └── utils/
│
├── docs/
│   ├── PRD.md
│   ├── UI_PAGES.md
│   ├── COMPONENTS.md
│   ├── ROUTING_SIMULATION_PRD.md
│   ├── DATABASE.md
│   └── API_CONTRACT.md
│
└── README.md
```

---

## 🚦 Getting Started

### Clone Repository

```bash
git clone https://github.com/yourusername/devanalytics.git
```

### Install Dependencies

```bash
pnpm install
```

### Start Development Server

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

---

## 🎨 Design Principles

DevAnalytics follows several principles:

- Team-first analytics
- AI-assisted insights
- Engineering-focused UX
- Fast navigation
- Data-driven decision making
- Enterprise scalability

---

## 🤝 Contributing

Contributions are welcome.

1. Fork repository
2. Create feature branch

```bash
git checkout -b feature/amazing-feature
```

3. Commit changes

```bash
git commit -m "feat: add amazing feature"
```

4. Push branch

```bash
git push origin feature/amazing-feature
```

5. Open Pull Request

---

## 📄 License

MIT License

---

## 👨‍💻 Author

**Dicky Ardiar Kurniawan**

Software Engineer • Fullstack Developer • Web3 Enthusiast

---

## ⭐ Why DevAnalytics?

GitHub tells you what happened.

DevAnalytics helps you understand why it happened.

Built for engineering teams that want visibility, velocity, and better delivery outcomes.
