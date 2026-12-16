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
        stage("CI - Instalación de dependencias") {
            steps {
                sh 'pnpm, install --frozen-lockfile'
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