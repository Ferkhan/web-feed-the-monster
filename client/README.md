# 🧠 Feed The Monster - v1.0

## 📘 Descripción

Este proyecto es una **API backend en Node.js** para gestionar usuarios, logros y niveles de la aplicación educativa "Feed the Monster". Utiliza **MongoDB Atlas (base de datos en la nube)** y permite:

- Registro y autenticación de usuarios
- Subida de avatares
- Gestión de niveles y logros
- Almacenamiento persistente en la nube

---

## 🚀 Requisitos

- Node.js `v14` o superior
- npm
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [MongoDB Compass](https://www.mongodb.com/products/compass) (opcional, para visualizar datos)

---

## 🛠 Instalación

1. **Clona el repositorio y entra al backend:**

   ```bash
   git clone <url-del-repo>
   cd FTM---v1.0/server
   '''

## Instala las dependencias necesarias:

npm install mongoose dotenv multer bcryptjs jsonwebtoken

## Crea el archivo .env en la raíz del backend:

MONGO_URI=mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
JWT_SECRET=alguna_clave_secreta_segura

## 🌐 Configuración de MongoDB Atlas

### 1. Crear cuenta y cluster

Ve a MongoDB Atlas

Crea una cuenta gratuita y un cluster nuevo (por ejemplo, Cluster0)

### 2. Crear usuario de base de datos
En el menú lateral izquierdo, ve a Database Access

Crea un usuario con:

- Nombre de usuario (ej. admin)
- Contraseña segura
- Rol: Read and write to any database

### 3. Permitir conexiones (Network Access)

- Ve a Network Access > Add IP Address

Puedes:
- Agregar tu IP actual (recomendado)
- O permitir todas (solo en pruebas): 0.0.0.0/0
- Espera a que el estado diga Active

## 🔌 Conexión con MongoDB Compass (opcional)

- Abre MongoDB Compass
- Haz clic en "New Connection"
- Pega tu cadena de conexión:

mongodb+srv://<usuario>:<contraseña>@cluster0.k96cg.mongodb.net/<dbname>

- Haz clic en "Connect"

Navega a tu base de datos y verifica los datos en la colección users

## ▶️ Uso
Inicia el servidor:

npm start
Verás en consola:

MongoDB conectado
Server is running on port 5000
Ejemplo de registro de usuario (con curl):

# Prueba de inserción de datos

curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"UsuarioDemo","password":"123456","age":8,"school":"Escuela Central","grade":"Seg
