pipeline {
    
    agent {
        kubernetes {
            defaultContainer 'node-tool'
            yamlFile 'agent-node.yaml'
        }
    }

    environment {
        DH_REPO = 'lubiano83/curso-contenedores'
        K8S_NAMESPACE = 'curso-contenedores'
    }

    stages {
        stage("Activación de pnpm") {
            steps {
                sh 'corepack enable'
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
                    IMAGE_TAG="${GIT_COMMIT:0:7}"
                    export DOCKER_CONFIG=/docker-config/dockerhub
                    buildctl-daemonless.sh build \
                    --frontend dockerfile.v0 \
                    --local context=. \
                    --local dockerfile=. \
                    --output type=image,"name=${DH_REPO}:${IMAGE_TAG}",push=true
                    '''
                }
            }
        }
       stage("CD - Despliegue continuo") {
            steps {
                container('kubectl-tool') {
                    withKubeConfig([
                        credentialsId: 'kubernetes-config',
                        serverUrl: 'https://kubernetes.default.svc:443',
                        namespace: "${K8S_NAMESPACE}"
                    ]) {
                        sh '''
                            IMAGE_TAG="${GIT_COMMIT:0:7}"

                            kubectl get deployments

                            kubectl set image deployment/curso-contenedores \
                            bootcamp-react=${DH_REPO}:${IMAGE_TAG}

                            kubectl rollout status deployment/curso-contenedores
                        '''
                    }
                }
            }
        }
    }

}