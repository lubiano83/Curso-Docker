import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// SISTEMA OPERATIVO:
// uname -a => Muestra información del kernel y la arquitectura del sistema.
// uname -r => Muestra la versión del kernel.
// uname -m => Muestra la arquitectura del sistema.
// hostname => Muestra el nombre del equipo.
// whoami => Muestra el usuario actual.
// cat /etc/issue => Muestra información de identificación del sistema operativo Linux.
// cat /etc/os-release => Muestra la distribución Linux y su versión.
// free -h => Memoria en formato legible (GB, MB)
// free -m => Memoria en MiB
// free -g => Memoria en GiB
// free -s 2 => Actualiza cada 2 segundos

// LINUX Y REDES
// apt install iproute2 -y => Instala herramientas de administración y diagnóstico de redes en Linux, confirmando automáticamente la instalación.
// ip addr => Muestra las interfaces de red del sistema y sus direcciones IP (IPv4 e IPv6).
// docker network ls => Lista todas las redes Docker existentes en el host.
// docker network create => Crea una nueva red Docker para conectar contenedores y permitir su comunicación.

// ARCHIVOS:
// ls -l => listar archivos y directorios mostrando información detallada.
// echo 'Hola mundo' => Muestra texto en la terminal
// echo 'Hola' > archivo.txt => Crea o sobrescribe un archivo
// echo 'Hola' >> archivo.txt => Agrega texto al archivo
// echo $HOME => Muestra el valor de una variable
// cat archivo.txt => Muestra el contenido de un archivo
// cat archivo1.txt archivo2.txt => Muestra el contenido de varios archivos
// cat -n archivo.txt => Muestra el contenido con números de línea
// cat archivo1.txt > archivo2.txt => Copia el contenido de un archivo a otro
// cat archivo1.txt >> archivo2.txt => Agrega el contenido al final de otro archivo

// IMAGENES:
// docker pull => descarga una imagen pasando el nombre
// docker image ls => nos permite ver todas las imagenes descargadas
// docker image rm => nos permite eliminar una imagen pasando el nombre o el id de la imagen

// CONTENEDORES:
// docker ps => nos permite ver los contenedores corriendo
// docker ps -a => nos permite ver todos los contenedores
// docker stop => nos permite detener un contenedor pasando el nombre o el id
// docker start => Inicia un contenedor existente que se encuentra detenido.
// docker restart => Reinicia un contenedor, deteniéndolo e iniciándolo nuevamente.
// docker container rm => esto nos permite eliminar un contenedor pasando el nombre o el id
// docker run => con esto creamos un contenedor
// docker rename => con esto le podemos cambiar el nombre al servidor pasando primero el nombre antiguo y luego el nombre nuevo
// docker container rm => nos permite eliminar un contenedor cuando ya esta detenido
// docker container inspect => nos sirve para ver toda la informacion del contenedor pasando el nombre
// exit => es para salir del contenedor que esta corriendo
// docker logs => esto nos permite ver los logs del contenedor pasando el nombre o el id
// docker logs -f => nos permite visualizar los logs en tiempo real pasando el nombre o id del contenedor
// docker exec nombre comando => ejecuta un comando dentro de un contenedor activo.
// docker exec -it nombre sh => abre una terminal interactiva dentro del contenedor.
// docker exec -it nombre bash => abre una terminal bash si está instalada.

// PARÁMETROS:
// -ti => es la terminal interactiva
// -p => es para crear un diablo, osea para que opere en segundo plano
// --name => con esto le podemos colocar un nombre al contenedor
// --rm => esto hace que cuando un contenedor se detiene, se elimina automaticamente
// -p => Publica un puerto del contenedor en el equipo anfitrión, permitiendo acceder al servicio desde fuera del contenedor.
// --network => Especifica la red Docker a la que se conectará el contenedor.

