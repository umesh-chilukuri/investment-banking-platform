
---

# 🚀 Investment Banking Platform

## CI/CD & AWS EC2 Deployment Guide (Jenkins + Docker)

---

## 1. Overview

This document explains **how CI/CD and deployment are implemented** for the Investment Banking Platform using:

* **GitHub** – source code repository
* **Jenkins** – CI/CD automation
* **Docker & Docker Compose** – containerization and orchestration
* **Docker Hub** – container image registry
* **AWS EC2** – deployment environment
* **Kafka** – event-driven messaging (internal)

The design follows a **CI/CD-first philosophy**, where **Jenkins is the only component responsible for building Docker images**.

---

## 2. Architecture Overview

```
Developer
   ↓ git push
GitHub Repository
   ↓ (Webhook / Manual Trigger)
Jenkins (on EC2)
   ↓
Docker Build (Frontend + Backend)
   ↓
Docker Hub (Image Registry)
   ↓
Docker Compose (Pull & Run)
   ↓
Containers on EC2
   ├── Frontend (Nginx + React) → Port 90
   ├── Backend (Spring Boot)    → Port 9090
   ├── Kafka                   → Internal
   └── Zookeeper               → Internal
```

### Key Design Decisions

* Single EC2 instance (cost-effective, interview-friendly)
* Jenkins runs **on the same EC2** as containers
* Kafka is **not exposed publicly**
* Reverse proxy avoids hardcoded backend URLs
* Docker Hub is the **source of truth** for images

---

## 3. Deployment Philosophy (VERY IMPORTANT)

This project strictly follows:

### ✅ CI/CD-First Approach

* Docker images are built **ONLY by Jenkins**
* Docker Compose **never builds images**
* Docker Compose only:

  * Pulls images from Docker Hub
  * Runs containers
* The **first Jenkins run bootstraps** the system

> There are **no local Docker image builds** outside Jenkins.

This matches real-world CI/CD practices.

---

## 4. Prerequisites

* AWS Account
* GitHub Account
* Docker Hub Account
* EC2 Key Pair (SSH)
* Jenkins credentials:

  * GitHub access
  * Docker Hub credentials

---

## 5. AWS EC2 Setup

### Instance Configuration

* **OS**: Ubuntu 22.04 LTS
* **Instance Type**: `t3.medium` (recommended)
* **Storage**: ≥ 30 GB

### Security Group Rules

| Port | Purpose     | Access        |
| ---- | ----------- | ------------- |
| 22   | SSH         | My IP only    |
| 90   | Frontend    | Public        |
| 9090 | Backend API | Public        |
| 8080 | Jenkins     | My IP only    |
| 9092 | Kafka       | ❌ Not exposed |

> Kafka is accessed only via SSH + `docker exec`.

---

## 6. Docker Installation (EC2)

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker ubuntu
sudo usermod -aG docker jenkins
logout
```

### Install Docker Compose (Plugin)

```bash
sudo apt install -y docker compose-plugin
docker compose version
```

---

## 7. Jenkins Installation

### Install Java

```bash
sudo apt install -y openjdk-17-jdk
```

### Install Jenkins

```bash
curl -fsSL https://pkg.jenkins.io/debian/jenkins.io-2023.key | sudo tee \
  /usr/share/keyrings/jenkins-keyring.asc > /dev/null

echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] \
  https://pkg.jenkins.io/debian binary/ | sudo tee \
  /etc/apt/sources.list.d/jenkins.list > /dev/null

sudo apt update
sudo apt install -y jenkins
sudo systemctl start jenkins
sudo systemctl enable jenkins
```

Access:

```
http://<EC2_PUBLIC_IP>:8080
```

Unlock Jenkins:

```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

---

## 8. Jenkins Configuration

### Required Jenkins Plugins

* Pipeline
* Git
* GitHub Integration
* Docker Pipeline
* Credentials Binding

### Docker Access Verification

```bash
sudo -u jenkins docker ps
```

---

## 9. Jenkins Credentials

### Docker Hub

* Type: Username & Password
* ID: `dockerhub-creds`

### GitHub (if private repo)

* Username + PAT
* ID: `github-credentials`

---

## 10. CI/CD Pipeline Flow (FINAL)

### Jenkins Pipeline Responsibilities

1. Checkout code from GitHub
2. Build Docker images:

   * Backend
   * Frontend
3. Tag images with:

   * `latest`
   * Jenkins `BUILD_NUMBER`
4. Push images to Docker Hub
5. Pull latest images using Docker Compose
6. Deploy containers on EC2

### What Jenkins **does NOT do**

* ❌ No file copying to `/opt`
* ❌ No `docker compose build`
* ❌ No local image builds

---

## 11. First-Time Deployment (Bootstrap)

⚠️ **Important Concept**

Before the **first Jenkins run**:

* Docker Hub has **no images**
* `docker compose up` will fail

### Correct Bootstrap Process

1. Run Jenkins pipeline **once**
2. Images are pushed to Docker Hub
3. From this point onward:

   ```bash
   docker compose up -d
   ```

   works anywhere

This is **expected and correct behavior**.

---

## 12. Docker Compose Usage

Docker Compose is used **only at runtime**.

### Allowed Commands

```bash
docker compose pull
docker compose up -d
docker compose down
docker compose ps
```

### Not Allowed

```bash
docker compose build
docker compose up --build
```

---

## 13. Application Access

| Service     | URL                           |
| ----------- | ----------------------------- |
| Frontend    | `http://<EC2_PUBLIC_IP>:90`   |
| Backend API | `http://<EC2_PUBLIC_IP>:9090` |
| Jenkins     | `http://<EC2_PUBLIC_IP>:8080` |

---

## 14. Kafka Verification (Internal)

```bash
docker exec -it kafka kafka-topics \
  --list \
  --bootstrap-server localhost:9092
```

Consume messages:

```bash
docker exec -it kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic deal-events \
  --from-beginning
```

Kafka is **internal-only**, which is a security best practice.

---

## 15. Update Flow (CI/CD in Action)

1. Make a code change
2. Push to GitHub
3. Jenkins triggers automatically
4. New images are built & pushed
5. Containers are redeployed

> No manual server access required.

---

## 16. Rollback Strategy

Because images are tagged with build numbers:

```bash
docker pull umesh802/investment-banking-backend:42
```

Rollback is straightforward and safe.

---

## 17. Interview Explanation (MEMORIZE)

> “Jenkins builds and publishes Docker images to Docker Hub. Docker Compose is used only as a runtime orchestrator to pull and run those images on EC2. This cleanly separates CI and CD responsibilities.”

---

## 18. Key Takeaways

* CI/CD-first design
* Jenkins is the only image builder
* Docker Hub is the artifact registry
* Docker Compose is runtime-only
* Kafka is internal and secure
* Reverse proxy avoids environment coupling
* Cost-effective and interview-friendly architecture

---

## 19. Final Statement

> This setup demonstrates a **realistic, industry-aligned CI/CD pipeline** suitable for interviews and real deployments, balancing simplicity, correctness, and best practices.

---

