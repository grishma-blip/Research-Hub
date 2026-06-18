export const initialVirtualMachines = [
  {
    id: "vm-aws-useast1-01",
    name: "aws-web-ec2-01",
    type: "t3.medium",
    ipAddress: "10.0.1.15",
    subnet: "PublicSubnet (US East VPC)",
    status: "running",
    services: [
      { name: "nginx", status: "active", port: 80 },
      { name: "php-fpm", status: "active", port: 9000 },
      { name: "ssh", status: "active", port: 22 }
    ],
    cpu: 28,
    ram: 45,
    disk: 38,
    uptime: "14d 6h 12m",
    os: "Ubuntu 22.04 LTS",
    region: "US East (N. Virginia)"
  },
  {
    id: "vm-aws-useast1-02",
    name: "aws-rds-mysql-primary",
    type: "db.r6g.large",
    ipAddress: "10.0.2.82",
    subnet: "DbSubnet (US East VPC)",
    status: "running",
    services: [
      { name: "mysql", status: "active", port: 3306 },
      { name: "ssh", status: "active", port: 22 },
      { name: "redis", status: "active", port: 6379 }
    ],
    cpu: 48,
    ram: 72,
    disk: 54,
    uptime: "45d 12h 4m",
    os: "Amazon Linux 2023",
    region: "US East (N. Virginia)"
  },
  {
    id: "vm-aws-useast1-gpu",
    name: "aws-gpu-worker-01",
    type: "g4dn.xlarge",
    ipAddress: "10.0.2.144",
    subnet: "ComputeSubnet (US East VPC)",
    status: "running",
    services: [
      { name: "docker", status: "active", port: 2375 },
      { name: "ssh", status: "active", port: 22 }
    ],
    cpu: 85,
    ram: 88,
    disk: 65,
    uptime: "3d 18h 30m",
    os: "Ubuntu 22.04 LTS (CUDA 12.1)",
    region: "US East (N. Virginia)"
  },
  {
    id: "vm-aws-useast1-staging",
    name: "aws-gateway-staging",
    type: "t3.micro",
    ipAddress: "10.0.1.99",
    subnet: "PublicSubnet (US East VPC)",
    status: "stopped",
    services: [
      { name: "nginx", status: "inactive", port: 80 },
      { name: "ssh", status: "inactive", port: 22 }
    ],
    cpu: 0,
    ram: 0,
    disk: 12,
    uptime: "Stopped",
    os: "Ubuntu 22.04 LTS",
    region: "US East (N. Virginia)"
  }
];

export const initialDockerContainers = [
  {
    id: "c-8a1f2b3c",
    name: "research-jupyter-notebook",
    image: "jupyter/datascience-notebook:latest",
    status: "running",
    ports: "8888:8888",
    cpu: 18,
    ram: "1.4 GB / 4.0 GB",
    uptime: "3 days"
  },
  {
    id: "c-9d8e7f6a",
    name: "spark-coordinator",
    image: "apache/spark:3.4.1",
    status: "running",
    ports: "8080:8080",
    cpu: 8,
    ram: "2.1 GB / 8.0 GB",
    uptime: "14 days"
  },
  {
    id: "c-5c4d3e2f",
    name: "rstudio-biostatistics",
    image: "rocker/rstudio:4.3.1",
    status: "running",
    ports: "8787:8787",
    cpu: 5,
    ram: "0.8 GB / 4.0 GB",
    uptime: "2 days"
  },
  {
    id: "c-1a2b3c4d",
    name: "tensorboard-viz",
    image: "tensorflow/tensorflow:latest-gpu",
    status: "stopped",
    ports: "6006:6006",
    cpu: 0,
    ram: "0 MB / 4.0 GB",
    uptime: "Stopped"
  }
];

export const initialSecurityRules = [
  {
    id: "sg-rule-01",
    direction: "inbound",
    protocol: "TCP",
    portRange: "80",
    source: "0.0.0.0/0",
    description: "Allow public HTTP web traffic"
  },
  {
    id: "sg-rule-02",
    direction: "inbound",
    protocol: "TCP",
    portRange: "443",
    source: "0.0.0.0/0",
    description: "Allow public HTTPS secure traffic"
  },
  {
    id: "sg-rule-03",
    direction: "inbound",
    protocol: "TCP",
    portRange: "22",
    source: "192.168.1.0/24",
    description: "Secure SSH admin login from campus VPN gateway"
  },
  {
    id: "sg-rule-04",
    direction: "inbound",
    protocol: "TCP",
    portRange: "3306",
    source: "10.0.1.0/24",
    description: "Allow database thread traffic only from PublicSubnet"
  },
  {
    id: "sg-rule-05",
    direction: "outbound",
    protocol: "All",
    portRange: "All",
    source: "0.0.0.0/0",
    description: "Allow outbound WAN network requests"
  }
];