// USUARIOS Y PERMISOS
// --user => Define el usuario y grupo con el que se ejecuta el proceso dentro del contenedor (UID:GID).
// id     => Muestra el UID, GID y grupos del usuario actual.
// id -u  => Muestra únicamente el UID del usuario actual.
// id -g  => Muestra únicamente el GID principal del usuario actual.
// whoami => Muestra el nombre del usuario con el que se ejecuta el proceso actual.

// VARIABLES DE ENTORNO:
// env => Muestra todas las variables de entorno.
// env | grep PATH => Filtra las variables de entorno que contienen PATH.
// echo $PATH => Muestra las rutas donde el sistema busca comandos ejecutables.
// echo $HOME => Muestra la ruta del directorio personal del usuario.
// printenv PATH => Muestra el valor de la variable PATH.

// PAQUETES Y PROGRAMAS:
// apt update => Actualiza la lista de paquetes disponibles.
// apt install procps => Instala herramientas para monitorear procesos y recursos.
// apt remove procps => Desinstala el paquete procps.

// PROCESOS Y RECURSOS:
// ps -ef => Muestra todos los procesos en ejecución con información detallada.

// VOLUMENES:
// -v ruta-origen:ruta-destino => Monta una carpeta del servidor (host) dentro del contenedor, permitiendo compartir y conservar archivos fuera del contenedor.
// docker volume ls => Lista todos los volúmenes Docker existentes en el host.

// npm install -g pnpm@latest
// pnpm install
// pnpm start
// pnpm test
// pnpm lint
// pnpm build
// node dist/main.js => con esto ejecutamos la aplicacion manualmente cuando estamos adentro
// docker build -t curso-contenedores . => creamos la imagen
// docker run --rm curso-contenedores . => con esto ejecutamos la imagen
// docker run --rm -p 13001:3000 curso-contenedores . => con esto ejecutamos la imagen en un puerto especifico
// curl localhost:13001/hello => con esto ejecutamos un metodo en esa aplicacion
// docker pull => nos sirve para bajar una imagen
// docker push lubiano83/curso-contenedores:latest => esto es para subir una imagen
// docker login => nos permite ingresar un codigo para el login
// docker logout => nos sirve para cerrar sesion
// docker login -u lubiano83 => nos sirve para logear con un usuario especifico metiendo el token que se genera en docker desktop
// docker tag curso-contenedores:latest lubiano83/curso-contenedores:latest => con esto con solo una imagen creada la podemos encontrar con 2 nombres distintos
// docker login -u lubiano83 ghcr.io => esto es para hacer login en github
// docker tag curso-contenedores:latest ghcr.io/lubiano83/curso-contenedores:latest => para subir a github
// docker stats => Muestra en tiempo real el consumo de recursos de los contenedores en ejecución, incluyendo CPU, memoria RAM, tráfico de red, lectura y escritura en disco y cantidad de procesos.

