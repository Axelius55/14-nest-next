<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Setup de Prisma (Guía rápida y clara)
## Conceptos clave

### Prisma tiene 3 piezas principales:

Schema (schema.prisma) → Defines tu base de datos (modelos)

Migrations → Cambios reales en la base de datos

Client → Código generado para hacer queries (TypeScript)

### ⚙️ Instalación

npm install prisma --save-dev

npm install @prisma/client

En Prisma 7 también necesitas un adapter dependiendo de la DB:

npm install @prisma/adapter-better-sqlite3 better-sqlite3

### 🚀 Comandos principales

1. Inicializar Prisma
npx prisma init

🔹 ¿Qué hace?

Crea carpeta prisma/

Crea schema.prisma

Crea .env

#### Inicializar con SQLite directamente

npx prisma init --datasource-provider sqlite

🔹 ¿Qué hace?

Lo mismo que init

Pero ya configura SQLite automáticamente

2. Definir modelos

Ejemplo en schema.prisma:

```prisma
model Product {
  id          Int     @id @default(autoincrement())
  name        String
  price       Float
}
```

🔹 Aquí SOLO defines estructura (NO toca la DB aún)

3. Crear migración + base de datos

npx prisma migrate dev --name init

🔹 ¿Qué hace?

Crea la base de datos (si no existe)

Genera una migración (prisma/migrations)

Aplica cambios a la DB

Ejecuta automáticamente prisma generate

4. Generar Prisma Client

npx prisma generate

🔹 ¿Qué hace?

Genera código TypeScript basado en tu schema

Crea el cliente (ej: PrismaClient)

#### 📌 Importante:

NO toca la base de datos

SOLO genera código

🔄 ¿Cuándo usar generate?

Cada vez que cambies:

Modelos

Relaciones

Tipos

🧱 Flujo típico de trabajo

## 1. Crear proyecto Prisma

npx prisma init

## 2. Definir modelos (schema.prisma)

## 3. Crear DB + migración

npx prisma migrate dev --name init

## 4. (Opcional) Regenerar cliente manualmente

npx prisma generate

