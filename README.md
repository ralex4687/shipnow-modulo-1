# ShipNow — Pre-entrega Módulo 1

API backend para ShipNow con Node.js, Express y Mongoose sobre MongoDB Atlas, organizada en capas (Router -> Controller -> Service -> Repository -> Model) con validación de variables de entorno y constantes de dominio.

## Por qué separar la lógica entre Service y Repository

- Repository: encapsula el acceso a datos y consultas con Mongoose/MongoDB (filtros y proyecciones), sin lógica de negocio ni acceso directo desde controladores.
- Service: concentra las reglas de negocio y validaciones del dominio antes de devolver o persistir datos.

## Cómo correr el proyecto localmente

1. Instalar dependencias: npm install
2. Copiar .env.example a .env (cp .env.example .env) y completar los valores reales de PORT, MONGODB_URI, JWT_SECRET y NODE_ENV.
3. Iniciar el servidor: node src/app.js

## Endpoints

- GET y POST en /api/products
- GET y POST en /api/users
