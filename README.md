# 🌐 ResearchHub — Cloud Simulation & Infrastructure Command Center

ResearchHub is a high-fidelity, interactive cloud console dashboard simulating modern web development, Linux systems management, VPC networking boundaries, active standby database replication, and Docker container orchestration.

---

## ✨ Core Features & Simulated Modules

### 🛡️ 1. SSO Portal & Role-Based Access Control (RBAC)
* **IT Administrator**: Full administrative capability (start/stop/terminate instances, modify rules, configure systems).
* **Principal Investigator (Manager)**: Administrative control with budget approvals and read-write monitoring.
* **Research Fellow (Researcher)**: Read-only access restricts hazardous write actions (e.g., terminating nodes, adding firewall ports) with real-time UI/Toast rejection mechanisms.

### 📊 2. SaaS Command Center (Dashboard)
* High-level overview of infrastructure health, virtual network maps, real-time telemetry summaries, and system logs.
* Interactive controls to run automated MariaDB backups to Simulated Amazon S3 buckets.

### 💻 3. Compute Console (EC2 VM & Container Manager)
* **Virtual Machines**: Simulated server fleet listing CPU/RAM metrics, uptime, status, and control actions (launch new VMs, stop, start, terminate).
* **Docker Console**: Interactive panel showing container names, status tags, and live-updated stdout logs from containerized services.

### 🌐 4. Networking & Firewall Control (VPC & Security Groups)
* **VPC Subnet Map**: Interactive structural visualization of virtual networks, gateway routers, and routing tables.
* **Security Rules Configurer**: Firewall control panel to create or drop inbound/outbound rules (TCP/UDP, port numbers, custom IP ranges/CIDRs like `0.0.0.0/0`).

### 🗄️ 5. Databases & Storage (MariaDB & S3 Engine)
* Database dashboard detailing active connection graphs, transaction IOPS telemetry, and average query latency.
* Simulated MariaDB tables showing mock data records with sorting and pagination.
* Amazon S3 bucket integration showing backup logs, archive file sizes, and compliance metrics.

### ⚙️ 6. Pipelines & Workflow Scheduler
* Execute mock high-performance computing (HPC) tasks (e.g., Genomic Sequence Alignment, Risk Simulation, Neural Network Training).
* Progress-tracked job console showing active CPU runtime, node assignments, and step-by-step pipeline execution outputs.

### 📈 7. Proactive Monitoring & Log Management (CloudWatch)
* Live log console filtering system outputs by level (`Info`, `Warning`, `Critical`).
* Dynamic memory, disk, and CPU usage graphs to monitor resource health.

### 💰 8. Multi-Cloud Pricing & Cost Calculator
* Configure instances, block storage limits, S3 data transfers, and database nodes to estimate monthly operational pricing dynamically.

---

## 🛠️ Section 1: Running Locally (Vite Dev Server)

To start the development server on your local machine:

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Launch Dev Server**:
   ```bash
   npm run dev
   ```
3. **Open Browser**:
   Navigate to **[http://localhost:5175/](http://localhost:5175/)** (or the port specified in your console logs).

---

## 🐳 Section 2: Local Containerization (Docker)

To build and run the application in a local container (served via Nginx on port `8080`):

### Option A: Using Docker Compose (Recommended)
1. **Build and Run**:
   ```bash
   docker-compose up -d --build
   ```
2. **Access App**:
   Open **[http://localhost:8080/](http://localhost:8080/)** in your browser.
3. **Shutdown Container**:
   ```bash
   docker-compose down
   ```

### Option B: Using Plain Docker Commands
1. **Build Docker Image**:
   ```bash
   docker build -t researchhub:latest .
   ```
2. **Run Docker Container**:
   ```bash
   docker run -d -p 8080:80 --name researchhub_app researchhub:latest
   ```
3. **Stop Container**:
   ```bash
   docker stop researchhub_app && docker rm researchhub_app
   ```

---

## ☁️ Section 3: Deploying on AWS EC2 (Step-by-Step)

To deploy your containerized ResearchHub portal onto a live Linux VM on AWS, follow these steps:

### Step 1: Launch an AWS EC2 Instance
1. Log in to your **AWS Management Console**.
2. Navigate to **EC2** and click **Launch Instance**.
3. Configure the instance:
   * **Name**: `ResearchHub-Server`
   * **OS**: Select **Ubuntu Server (LTS)** or **Amazon Linux 2023** (which fulfills the Linux Administration requirement).
   * **Instance Type**: `t2.micro` (Free Tier eligible).
   * **Key Pair**: Create or select an existing `.pem` key pair for SSH access.
4. **Network Settings**:
   * Ensure "Allow SSH traffic from Anywhere" is enabled.
   * Click "Allow HTTP traffic from the internet" (Port 80) to expose the Nginx web server.

### Step 2: Connect to your EC2 Instance via SSH
Locate your instance's **Public IPv4 address** in the AWS console, open your terminal, and run:
```bash
# Set appropriate permissions for your SSH key file
chmod 400 your-key-pair.pem

# SSH into the Ubuntu instance
ssh -i "your-key-pair.pem" ubuntu@<your-ec2-public-ip>
```

### Step 3: Install Docker on the EC2 Server
Inside the SSH session on your EC2 VM, execute the following to set up Docker:
```bash
# Update package lists
sudo apt-get update -y

# Install Docker dependencies
sudo apt-get install -y apt-transport-https ca-certificates curl gnupg lsb-release

# Install Docker Engine
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Start Docker service and enable it to start on boot (systemctl controls)
sudo systemctl start docker
sudo systemctl enable docker

# Allow your user to run Docker commands without sudo
sudo usermod -aG docker $USER
exit # Exit SSH
```
*Reconnect via SSH to apply user groups.*

### Step 4: Clone and Launch the Container
1. Clone this repository on the EC2 instance:
   ```bash
   git clone <your-git-repository-url> researchhub
   cd researchhub
   ```
2. Build and run the container mapping port 80 directly:
   ```bash
   # Build the container image locally on the EC2 host
   docker build -t researchhub:latest .

   # Run the container on Port 80 (standard HTTP web server port)
   docker run -d -p 80:80 --name web_server researchhub:latest
   ```

### Step 5: Verify Your Live Cloud Website
1. Go to your **AWS EC2 Console**.
2. Select your instance and copy the **Public IPv4 DNS** (e.g., `ec2-xx-xx-xx-xx.compute-1.amazonaws.com`).
3. Open a browser tab and navigate to `http://<your-ec2-public-ip>`.
4. Your fully branded **ResearchHub** portal will load directly from the container running on AWS!
