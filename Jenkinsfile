pipeline {
    agent any

    environment {
        DOCKERHUB_USER = "umesh802"

        BACKEND_IMAGE  = "umesh802/investment-banking-backend"
        FRONTEND_IMAGE = "umesh802/investment-banking-frontend"

        BUILD_TAG = "${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo "📥 Checking out source code from GitHub..."
                checkout scm
            }
        }

        stage('Build Docker Images') {
            steps {
                echo "🐳 Building Docker images..."
                sh '''
                    docker build -t $BACKEND_IMAGE:$BUILD_TAG backend
                    docker build -t $BACKEND_IMAGE:latest backend

                    docker build -t $FRONTEND_IMAGE:$BUILD_TAG frontend/investmentbankfrontend
                    docker build -t $FRONTEND_IMAGE:latest frontend/investmentbankfrontend
                '''
            }
        }

        stage('Login to Docker Hub') {
            steps {
                echo "🔐 Logging into Docker Hub..."
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin
                    '''
                }
            }
        }

        stage('Push Images to Docker Hub') {
            steps {
                echo "📤 Pushing images to Docker Hub..."
                sh '''
                    docker push $BACKEND_IMAGE:$BUILD_TAG
                    docker push $BACKEND_IMAGE:latest

                    docker push $FRONTEND_IMAGE:$BUILD_TAG
                    docker push $FRONTEND_IMAGE:latest
                '''
            }
        }

        stage('Deploy Application') {
            steps {
                echo "🚀 Deploying application using Docker Compose..."
                sh '''
                    docker-compose down || true
                    docker-compose pull
                    docker-compose up -d
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                echo "✅ Verifying running containers..."
                sh '''
                    sleep 30
                    docker-compose ps
                '''
            }
        }
    }

    post {
        success {
            echo "🎉 Deployment successful!"
            sh 'docker ps'
        }

        failure {
            echo "❌ Deployment failed!"
            sh 'docker-compose logs'
        }

        always {
            echo "🧹 Cleaning Jenkins workspace..."
            cleanWs()
        }
    }
}
