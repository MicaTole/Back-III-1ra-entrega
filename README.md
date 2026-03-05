# Mocking App

API de ejemplo para manejo de usuarios, mascotas y adopciones con endpoints de mocks.

## Endpoints
Consulta la documentación generada con Swagger en `/api/docs` una vez que el servidor esté corriendo.

## Docker

1. **Build**
   ```bash
   docker build -t <tu-usuario>/mocking-app:latest .
   ```
2. **Push a Docker Hub**
   ```bash
   docker login
   docker push <tu-usuario>/mocking-app:latest
   ```

   > Reemplaza `<tu-usuario>` por tu nombre de usuario en Docker Hub.

3. **Usar la imagen publicada**
   ```bash
   docker pull <tu-usuario>/mocking-app:latest
   docker run -p 8080:8080 <tu-usuario>/mocking-app:latest
   ```

### Link de la imagen
La imagen está disponible en Docker Hub en:

```
https://hub.docker.com/r/<tu-usuario>/mocking-app
```

(Actualiza la URL una vez que subas la imagen para que apunte a tu repositorio real.)

## Pruebas funcionales
El archivo `test.js` contiene una batería de tests que ejercitan todos los endpoints
incluyendo adopciones. Se ejecuta con:

```bash
npm run test
```

## Dependencias adicionales
Se agregaron las siguientes librerías para la documentación y pruebas:

- `axios` (para los tests funcionales)
- `swagger-ui-express` (para servir la documentación Swagger)

Instálalas con `npm install` antes de iniciar la aplicación.
