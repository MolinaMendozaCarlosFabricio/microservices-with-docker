# Despliegue de Microservicios con Docker

Este proyecto levanta una arquitectura de tres microservicios (Frontend, Backend API y Base de Datos MySQL) utilizando Docker Compose para garantizar un entorno de ejecución consistente.

## Estructura del Proyecto

El proyecto está compuesto por tres servicios principales y se comunican a través de una red interna:

| Servicio | Descripción | Puerto Interno | Comunicación |
| :--- | :--- | :--- | :--- |
| **db** | Base de datos MySQL 8.0. Almacena los registros de acciones. | 3306 | Solo accesible por la API. |
| **api** | Backend (API REST) desarrollado en Node.js. | 5000 | Conecta a `db` por su nombre de servicio. |
| **web** | Frontend (JavaScript Vanilla) servido por `http-server`. | 80 | Llama a la API a través del puerto 8000 del host. |

### Diagrama de Arquitectura

![Esquema de arquitectura de microservicios](./arquitectura.png)

##  Instrucciones de Arranque

Sigue estos pasos para levantar el entorno completo.

### 1\. Requisitos Previos

Asegúrate de tener instalado:

  * **Docker Desktop** (para Windows/macOS).
  * **docker.io y docker-compose** (en Linux: `sudo apt-get install docker.io docker-compose -y`).

### 2\. Configuración de Variables de Entorno

Accede a la raíz del repositorio y crea un archivo llamado **`.env`** con los siguientes campos y asigna los valores correspondientes:

```bash
DB_ROOT_PASSWORD=
DB_NAME=
DB_USER=
DB_PASSWORD=
API_PORT=
```

### 3\. Ajuste del Frontend (Conectividad)

En el archivo **`frontend/app.js`**, debes modificar la variable `API_BASE_URL` para que apunte a la **IP de tu máquina host** (o la IP pública de la instancia EC2) donde se ejecuta la aplicación, asegurando que el navegador del cliente pueda acceder a la API:

```javascript
// Ejemplo para una IP pública:
const API_BASE_URL = `http://<TU_IP_PÚBLICA>:8000/`; 
```

### 4\. Levantar los Servicios

Ejecuta el comando correspondiente desde el directorio raíz del proyecto:

| Sistema Operativo | Comando de Despliegue |
| :--- | :--- |
| **Windows/macOS** | `docker compose up -d` |
| **Linux (EC2)** | `sudo docker-compose up --build -d` |

### 5\. Acceso a la Aplicación

Una vez que los contenedores estén levantados y saludables, accede a la aplicación a través de la IP o `localhost`:

$$\text{http://<IP\_DE\_TU\_MÁQUINA>}$$

-----

## Flujo de Datos

La arquitectura de la aplicación es la siguiente:

1.  **Persistencia:** El **Servicio de base de datos** (`db`) almacena la información de registros en un volumen persistente.
2.  **Intermediación:** El **Servicio de backend** (`api`) expone una API REST que intercede entre la DB y el Frontend.
3.  **Presentación:** El **Servicio de frontend** (`web`) consume los datos de la API y los muestra en una interfaz gráfica.