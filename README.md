# Investment Banking Deal Portal

A full-stack web application for managing investment banking deals, built with React (frontend) and Spring Boot (backend).

## 🚀 Features

- User authentication and authorization with JWT
- Deal management and tracking
- Real-time deal pipeline visualization
- Role-based access control (Admin/User)
- RESTful API architecture
- MongoDB database integration
- **Event-driven architecture with Apache Kafka**
- **Asynchronous deal event processing**
- **Real-time notifications via Kafka**

## 🏗️ Architecture

### Frontend
- **Framework**: React 19 with TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **Build Tool**: Vite

### Backend
- **Framework**: Spring Boot 3.5.9
- **Language**: Java 21
- **Database**: MongoDB Atlas
- **Security**: Spring Security with JWT
- **Messaging**: Apache Kafka for event-driven architecture
- **Build Tool**: Maven

## 📋 Prerequisites

- **Docker Desktop** (recommended for easiest setup)
- **Node.js 20+** (for local development)
- **Java 21** (for local development)
- **Maven 3.9+** (for local development)
- **Git**

## 🐳 Quick Start with Docker

The easiest way to run the application is using Docker Compose:

```bash
# Clone the repository
git clone <your-repo-url>
cd upgradefinalinterviewproject

# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:90
# Backend: http://localhost:9090
```

For more details, see [QUICK_START.md](QUICK_START.md)

## 🛠️ Local Development Setup

### Backend Setup

```bash
cd backend

# Run with Maven
./mvnw spring-boot:run

# Or build and run
./mvnw clean package
java -jar target/*.jar
```

The backend will start on `http://localhost:9090`

### Frontend Setup

```bash
cd frontend/investmentbankfrontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:5173` (Vite default)

## 🧪 Testing

### Backend Tests
```bash
cd backend
./mvnw test

# With coverage report
./mvnw clean test jacoco:report
```

### Frontend Tests
```bash
cd frontend/investmentbankfrontend
npm test

# With UI
npm run test:ui

# Run once
npm run test:run
```

## 📦 Project Structure

```
upgradefinalinterviewproject/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   └── investmentbankfrontend/
│       ├── src/
│       ├── public/
│       ├── Dockerfile
│       └── package.json
├── docker-compose.yml
├── AWS_DEPLOYMENT_GUIDE.md
├── QUICK_START.md
└── README.md
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Deals
- `GET /api/deals` - Get all deals
- `GET /api/deals/{id}` - Get deal by ID
- `POST /api/deals` - Create new deal
- `PUT /api/deals/{id}` - Update deal
- `DELETE /api/deals/{id}` - Delete deal

### Users (Admin only)
- `GET /api/users` - Get all users
- `PUT /api/users/{id}/role` - Update user role

## 🔐 Environment Variables

### Backend
Create `backend/src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=<your-mongodb-uri>
spring.data.mongodb.database=dealportals_test
app.security.jwt.secret=<your-jwt-secret>
app.security.jwt.expiration-ms=3600000
```

### Frontend
The frontend connects to the backend API. Update the API base URL if needed in your axios configuration.

## 🚀 Deployment

### Local Docker Deployment

```bash
# Build images
docker-compose build

# Run in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### EC2 + Jenkins CI/CD Deployment (Recommended)

**Cost-effective deployment using Docker containers on a single EC2 instance with Jenkins for CI/CD automation.**

For detailed step-by-step instructions, see [EC2_JENKINS_DEPLOYMENT.md](EC2_JENKINS_DEPLOYMENT.md)

The guide covers:
- EC2 instance setup and configuration
- Jenkins installation and configuration
- Docker and Docker Compose setup
- GitHub integration with webhooks
- Automated CI/CD pipeline
- Kafka integration on EC2
- Monitoring and troubleshooting

**Why this approach?**
- Simple and cost-effective (single EC2 instance ~ $30/month)
- Full control over deployment
- Easy to demonstrate CI/CD concepts
- Perfect for interview demonstrations
- Scalable when needed

### Alternative: AWS ECS Deployment

For enterprise-grade deployment with AWS ECS, see [AWS_DEPLOYMENT_GUIDE.md](AWS_DEPLOYMENT_GUIDE.md)

## 🔧 Configuration

### Port Configuration

- **Frontend**: Port 80 (configurable in `docker-compose.yml`)
- **Backend**: Port 9090 (configurable in `application.properties`)
- **Kafka**: Port 9092
- **Zookeeper**: Port 2181

To change the frontend port, edit `docker-compose.yml`:

```yaml
frontend:
  ports:
    - "YOUR_PORT:80"
```

## 📊 Monitoring and Logging

### Docker Logs
```bash
# View all logs
docker-compose logs

# Follow logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

### Application Logs
- Backend logs are available in the console output
- Frontend logs are available in the browser console

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is created for interview demonstration purposes.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- React team for the amazing frontend library
- MongoDB for the flexible database solution

## 📞 Support

For questions or issues:
1. Check the [QUICK_START.md](QUICK_START.md) guide
2. Review the [AWS_DEPLOYMENT_GUIDE.md](AWS_DEPLOYMENT_GUIDE.md) for deployment issues
3. Check application logs
4. Open an issue in the repository

## 🗺️ Roadmap

- [ ] Add comprehensive API documentation with Swagger
- [ ] Implement real-time notifications
- [ ] Add email notifications for deal updates
- [ ] Implement advanced search and filtering
- [ ] Add data export functionality
- [ ] Implement audit logging
- [ ] Add performance monitoring
- [ ] Create mobile-responsive design improvements

## 📸 Screenshots

_Add screenshots of your application here_

## 🎯 Interview Demonstration Notes

This project demonstrates:
- Full-stack development skills (React + Spring Boot)
- Containerization with Docker
- **CI/CD pipeline with Jenkins**
- **Cost-effective cloud deployment (EC2)**
- Security best practices (JWT, Spring Security)
- Modern frontend development (React 19, TypeScript, Redux)
- RESTful API design
- Database integration (MongoDB)
- **Event-driven architecture with Apache Kafka**
- **Asynchronous message processing**
- Testing strategies (Unit tests, Integration tests)
- DevOps practices

### Key Talking Points for Interview:
1. **Architecture Decision**: Chose EC2 + Jenkins over ECS for cost-effectiveness and simplicity
2. **Kafka Integration**: Implemented event-driven architecture for deal lifecycle events
3. **CI/CD**: Automated deployment pipeline triggered by GitHub commits
4. **Scalability**: Current setup can be scaled horizontally by adding more EC2 instances
5. **Monitoring**: Kafka events provide audit trail and enable real-time notifications