// kubectl get pod => Lista los pods del namespace actual y muestra su estado
// kubectl get namespaces => Lista todos los namespaces existentes en el clúster de Kubernetes.
// kubectl get pod --namespace kube-system => Lista todos los pods pertenecientes al namespace kube-system.
// kubectl get pod -n kube-system => Versión abreviada del comando anterior.
// kubectl get pods --all-namespaces => Lista los pods de todos los namespaces.
// kubectl get pods -A => Versión abreviada de --all-namespaces.
// kubectl get nodes => Lista todos los nodos del clúster de Kubernetes, mostrando su estado, rol, antigüedad y versión.
// kubectl get nodes -o wide => Lista todos los nodos del clúster de Kubernetes con información adicional, como IP interna, IP externa, sistema operativo, versión del kernel y runtime de contenedores.
// kubectl get nodes -o wide --show-labels => Lista todos los nodos del clúster de Kubernetes con información adicional, como IP interna, IP externa, sistema operativo, versión del kernel y runtime de contenedores, incluyendo todas las etiquetas (labels) asignadas a cada nodo.
// kubectl cluster-info => Muestra información del clúster de Kubernetes, incluyendo la dirección del Control Plane y de los servicios principales, como CoreDNS.
// code .kube/config => Abre en Visual Studio Code el archivo de configuración de Kubernetes, que contiene los clústeres, usuarios, contextos y credenciales de acceso.
// kubectl config set-context --current --namespace kube-system => Establece kube-system como namespace predeterminado del contexto actual de Kubernetes.
// kubectl create namespace curso-contenedores => Crea un nuevo namespace llamado curso-contenedores dentro del clúster de Kubernetes.
// kubectl describe namespace curso-contenedores => Muestra los detalles y las condiciones del namespace para identificar qué puede estar retrasando su eliminación si sigue en Terminating.
// kubectl apply -f kubernetes.yaml => Crea o actualiza los recursos de Kubernetes definidos en el archivo kubernetes.yaml.
// kubectl delete namespace curso-contenedores => Elimina el namespace curso-contenedores y todos los recursos contenidos en él, incluyendo pods, deployments, services y configmaps.
// kubectl run webappp-nginx --image=nginx --port=80 --labels=app=webapps => Crea un Pod llamado webappp-nginx utilizando la imagen de Nginx, declarando el puerto 80 del contenedor y asignándole la etiqueta app=webapps.
// kubectl run webapp-nginx --image=ghcr.io/usuario/nginx --port=80 --labels=app=webapps => Crea un Pod llamado webappp-nginx utilizando una imagen almacenada en GitHub Container Registry (GHCR), declarando el puerto 80 del contenedor y asignándole la etiqueta app=webapps.
// kubectl port-forward pods/webapp-nginx 18080:80 => Redirige el tráfico del puerto 18080 de la máquina local hacia el puerto 80 del Pod webapp-nginx, permitiendo acceder a la aplicación desde fuera del clúster de Kubernetes.
// kubectl create deployment webapps --image=nginx --replicas 3 --port 80 => Crea un Deployment llamado webapps utilizando la imagen de Nginx, estableciendo 3 réplicas de Pods y declarando el puerto 80 de sus contenedores.
// kubectl get deployments.apps => Lista todos los Deployments del namespace actual, mostrando su nombre, cantidad de réplicas listas, réplicas actualizadas, réplicas disponibles y tiempo transcurrido desde su creación.
// kubectl get deployments.apps -o wide => Lista todos los Deployments del namespace actual, mostrando información adicional como la cantidad de réplicas, los contenedores, las imágenes utilizadas y los selectores de etiquetas (labels).
// kubectl describe pod webapps-754c56dcbf-hnsgq => Muestra información detallada del Pod webapps-754c56dcbf-hnsgq, incluyendo su estado, nodo asignado, dirección IP, etiquetas, contenedores, imágenes, puertos, condiciones y eventos asociados.
// kubectl expose deployment webapps --name=nginx-service --port=80 --target-port=80 --type=ClusterIP => Crea un Service de tipo ClusterIP que expone el Deployment webapps mediante una IP interna del clúster, distribuyendo el tráfico entre sus Pods disponibles y redirigiendo las peticiones desde el puerto 80 del Service al puerto 80 de los contenedores.
// kubectl get svc => Lista todos los Services del namespace actual, mostrando su nombre, tipo, IP interna (ClusterIP), IP externa, puertos y tiempo desde su creación. Es la forma abreviada de kubectl get services.
// kubectl describe service nginx-service => Muestra información detallada del Service nginx-service, incluyendo su tipo, IP interna, puertos, selectores, endpoints de los Pods asociados y eventos registrados.
// kubectl scale deployment webapps --replicas=5 => Modifica la cantidad de réplicas del Deployment webapps a 5 Pods, permitiendo escalar horizontalmente la aplicación sin interrumpir el servicio.
// kubectl run curl-pod --rm -ti --image=curlimages/curl -- sh => Crea un pod temporal con curl, abre una terminal interactiva para probar la conectividad desde dentro del clúster y elimina el pod al salir.
// curl nginx-service.curso-contenedores => Envía una petición HTTP al servicio nginx-service del namespace curso-contenedores desde dentro del clúster y muestra el cuerpo de la respuesta.
// kubectl expose deployment webapps --name=webapps-service --type=ClusterIP --port=80 --target-port=3000 -n curso-contenedores => Crea el servicio interno webapps-service en el namespace curso-contenedores y dirige el tráfico del puerto 80 al puerto 3000 de los pods del Deployment webapps.
// kubectl delete pod webapp-nginx => Elimina el pod webapp-nginx del namespace actual.
// kubectl delete svc nginx-service => Elimina el Service nginx-service del namespace actual. Los pods asociados siguen ejecutándose.
// kubectl delete deployment webapps -n default => Elimina el Deployment webapps del namespace default, junto con su ReplicaSet y los pods asociados.
// kubectl exec -ti curso-contenedores-6744c6cb85-5clv4 -- sh => Abre una terminal interactiva dentro del contenedor del pod indicado para ejecutar comandos.
// kubectl create configmap curso-contenedores-config --from-env-file=.env => Crea un ConfigMap llamado curso-contenedores-config con los pares clave=valor del archivo .env.
// kubectl get configmaps => Lista los ConfigMaps del namespace actual.
// kubectl describe configmaps curso-contenedores-config => Muestra los detalles del ConfigMap curso-contenedores-config, incluidos sus pares clave=valor, en el namespace actual.
// kubectl delete configmaps curso-contenedores-config => Elimina el ConfigMap curso-contenedores-config del namespace actual.
// kubectl create configmap curso-contenedores-config --from-literal AMBIENTE=dev => Crea el ConfigMap curso-contenedores-config en el namespace actual con la clave AMBIENTE y el valor dev.
// kubectl rollout restart deployment curso-contenedores => Reemplaza los pods del Deployment curso-contenedores en el namespace actual según su estrategia de actualización, para que los nuevos pods carguen los valores vigentes del ConfigMap si lo usan como variables de entorno.
// kubectl get secret => Lista los Secrets del namespace actual y muestra su nombre, tipo, cantidad de claves y antigüedad.
// kubectl create secret generic curso-contenedores-secret --from-env-file=.env => Crea un Secret llamado curso-contenedores-secret en el namespace actual con los pares clave=valor del archivo .env.
// kubectl describe secret curso-contenedores-secret => Muestra el tipo, los metadatos y las claves del Secret en el namespace actual, con el tamaño en bytes de cada valor sin revelar su contenido.
// kubectl delete secret curso-contenedores-secret => Elimina el Secret curso-contenedores-secret del namespace actual.
// kubectl get ingressclasses => Lista las clases de Ingress del clúster y el controlador asociado a cada una.
// kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.15.1/deploy/static/provider/cloud/deploy.yaml => Crea o actualiza el controlador Ingress NGINX (v1.15.1) en el clúster actual con un Service de tipo LoadBalancer.
// curl -k https://localhost:443 => Envía una solicitud HTTPS a localhost por el puerto 443 sin verificar el certificado TLS del servidor.
// curl -H "Host: app.local" localhost => Envía una solicitud HTTP a localhost (puerto 80) con el encabezado Host: app.local para probar la regla del Ingress sin configurar DNS ni editar /etc/hosts.
// kubectl config set-context --current --namespace curso-contenedores => Configura curso-contenedores como el namespace predeterminado del contexto actual, para ejecutar comandos como kubectl get pod sin indicar -n.
// code ~/.kube/config => Abre en Visual Studio Code el archivo de configuración predeterminado de kubectl, donde se guardan los clústeres, usuarios y contextos.
// kubectl config get-contexts => Lista todos los contextos de Kubernetes configurados en el archivo kubeconfig, mostrando el clúster, usuario y namespace asociado a cada uno. El contexto activo se identifica con un asterisco (*).
// sudo vi /etc/hosts => Abre el archivo hosts con permisos de administrador para asociar nombres de dominio a direcciones IP de forma local.
// i => Entrar en modo de edición.
// Shift + a => Entrar en modo de edición.
// Esc => Salir del modo de edición.
// :wq + Enter => Guardar los cambios y salir.
// :q! + Enter => Salir sin guardar los cambios.
// kubectl logs curso-contenedores-6985575999-7p8jv => Muestra los registros (logs) del contenedor del Pod especificado en el namespace actual.
// kubectl get deployments.apps => Lista los Deployments del namespace actual, mostrando las réplicas listas, actualizadas, disponibles y la antigüedad de cada Deployment.
// kubectl get storageclasses => Lista las clases de almacenamiento disponibles en el clúster de Kubernetes, mostrando el proveedor de almacenamiento, la política de recuperación, el modo de vinculación de volúmenes y si permiten ampliar su capacidad.
// kubectl describe pod curso-contenedores-postgres-7778ffd476-xsnvl => Muestra información detallada del pod de PostgreSQL, incluyendo su estado, configuración, contenedores, variables de entorno, recursos, volúmenes, comprobaciones de salud y eventos para diagnosticar posibles errores.
// kubectl top => Muestra el consumo actual de CPU y memoria de los nodos o pods del clúster de Kubernetes. Requiere Metrics Server instalado y funcionando.
// kubectl top nodes => Muestra el consumo de CPU y memoria de cada nodo.
// kubectl top pods => Muestra el consumo de CPU y memoria de cada pod del namespace actual.
// kubectl top pods -A => Muestra el consumo de todos los pods de todos los namespaces.
// kubectl top pods -n curso-k8s => Muestra el consumo de los pods del namespace especificado.
// kubectl top pods --containers => Muestra el consumo individual de cada contenedor dentro de los pods.
// kubectl create secret docker-registry regcred-dh --docker-server=https://index.docker.io/v1/ --docker-username=lubiano83 --docker-email=lubiano83@gmail.com --namespace curso-contenedores --docker-password=token-docker-hub => Crea un Secret llamado regcred-dh en el namespace curso-contenedores que almacena las credenciales de Docker Hub para permitir que Kubernetes descargue imágenes de repositorios privados.
// kubectl set image => Actualiza la imagen de uno o más contenedores de un Deployment existente, iniciando el reemplazo de los pods según la estrategia de despliegue configurada.
// kubectl create sa lubiano83-sa => Crea una cuenta de servicio (ServiceAccount) llamada lubiano83-sa en el namespace actual, que permite a los pods autenticarse ante la API de Kubernetes y acceder a recursos según los permisos asignados mediante RBAC.
// kubectl delete sa lubiano83-sa => Elimina la cuenta de servicio (ServiceAccount) llamada lubiano83-sa del namespace actual de Kubernetes.
// kubectl api-versions => Lista los grupos y versiones de la API disponibles en el clúster de Kubernetes, permitiendo identificar los valores admitidos para apiVersion en los archivos YAML.
// kubectl api-resources => Lista los tipos de recursos disponibles en el clúster de Kubernetes, mostrando su nombre, abreviatura, versión de API, si pertenecen a un namespace y su tipo (Kind).
// kubectl api-resources -o wide => Lista los tipos de recursos disponibles en Kubernetes con información ampliada, incluyendo las operaciones que admite cada recurso (get, list, create, update, patch, delete, watch) y sus categorías.
// kubectl create token lubiano83-sa -n curso-contenedores --duration=8h => Solicita un token de autenticación temporal de 8 horas para la cuenta de servicio lubiano83-sa del namespace curso-contenedores, permitiendo acceder a la API de Kubernetes según los permisos asignados mediante RBAC.
// kubectl describe secrets lubiano83-token => Muestra información detallada del Secret lubiano83-token en el namespace actual, incluyendo su tipo, etiquetas, anotaciones y datos asociados. Si es un token de ServiceAccount, puede mostrar el token de autenticación.

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port', 3000);
  await app.listen(port);
  const logger = new Logger('bootstrap');
  logger.log(`Listening on ${await app.getUrl()}`);
}
bootstrap().catch((e) => console.log(`Error al iniciar la aplicacion: ${e}`));
