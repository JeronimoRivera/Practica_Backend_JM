# Sistema de Gestión de Propiedades

## Descripción

API REST para gestionar propiedades inmobiliarias con autenticación JWT.

## Requisitos previos

- Node.js versión 16 o superior
- PostgreSQL versión 12 o superior

## Instalación

1. Clona el repositorio: `git clone <url>`
2. Instala las dependencias: `npm install`

## Configuración de Entorno

Crea un archivo `.env` en la raíz del proyecto con la siguiente estructura:

```
DATABASE_URL=postgresql://usuario:password@localhost:5432/nombre_db?schema=public
JWT_SECRET=tu_secreto_jwt_aqui
PORT=3000
```

## Base de Datos

1. Genera el cliente de Prisma: `npx prisma generate`
2. Sincroniza el esquema con la base de datos: `npx prisma db push`

## Ejecución

Inicia el servidor en modo desarrollo: `npm run dev`

## Endpoints

| Método | Ruta | Autenticación |
|--------|------|---------------|
| POST | /api/v1/auth/register | No |
| POST | /api/v1/auth/login | No |
| GET | /api/v1/properties | No |
| GET | /api/v1/properties/:id | No |
| POST | /api/v1/properties | Sí (JWT) |
| PUT | /api/v1/properties/:id | Sí (JWT) |
| DELETE | /api/v1/properties/:id | Sí (JWT) |

## Autores

Samuel Meneses y Jeronimo Rivera