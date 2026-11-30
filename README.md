# 🏮 Tienda Anime

Sistema web de gestión y comercialización de productos coleccionables de anime, desarrollado con Spring Boot, PostgreSQL, HTML, CSS y JavaScript.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.1.2-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-F7DF1E)
![JWT](https://img.shields.io/badge/JWT-Authentication-purple)

## 👨‍💻 Participantes

- **Brayan Steven Riaño Fuentes**
- **Juan David Perez Anaya**

---

## 📖 Descripción

Tienda Anime es una aplicación web que permite gestionar productos, categorías, usuarios y pedidos de una tienda de coleccionables de anime.

El sistema incorpora una API REST con arquitectura por capas, autenticación mediante JWT, autorización basada en roles, control de inventario y cálculo automático de descuentos.

Cuenta con una interfaz web que permite a los usuarios interactuar con las funcionalidades del backend.

## ✨ Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Gestión y consulta de productos y categorías.
- Búsqueda y filtrado de productos.
- Carrito de compras.
- Registro y consulta de pedidos.
- Actualización de existencias al realizar pedidos.
- Cálculo automático de descuentos y totales.
- Control de acceso mediante roles.
- Documentación interactiva de la API con Swagger.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Java 21 | Lenguaje del backend |
| Spring Boot 4.1.2 | Framework principal |
| Spring Data JPA | Persistencia de datos |
| Spring Security | Autenticación y autorización |
| Hibernate | Mapeo objeto-relacional |
| PostgreSQL | Base de datos |
| Gradle 9.9.1 | Gestión de dependencias |
| Lombok | Reducción de código repetitivo |
| Jakarta Validation | Validación de datos |
| Swagger / OpenAPI | Documentación de la API |
| JWT | Autenticación mediante tokens |
| HTML, CSS y JavaScript | Desarrollo del frontend |
| Git y GitHub | Control de versiones |

## 🏗️ Arquitectura

El proyecto utiliza una arquitectura por capas para separar las responsabilidades y facilitar el mantenimiento del código.

```mermaid
flowchart TD
    A[Frontend] --> B[Spring Security]
    B --> C[Controller]
    C --> D[Service]
    D --> E[Repository]
    E --> F[(PostgreSQL)]
```

| Capa | Responsabilidad |
|---|---|
| Controller | Gestión de solicitudes HTTP |
| Service | Lógica de negocio |
| Repository | Acceso a la base de datos |
| Entity | Representación de entidades |
| DTO | Transferencia y validación de datos |
| Config | Configuración de la aplicación |
| Exceptions | Manejo de excepciones |

## 📁 Estructura del proyecto

```text
Tienda_Anime/
├── frontend/
│   ├── css/
│   ├── img/
│   ├── js/
│   ├── index.html
│   └── store.html
├── src/
│   ├── main/
│   │   ├── java/tc/tiendaColeccionable/tiendaanime/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── dto/
│   │   │   ├── entity/
│   │   │   ├── exceptions/
│   │   │   ├── repository/
│   │   │   └── service/
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── gradle/
├── .env.example
├── .gitignore
├── build.gradle
└── README.md
```

## 🗄️ Modelo de datos

```mermaid
erDiagram
    CATEGORIAS ||--o{ PRODUCTOS : clasifica
    USUARIOS ||--o{ PEDIDOS : realiza
    PEDIDOS ||--|{ DETALLE_PEDIDO : contiene
    PRODUCTOS ||--o{ DETALLE_PEDIDO : pertenece
```

## 🔐 Roles y permisos

| Funcionalidad | Cliente | Administrador |
|---|:---:|:---:|
| Consultar productos | ✅ | ✅ |
| Consultar categorías | ✅ | ✅ |
| Crear productos | ❌ | ✅ |
| Crear categorías | ❌ | ✅ |
| Realizar pedidos | ✅ | ✅ |
| Consultar pedidos propios | ✅ | ✅ |
| Consultar todos los pedidos | ❌ | ✅ |

## 💰 Sistema de descuentos

Los descuentos se aplican automáticamente según el subtotal del pedido.

| Subtotal (COP) | Descuento |
|---|---:|
| Menor a $100.000 | 0 % |
| Desde $100.000 hasta menos de $300.000 | 10 % |
| Desde $300.000 | 25 % |

El backend obtiene los precios del catálogo, calcula los totales y actualiza las existencias de los productos al registrar un pedido.

## 🌐 Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/auth/registrarse` | Registrar usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/categorias` | Listar categorías |
| POST | `/api/categorias` | Crear categoría |
| GET | `/api/categorias/{id}` | Consultar categoría |
| GET | `/api/productos` | Listar productos |
| POST | `/api/productos` | Crear producto |
| GET | `/api/productos/{id}` | Consultar producto |
| GET | `/api/productos/categoria/{categoriaid}` | Buscar por categoría |
| GET | `/api/productos/nombre/{nombreProducto}` | Buscar por nombre |
| POST | `/api/pedidos` | Crear pedido |
| GET | `/api/pedidos` | Listar todos los pedidos |
| GET | `/api/pedidos/{id}` | Consultar pedido |
| GET | `/api/pedidos/misPedidos` | Consultar pedidos propios |

## 🚀 Instalación y ejecución

### Requisitos

- Java JDK 21.
- PostgreSQL.
- Git.
- Navegador web.

### 1. Clonar el repositorio

```bash
git clone https://github.com/juandavidperezA/Tienda_Anime.git
cd Tienda_Anime
git checkout develop
```

### 2. Configurar las variables de entorno

Crear una base de datos en PostgreSQL y un archivo `.env` tomando como referencia `.env.example`.

Ejemplo de configuración:

```properties
DB_URL=jdbc:postgresql://localhost:5432/tienda_anime
DB_USER=tu_usuario
DB_PASSWORD=tu_contrasena
JWT_SECRET_BASE64=TU_CLAVE_GENERADA
TIME_EXPIRATION=3600
CORS_ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

Generar una clave JWT mediante:

```bash
openssl rand -base64 32
```

No compartir ni publicar el archivo `.env`.

### 3. Ejecutar el backend

**Linux:**

```bash
./gradlew bootRun
```

**Windows:**

```powershell
.\gradlew.bat bootRun
```

El backend utiliza el puerto `8080` de manera predeterminada.

### 4. Ejecutar el frontend

Abrir la carpeta `frontend` utilizando Live Server o ejecutar, si se dispone de Python 3:

```bash
cd frontend
python3 -m http.server 5500
```

Acceder desde el navegador a:

```text
http://localhost:5500
```

## 📚 Documentación de la API

La documentación interactiva está disponible mediante Swagger UI una vez iniciado el backend.

```text
http://localhost:8080/swagger-ui/index.html
```

## 🧪 Pruebas

Para ejecutar las pruebas disponibles en el proyecto:

```bash
./gradlew test
```

## 📌 Estado del proyecto

Proyecto en desarrollo que integra un backend con Spring Boot, una base de datos PostgreSQL y una interfaz web conectada mediante una API REST.

La documentación corresponde al código fuente de la rama `develop`. La comprobación integral de las funcionalidades requiere ejecutar el proyecto en un entorno correctamente configurado.

---

<div align="center">

### 🏮 TIENDA ANIME

**Tu pasión, sin límites.**

Desarrollado por Brayan Steven Riaño Fuentes y Juan David Perez Anaya.

</div>