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