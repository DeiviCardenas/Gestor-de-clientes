# Prueba Técnica - Gestor de Clientes

Aplicación web Full Stack (CRUD) para la administración de clientes. Desarrollada con MySQL, Express (Node.js) y React.

##  Descripción
El sistema permite realizar las siguientes operaciones sobre la entidad **Cliente**:
- **Crear:** Registro de nuevos clientes con validación de documento único.
- **Leer:** Listado de clientes con buscador en tiempo real.
- **Actualizar:** Edición de datos existentes.
- **Eliminar:** Borrado de registros.

## Stack Tecnológico
- **Base de Datos:** MySQL
- **Backend:** Node.js + Express
- **Frontend:** React + Vite
- **Estilos:** Bootstrap 5
- **Cliente HTTP:** Axios

## Guía de Instalación y Ejecución

Sigue estos pasos en orden para ejecutar el proyecto localmente.

### 1. Base de Datos (MySQL)
1. Asegúrate de tener XAMPP o MySQL corriendo.
2. Abre tu gestor de base de datos (phpMyAdmin, Workbench, DBeaver).
3. Importa o ejecuta el script SQL ubicado en:
   `db/schema.sql`
   *(Esto creará la base de datos `gestion_clientes` y la tabla necesaria).*

### 2. Backend (API)
1. Abre una terminal y navega a la carpeta del servidor:
   ```bash
   cd backend
Instala las dependencias:

Bash
npm install
Inicia el servidor:

Bash
npm run dev
El servidor correrá en: http://localhost:3000

Nota: La conexión a base de datos está configurada por defecto para usuario root sin contraseña (XAMPP). Si usas credenciales diferentes, edita el archivo src/config/db.js.

3. Frontend (React)
Abre una nueva terminal y navega a la carpeta del cliente:

Bash
cd frontend
Instala las dependencias:

Bash
npm install
Inicia la aplicación:

Bash
npm run dev
Abre el navegador en la URL que se muestra (ej. http://localhost:5173).