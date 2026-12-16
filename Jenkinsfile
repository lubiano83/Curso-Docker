pipeline {
    
    agent {
        kubernetes {
            defaultContainer 'node-tool'
            yamlFile 'agent-node.yaml'
        }
    }

    stages {
        stage("Activación de pnpm") {
            steps {
                sh 'npm install -g pnpm@latest'
                sh 'pnpm --version'
                sh 'node --version'
            }
        }
        stage("segundo paso") {
            steps {
                sh 'echo "saludos desde el terminal en mi segundo stage de jenkins"'
                sh 'echo "saludos otra vez desde el terminal en mi segundo stage de jenkins"'
            }
        }
         stage("tercer paso") {
            steps {
                container("node-tool") {
                    sh "node -v"
                }
            }
        }
    }

}