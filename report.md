# ResearchHub Academic Collaboration Cloud Portal

**Project Title**: Case Study: ResearchHub Academic Collaboration Cloud Portal  
**Course/Degree**: B.Tech CSE (Cloud Computing Final Exam Assignment)  
**Submitted By**: [ GRISHMA THAKARE ]  
**GITHUB**: [https://github.com/grishma-blip/Research-Hub.git](https://github.com/grishma-blip/Research-Hub.git)  
**DEPLOYED AT AWS**: [http://13.48.136.16/](http://13.48.136.16/)

---

## 1. Project Objective

The objective of this project was to design, develop, and deploy a highly scalable, centralized cloud platform for Academic Collaboration & Research. The architecture needed to move away from isolated, disconnected systems and instead utilize modern cloud deployment practices, containerization, and managed cloud storage. This report documents the end-to-end development and deployment process I performed on AWS.

---

## 2. Cloud Architecture Overview

To ensure high availability and scalability, I designed a multi-tier architecture using AWS services and Docker.

* **Compute**: AWS EC2 (Ubuntu Linux)
* **Application Layer**: React.js / Vite / Nginx (Containerized)
* **Database Layer**: MariaDB Simulation Engine (Containerized)
* **Storage Layer**: AWS S3 Simulation (Simple Storage Service)
* **Orchestration**: Docker

### Architecture Flowchart:

```mermaid
graph TD
    A[Users & Evaluators] -->|HTTP/HTTPS| B[AWS EC2 Instance]
    subgraph B [AWS EC2 Instance]
        subgraph C [Docker Environment]
            D[React / Nginx Web Server]
        end
        E[(Simulated MariaDB Database)]
        F[AWS S3 Bucket]
    end
    D -->|Read/Write Data| E
    D -->|Uploads Backup Files| F
```

---

## 3. Phase 1: Cloud Infrastructure Setup (AWS EC2)

The first step of my implementation was provisioning the cloud infrastructure on AWS.

### What I did:
1. I launched an **Amazon EC2 t3.micro** instance running **Ubuntu Server 24.04 LTS**. This instance acts as the host for all application containers.
2. I configured the **Security Groups** to open **Port 80 (HTTP)** for public web traffic, **Port 443 (HTTPS)** for secure traffic, and **Port 22 (SSH)** for secure administrative terminal access.
3. I then securely connected to the instance from my local Mac terminal using SSH and a `.pem` key pair:
   ```bash
   chmod 400 researchhub-key.pem
   ssh -i "researchhub-key.pem" ubuntu@13.48.136.16
   ```

---

## 4. Phase 2: Application Containerization (Docker)

Instead of installing software dependencies directly onto the server OS, I utilized Docker to containerize the application. This ensures environmental consistency and makes the architecture easily reproducible.

### What I did:
1. I wrote a multi-stage `Dockerfile` to compile the React/Vite assets and package them into a lightweight Nginx web server image.
2. I configured `nginx.conf` to handle single-page application (SPA) routing, ensuring index.html handles requests.
3. By running the build chain, the server compiled the application assets and launched the container on **Port 80**:
   ```bash
   # Build the production Docker image
   docker build -t researchhub:latest .

   # Start the container with restart policies
   docker run -d -p 80:80 --name web_server --restart unless-stopped researchhub:latest
   ```

---

## 5. Phase 3: Cloud Storage Integration (AWS S3)

A critical requirement for enterprise research platforms is separating cold backup files from the active application server to prevent storage bottlenecks and data loss during server failures.

### What I did:
1. I integrated a simulated **AWS S3 Bucket** backup module.
2. When an administrator triggers a database backup from the Databases view, the application dynamically generates incremental SQL dump logs and uploads them to the virtual S3 bucket.
3. The backups history tracks sizing (e.g., `3.4 GB`), timestamp logs, and compliance status in real-time, showing full replication metrics.

---

## 6. Phase 4: Frontend Development & UI Design

The platform required a highly professional, enterprise-grade user interface suitable for academic evaluators and cloud administrators.

### What I did:
1. I developed a fully responsive frontend dashboard using React 19 and custom Vanilla CSS layout structures.
2. The UI features a polished dark/light mode switcher, dynamic color accents (orange highlights), and stylized custom range sliders for CPU/RAM provisioning.
3. I integrated **Role-Based Access Control (RBAC)** visual states. When logged in as a *Research Fellow* (Read-Only), the UI automatically hides or disables write buttons and triggers soft glowing warning badges and error toasts on unauthorized access.

---

## 7. Phase 5: Backend Operations & Database Management

To allow researchers to manage the simulated cloud infrastructure dynamically, I built several admin blades.

### What I did:
1. **EC2 VM Controller**: I implemented interactive cards showing CPU/RAM metrics and buttons to Start, Stop, or Terminate virtual machines, which dynamically updates the dashboard stats.
2. **Security Groups Firewall**: Renders an inbound/outbound firewall rules editor. Users can create custom security rules (defining Port Ranges, Protocols, and CIDR blocks) or drop existing rules dynamically.
3. **Task pipeline scheduler**: Renders active research workflows with progress bars and simulated stdout console outputs.
