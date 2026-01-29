# LKMX - Frontend Developer Test (Next.js + TypeScript + Postgres + Docker)

Proyecto con:
- **Next.js (App Router) + TypeScript**
- **PostgreSQL**
- **Docker + docker-compose**
- **CRUD de usuarios** (API REST)
- **UI**: listar, crear, editar y eliminar (modal de confirmación)
- **Unit tests (Jest)**: lógica de negocio + handlers API (sin BD real)

---

## ✅ Checklist de requisitos (del reto)
- [x] Next.js + TypeScript
- [x] Dockerfile + docker-compose (app + Postgres)
- [x] Endpoints:
  - [x] `GET /api/health`
  - [x] `GET /api/users`
  - [x] `POST /api/users`
  - [x] `PUT /api/users/:id`
  - [x] `DELETE /api/users/:id`
  - [x] `GET /api/analytics` (lógica de negocio/estadísticas)
- [x] UI (1 página) lista usuarios y permite CRUD
- [x] README con pasos de ejecución
- [x] Unit tests (Jest)

---

## Quickstart (pasos para ejecutar)

### Local (recomendado para trabajar UI con hot reload)

1) Instalar dependencias:
```bash
npm i
```

2) Levantar solo Postgres:
```bash
docker compose up -d db
```

3) Crear `.env.local`:
```bash
cp .env.example .env.local
```

4) Edita `.env.local` para usar `localhost`:
```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db
```

5) Corre Next en modo dev:
```bash
npm run dev
```

6) Abre:
- http://localhost:3000

---

### Opción B — Docker (app + db juntos)
1) Build + run:
```bash
docker compose up --build
```

2) Abre:
- http://localhost:3000

3) Ver estado:
```bash
docker compose ps
```

> Nota: en este modo los cambios en código **no** se reflejan sin rebuild.

---

## Tests (Jest)
Los tests viven en `__tests__`.

Ejecutar:
```bash
npm test
```

---

## Variables de entorno
`.env.example` de momento subo el example y local, para que sea más sencilla toda la ejecución.

### Local
```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db
```

### Docker compose
```bash
DATABASE_URL=postgresql://postgres:postgres@db:5432/app_db
```

---

## Endpoints

### Health
- `GET /api/health`
  - Respuesta: `{ "ok": true }`

### Users (CRUD)
- `GET /api/users`
  - Respuesta: `{ users: [...] }`

- `POST /api/users`
  - Body:
    ```json
    { "name": "Juan Pérez", "email": "juan@correo.com" }
    ```
  - Respuesta (201): `{ user: {...} }`
  - Errores:
    - 400 si faltan campos
    - 409 si email duplicado

- `PUT /api/users/:id`
  - Body:
    ```json
    { "name": "Juan Actualizado", "email": "juan@correo.com" }
    ```
  - Respuesta: `{ user: {...} }`
  - Errores:
    - 400 id inválido o faltan campos
    - 404 no existe
    - 409 email duplicado

- `DELETE /api/users/:id`
  - Respuesta: `{ "ok": true }`
  - Errores:
    - 400 id inválido
    - 404 no existe

### Analytics (lógica de negocio)
- `GET /api/analytics`
  - Calcula:
    - total usuarios
    - dominio más común
    - conteo por dominio
  - Respuesta: `{ analytics: {...} }`

---

## Probar con curl
```bash
curl -s http://localhost:3000/api/health
curl -s http://localhost:3000/api/users

curl -s -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"María Fernanda López","email":"mfernanda@upiem.mx"}'

curl -s -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Luis Alberto García","email":"luis.alberto@upiem.mx"}'

curl -s -X DELETE http://localhost:3000/api/users/1

curl -s http://localhost:3000/api/analytics
```

---

## UI
En `http://localhost:3000`:
- Tabla de usuarios
- Formulario para crear
- Editar en línea (inline)
- Eliminar con **modal de confirmación** (Tailwind)
