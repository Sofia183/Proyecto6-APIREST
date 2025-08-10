# PROJECT6_APIREST – Games & Users API

API REST hecha con **Express + Mongoose** conectada a **MongoDB Atlas**.  
Incluye 2 modelos (`Game` y `User`), relación (favoritos), **seed** de datos y **CRUD** completo.

---

## Requisitos
- Node.js 18+
- Cuenta y cluster en MongoDB Atlas
- Archivo `.env` con:
```
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<dbName>?retryWrites=true&w=majority
PORT=3000
```
## Instalar & Correr
```
npm install
npm run dev        # Desarrollo (nodemon)
# o:
npm start          # Producción
```
## Seed (cargar datos de ejemplo)
```
npm run seed
```
Esto crea 3 juegos y 1 usuario (Sofía) con favoritos.

## Modelos
Game
```
{
  "_id": "ObjectId",
  "title": "String",
  "genre": "String",
  "difficulty": "String",
  "createdAt": "...",
  "updatedAt": "..."
}
```
User
```
{
  "_id": "ObjectId",
  "name": "String",
  "email": "String (único)",
  "favorites": ["ObjectId de Game"],
  "createdAt": "...",
  "updatedAt": "..."
}
```
## Endpoints
Base URL (local): http://localhost:3000

## Juegos
GET /api/games → lista todos
POST /api/games
```
{ "title": "Nuevo", "genre": "Arcade", "difficulty": "medio" }
```
GET /api/games/:id → detalle
PUT /api/games/:id
```
{ "title": "Editado" }
```
DELETE /api/games/:id

## Usuarios
GET /api/users → lista (con favorites populado)
POST /api/users
```
{ "name": "Sofía", "email": "sofia@example.com" }
```
GET /api/users/:id → detalle (con favorites)
PUT /api/users/:id → NO pisa favorites
```
{ "name": "Nuevo Nombre" }
```
DELETE /api/users/:id

## Relación favoritos
POST /api/users/:id/favorites/:gameId → añade (sin duplicados)
DELETE /api/users/:id/favorites/:gameId → quita

## Notas
email es único en User.
Si creaste usuarios antes de definir unique: true, crea el índice en Atlas: colección users → Indexes → email_1 como unique.
Las respuestas de error usan:
```
{ "error": "mensaje" }
```