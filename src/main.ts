import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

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

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port', 3000);
  await app.listen(port);
  const logger = new Logger('bootstrap');
  logger.log(`Listening on ${await app.getUrl()}`);
}
bootstrap().catch((e) => console.log(`Error al iniciar la aplicacion: ${e}`));
