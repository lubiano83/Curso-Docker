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
                sh 'pnpm install --frozen-lockfile'
            }
        }
         stage("CI - Construcción de aplicacion") {
            steps {
                sh ' pnpm build'
            }
        }
    }

}