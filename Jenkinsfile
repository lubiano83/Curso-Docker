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
        stage("CI - Ejecución de lint") {
            steps {
                sh 'pnpm lint'
            }
        }
        stage("CI - Ejecución de test") {
            steps {
                sh 'pnpm test'
            }
        }
        stage("CI - Construcción de aplicacion") {
            steps {
                sh 'pnpm build'
            }
        }
        stage("CD - Construcción de imagen y delivery") {
            steps {
                container("buildkit") {
                    sh 'buildctl-daemonless.sh -v'
                    sh '''
                    buildctl-daemonless.sh build \
                    --frontend dockerfile.v0 \
                    --local context=. \
                    --local dockerfile=. \
                    --output type=image, "name=lubiano83/curso-contenedores:latest"
                    '''
                }
            }
        }
    }

}