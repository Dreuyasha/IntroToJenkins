pipeline {
    agent any

    stages {

        stage('Clone Repository') {
            steps {
                git 'https://github.com/Dreuyasha/IntroToJenkins.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t cicd--demo .'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker stop cicd-container || true'
                sh 'docker rm cicd-container || true'
                sh 'docker run -d -p 3000:3000 --name cicd-container cicd-demo'
            }
        }
    }
}