export const initialDatabaseTelemetry = {
  status: "healthy",
  queriesPerSecond: 142,
  activeConnections: 18,
  cpuUtilization: 32,
  ramUtilization: 68,
  backupConfig: {
    rpo: 12, // Target: 12 hours RPO
    rto: 30, // Target: 30 mins RTO
    schedule: "0 */12 * * *", // cron
    enabled: true
  },
  recentBackups: [
    {
      id: "bak-aws-2026-06-14-00",
      timestamp: "2026-06-14 12:00:00",
      type: "Incremental",
      size: "4.2 GB",
      status: "Successful",
      rpoCompliance: "Under 12h Target (0m age)"
    },
    {
      id: "bak-aws-2026-06-13-12",
      timestamp: "2026-06-13 24:00:00",
      type: "Incremental",
      size: "4.1 GB",
      status: "Successful",
      rpoCompliance: "Under 12h Target"
    },
    {
      id: "bak-aws-2026-06-13-00",
      timestamp: "2026-06-13 12:00:00",
      type: "Full S3 Backup",
      size: "128.5 GB",
      status: "Successful",
      rpoCompliance: "Under 12h Target"
    }
  ]
};

export const initialOperationalRecords = [
  {
    id: "REC-001",
    title: "Gene Therapy Variant Sequencing Data B",
    lead: "Dr. Sarah Connor",
    department: "Genomics & Bio-Medicine",
    fileSize: "84.2 GB",
    storageLocation: "s3://researchhub-data-bucket/datasets/variant-seq-b.tar.gz",
    status: "Active",
    integrityHash: "sha256-a4f78e...98f4d",
    createdAt: "2026-06-10"
  },
  {
    id: "REC-002",
    title: "Dark Matter N-body Gravitational Sim V4",
    lead: "Prof. Charles Xavier",
    department: "Astrophysics",
    fileSize: "1.2 TB",
    storageLocation: "s3://researchhub-data-bucket/datasets/nbody-v4.parquet",
    status: "Active",
    integrityHash: "sha256-b9c1d2...d3e4f",
    createdAt: "2026-06-12"
  },
  {
    id: "REC-003",
    title: "Neural Network Synaptic Mapping Model",
    lead: "Dr. Alan Turing",
    department: "Cognitive Science",
    fileSize: "245.8 GB",
    storageLocation: "s3://researchhub-data-bucket/datasets/synapse-net.h5",
    status: "Pending Audit",
    integrityHash: "sha256-f8e7d6...c2b1a",
    createdAt: "2026-06-14"
  },
  {
    id: "REC-004",
    title: "COVID-19 Spatiotemporal Transmission Vectors",
    lead: "Dr. Elizabeth Blackwell",
    department: "Epidemiology",
    fileSize: "12.4 GB",
    storageLocation: "s3://researchhub-data-bucket/datasets/covid-vectors.csv",
    status: "Archived",
    integrityHash: "sha256-2a4c6e...8b0d2",
    createdAt: "2025-12-01"
  },
  {
    id: "REC-005",
    title: "Sub-zero Superconducting Meissner Effect Log",
    lead: "Prof. Richard Feynman",
    department: "Condensed Matter Physics",
    fileSize: "850 MB",
    storageLocation: "s3://researchhub-data-bucket/datasets/meissner-effect.xlsx",
    status: "Active",
    integrityHash: "sha256-7f8a9b...0c1d2",
    createdAt: "2026-06-14"
  }
];

