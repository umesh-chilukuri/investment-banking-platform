# Quick Start Guide - Local Development

## Prerequisites
- Docker Desktop installed and running
- Git installed

## Running Locally with Docker Compose

### 1. Clone the repository (if not already done)
```bash
git clone <your-repo-url>
cd upgradefinalinterviewproject
```

### 2. Build and run all services
```bash
docker-compose up --build
```

This command will:
- Build the backend Spring Boot application
- Build the frontend React application
- Start Kafka and Zookeeper for event processing
- Start both services with proper networking
- Backend will be available on port 9090
- Frontend will be available on port 80
- Kafka will be available on port 9092

### 3. Access the application
- **Frontend**: http://localhost:90 (requests to /api are proxied to backend)
- **Backend API**: http://localhost:9090 (direct access)
- **Kafka**: localhost:9092 (for internal use)

### 4. Stop the services
```bash
# Press Ctrl+C to stop, then remove containers
docker-compose down

# To remove volumes as well
docker-compose down -v
```

## Individual Service Commands

### Backend only
```bash
cd backend
docker build -t investment-banking-backend .
docker run -p 9090:9090 investment-banking-backend
```

### Frontend only
```bash
cd frontend/investmentbankfrontend
docker build -t investment-banking-frontend .
docker run -p 80:80 investment-banking-frontend
```

## Development Mode (without Docker)

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend/investmentbankfrontend
npm install
npm run dev
```

## Troubleshooting

### Port 80 already in use
If you get a port conflict error, you can change the port mapping in `docker-compose.yml`:
```yaml
frontend:
  ports:
    - "8080:80"  # Change 80 to any available port
```

### Backend can't connect to MongoDB
Verify your MongoDB Atlas connection string in:
- `backend/src/main/resources/application.properties`
- `docker-compose.yml` environment variables

### Docker build fails
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

## Environment Variables

The following environment variables are used:

### Backend
- `SPRING_DATA_MONGODB_URI`: MongoDB connection string
- `SPRING_DATA_MONGODB_DATABASE`: Database name
- `APP_SECURITY_JWT_SECRET`: JWT secret key
- `APP_SECURITY_JWT_EXPIRATION_MS`: JWT expiration time

These are configured in `docker-compose.yml` and can be overridden by creating a `.env` file.
