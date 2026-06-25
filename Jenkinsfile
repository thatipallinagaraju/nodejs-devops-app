pipeline {

agent any

environment {

AWS_REGION='us-east-1'

ACCOUNT_ID='123456789012'

IMAGE_NAME='devops-app'

ECR_REPO="${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${IMAGE_NAME}"

}

stages {

stage('Clone') {

steps {
git 'https://github.com/username/nodejs-devops-app.git'
}
}

stage('Build Image') {

steps {
sh 'docker build -t devops-app .'
}
}

stage('Login ECR') {

steps {

sh '''
aws ecr get-login-password \
--region $AWS_REGION | docker login \
--username AWS \
--password-stdin \
$ECR_REPO
'''
}
}

stage('Push Image') {

steps {

sh '''
docker tag devops-app:latest $ECR_REPO:latest

docker push $ECR_REPO:latest
'''
}
}

stage('Deploy ECS') {

steps {

sh '''
aws ecs update-service \
--cluster devops-cluster \
--service devops-service \
--force-new-deployment
'''
}
}

}

}
