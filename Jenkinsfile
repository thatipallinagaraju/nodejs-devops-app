pipeline {
    agent any

    environment {
        AWS_REGION = 'us-east-1'
        ECR_REPO = 'devops-app'
    }

    stages {

        stage('Build Image') {
            steps {
                sh 'docker build -t devops-app .'
            }
        }

        stage('Login ECR') {
            steps {
                sh '''
                aws ecr get-login-password --region us-east-1 | \
                docker login \
                --username AWS \
                --password-stdin \
                <448049807280>.dkr.ecr.us-east-1.amazonaws.com
                '''
            }
        }

        stage('Push Image') {
            steps {
                sh '''
                docker tag devops-app:latest <448049807280>.dkr.ecr.us-east-1.amazonaws.com/devops-app:latest

                docker push <448049807280>.dkr.ecr.us-east-1.amazonaws.com/devops-app:latest
                '''
            }
        }
    }
}