export const initialWorkflowTasks = [
  {
    id: "TSK-101",
    title: "Approve AWS Budget Increase for g4dn.xlarge GPU Node",
    creator: "Prof. Charles Xavier",
    assignee: "Administrator (Primary)",
    priority: "high",
    status: "pending_approval",
    date: "2026-06-14",
    details: "Requesting $1,500/month additional budget allocation for standard GPU nodes to support dense particle simulations.",
    history: [
      { step: "Submitted by Investigator", user: "Prof. Charles Xavier", time: "2026-06-14 09:12", status: "done" },
      { step: "Financial Review", user: "Budget Manager", time: "2026-06-14 11:30", status: "done" },
      { step: "Final Admin Approval", user: "Administrator (Primary)", time: "Pending", status: "pending" }
    ]
  },
  {
    id: "TSK-102",
    title: "Deploy Docker Jupyter Notebook for New Research Interns",
    creator: "Dr. Sarah Connor",
    assignee: "Manager (System)",
    priority: "medium",
    status: "in_progress",
    date: "2026-06-13",
    details: "Spin up a shared jupyter/datascience-notebook with standard packages and Amazon S3 storage mounts.",
    history: [
      { step: "Submitted by Principal Investigator", user: "Dr. Sarah Connor", time: "2026-06-13 14:02", status: "done" },
      { step: "Approve EC2 Resource Allocation", user: "Manager (System)", time: "2026-06-13 16:45", status: "done" },
      { step: "Deploy Container Service", user: "Manager (System)", time: "Active Deployment", status: "pending" }
    ]
  },
  {
    id: "TSK-103",
    title: "Publish Genome Sequencing Dataset REC-001 publicly",
    creator: "Dr. Sarah Connor",
    assignee: "Administrator (Primary)",
    priority: "high",
    status: "approved",
    date: "2026-06-12",
    details: "Release human variant genome sequencing S3 object to NCBI GenBank repository after standard institutional approvals.",
    history: [
      { step: "Submitted by Principal Investigator", user: "Dr. Sarah Connor", time: "2026-06-12 08:00", status: "done" },
      { step: "Ethics & Compliance Check", user: "IRB Coordinator", time: "2026-06-12 10:15", status: "done" },
      { step: "Final Admin Approval", user: "Administrator (Primary)", time: "2026-06-12 14:30", status: "done" }
    ]
  },
  {
    id: "TSK-104",
    title: "Rotate SSH Keypairs across Staging EC2 nodes",
    creator: "System Monitor Cron",
    assignee: "Administrator (Primary)",
    priority: "low",
    status: "pending_approval",
    date: "2026-06-15",
    details: "Automated quarterly security compliance task. Disables old public keys in /home/ubuntu/.ssh/authorized_keys.",
    history: [
      { step: "Triggered by Automated Compliance Job", user: "Cron Service", time: "2026-06-15 00:00", status: "done" },
      { step: "Admin Key Deployment", user: "Administrator (Primary)", time: "Pending Action", status: "pending" }
    ]
  }
];

export const initialSystemLogs = [
  { time: "00:10:15", level: "info", source: "systemd", text: "Nginx service reload triggered by configuration change." },
  { time: "00:10:16", level: "info", source: "nginx", text: "Configuration check passed. Graceful restart successful." },
  { time: "00:11:02", level: "warning", source: "rds-mysql", text: "Thread cache limit reached (18/20). Tuning parameters suggested." },
  { time: "00:12:44", level: "info", source: "docker", text: "Pulled image rocker/rstudio:4.3.1 from Docker Hub." },
  { time: "00:13:02", level: "critical", source: "aws-waf", text: "Security Group Rule trigger: Blocked password attempts for user 'root' from 198.51.100.42 (15 attempts)." },
  { time: "00:13:20", level: "error", source: "cron-job", text: "Backup job failed to mount S3 bucket backups. Retrying in 5m." },
  { time: "00:13:45", level: "info", source: "kernel", text: "CPU Frequency Governor changed state: Perf Boost Mode Enabled." }
];

export const mockPricingTiers = {
  compute: [
    { type: "t3.micro (Shared CPU, 1GB RAM)", hourly: 0.0104, category: "General Purpose (Burstable)" },
    { type: "t3.medium (2 vCPUs, 4GB RAM)", hourly: 0.0416, category: "General Purpose (Burstable)" },
    { type: "m6i.large (2 vCPUs, 8GB RAM)", hourly: 0.096, category: "General Purpose" },
    { type: "c6i.xlarge (4 vCPUs, 16GB RAM)", hourly: 0.192, category: "Compute Optimized" },
    { type: "g4dn.xlarge (6 vCPUs, 16GB GPU RAM)", hourly: 1.25, category: "GPU Accelerator Instance" }
  ],
  storage: [
    { type: "Amazon S3 Standard (per GB)", monthlyGB: 0.023, category: "Object Storage" },
    { type: "EBS General Purpose SSD gp3 (per GB)", monthlyGB: 0.08, category: "Block Storage" },
    { type: "EBS Provisioned IOPS SSD io2 (per GB)", monthlyGB: 0.125, category: "High Performance Block" }
  ],
  networking: {
    dataTransferOut: 0.09, // per GB
    natGateway: 0.045 // hourly per NAT gateway
  },
  slaPricing: [
    { name: "Developer Tier (99.0% Uptime, Community Support)", factor: 1.0, cost: 0 },
    { name: "Business Critical Tier (99.9% Uptime, 24/7 Phone Support)", factor: 1.15, cost: 150 },
    { name: "Enterprise Premium Tier (99.99% Uptime, Dedicated AWS Support)", factor: 1.3, cost: 500 }
  ],
  regions: [
    { code: "useast1", name: "US East (N. Virginia)", markup: 1.0 },
    { code: "euwest1", name: "EU (Ireland)", markup: 1.08 },
    { code: "ap-south-1", name: "Asia Pacific (Mumbai)", markup: 1.12 },
    { code: "uswest2", name: "US West (Oregon)", markup: 1.02 }
  ]
};
