# 📘 ResearchHub — System Architecture & Project Documentation

Welcome to the comprehensive system documentation for **ResearchHub** (formerly the AWS Final Exam Assignment). This guide breaks down the project's purpose, UI views, data flow, state management, security model, and provides a study guide for presentations or vivas.

---

## 📖 1. Project Abstract & Overview

**ResearchHub** is an interactive cloud simulation platform disguised as an enterprise cloud console (styled like the AWS Management Console). 

* **Primary Purpose**: To demonstrate how academic institutions, medical labs, and research hubs can utilize cloud computing environments (Virtual Machines, Databases, Firewalls, Storage, and Pipeline Workflows) without incurring real-world costs.
* **Key Simulation Features**: Real-time VM telemetry monitoring, simulated Docker logs, dynamic firewall rule updates, MariaDB-to-S3 database backups, High-Performance Computing (HPC) research pipelines, and a multi-cloud pricing calculator.

---

## 🏗️ 2. System Architecture & Component Hierarchy

The application is built using a component-driven React architecture. State flows downwards from `src/App.jsx`, which acts as the central controller.

### Component Structure:
```text
src/
├── main.jsx (Root Entry)
├── App.jsx (Central State Manager)
├── App.css (Global Layout & Animations)
├── index.css (Custom UI Tokens, Custom Range Sliders & BADGES styling)
├── components/
│   ├── Sidebar.jsx (Console Navigation & Health Status badge)
│   └── TopBar.jsx (SSO User Info, Role Switcher, Notification Panel)
├── data/
│   └── mockData.js (Database telemetry templates, initial VM states)
└── views/
    ├── WelcomeView.jsx (SSO Portal / Landing Page / Industry Explorer)
    ├── DashboardView.jsx (SaaS Command Center - Stats Overview)
    ├── ComputeView.jsx (EC2 VM Controller & Docker logs)
    ├── NetworkingView.jsx (VPC Subnet Schema & Security Groups)
    ├── DatabasesView.jsx (SQL tables, IOPS charts & S3 Backups)
    ├── WorkflowsView.jsx (HPC job runner & progress tracking)
    ├── MonitoringView.jsx (CloudWatch centralized logs & graphs)
    ├── ExecutiveView.jsx (Cost scaling summaries)
    └── PricingView.jsx (Dynamic monthly cost calculator)
```

---

## 🛡️ 3. Role-Based Access Control (RBAC)

ResearchHub implements strict client-side role authorization. A user’s level determines which operations they can perform inside the console:

| Role | Access Level | Permitted Operations | Restricted Operations (Triggers "Access Denied" Toast) |
| :--- | :--- | :--- | :--- |
| **IT Administrator** (`admin`) | **Full Control** | All compute, network, database, and pipeline actions. | None. |
| **Principal Investigator** (`manager`) | **Read/Write (Budget & Pipelines)** | Start/stop VMs, run pipelines, view logs. | Terminating VMs, changing firewall rules. |
| **Research Fellow** (`researcher`) | **Read-Only (Database & Views)** | View telemetry, read tables, check console. | Running backups, modifying firewall rules, starting/stopping VMs, launching pipelines. |

* **Implementation Detail**: Actions verify the `activeRole` state. If unauthorized, they call `addToast("Access Denied: ...", "error")` and abort the logic.

---

## 🔍 4. Detailed Module Analysis

### 4.1 Welcome Portal (`WelcomeView.jsx`)
* **Features**: Industry tab selector demonstrating cloud applications, active multi-region standby replication check lists, and the SSO Portal.
* **Branding**: Implements the orange accent palette andsmile curves.

### 4.2 SaaS Command Center (`DashboardView.jsx`)
* **Stats Panel**: Aggregates state matrices to display totals (active VPC subnets, running VMs, DB sizing, and S3 storage volume).
* **Standby Controller**: Lets admins simulate region failures, shifting database traffic.

### 4.3 Compute Console (`ComputeView.jsx`)
* **EC2 VM fleet**: Allows starting/stopping VMs (updating state lists dynamically) and CPU/RAM charts.
* **Docker Logs**: Visualizes container statuses with stdout log terminals.

### 4.4 Networking Firewall (`NetworkingView.jsx`)
* **Interactive Diagram**: Renders the VPC subnetting layout.
* **Security Groups**: Add or delete firewall rules. Inputs validate protocol, port ranges, and CIDRs (e.g., `0.0.0.0/0`).

### 4.5 Databases & S3 Backup (`DatabasesView.jsx`)
* **MariaDB Grid**: Tabular view of patient records/clinical trials.
* **Simulated S3**: Incremental backups copy data packets to S3, record timestamp history, and check compliance metrics.

### 4.6 Research Pipelines (`WorkflowsView.jsx`)
* **HPC Job Scheduling**: Simulates genomic sequence alignments or ML training on compute clusters with interactive stdout consoles.

### 4.7 Proactive Monitoring (`MonitoringView.jsx`)
* **CloudWatch Log Stream**: Displays system audit traces. Includes category filters.
* **Uptime Widgets**: Live CPU/Memory dials.

### 4.8 Monthly Billing Calculator (`PricingView.jsx`)
* Estimates operational monthly bills in real-time based on compute instance type, database nodes, and gigabytes stored in S3.

---

## 🐳 5. DevOps & Container Configuration

The app is fully containerized, allowing unified deployment on any host.

### 5.1 Dockerfile
The project uses a multi-stage Docker build:
1. **Build Stage**: Sets up Node, runs `npm install`, and compiles the static code bundle via Vite (`npm run build`).
2. **Production Stage**: Uses a lightweight Nginx image to serve the compiled code assets on port 80.

### 5.2 Nginx configuration (`nginx.conf`)
Ensures custom Single Page Application (SPA) routing works smoothly by falling back to `index.html` on undefined subpaths.

---

## 🎓 6. Student Viva / Presentation Cheat Sheet

Use these quick answers if questioned by examiners:

### Q1. What does the project do?
> **Answer**: It is a simulated cloud console panel (ResearchHub) demonstrating infrastructure metrics, firewalls, and database operations tailored for academic collaboration and research management.

### Q2. How is Docker containerization set up?
> **Answer**: We use a multi-stage `Dockerfile`. The first stage builds the production bundle with Vite. The second stage serves it via Nginx, reducing the final image size.

### Q3. How does Role-Based Access Control work here?
> **Answer**: The central React component (`App.jsx`) tracks the active role state (`admin`, `manager`, `researcher`). When a restricted action is clicked, a handler blocks the operation and triggers a warning toast if the role has insufficient permissions.

### Q4. Where are database backups saved?
> **Answer**: Backups are simulated by compiling local database logs and sending them to a simulated Amazon S3 bucket, creating a persistent history record on the UI dashboard.

### Q5. How does Nginx route the app?
> **Answer**: Since it is a Single Page Application (SPA), Nginx is configured to fallback to `/index.html` for any routing requests, letting React handle page switches without 404 errors.
