
# 🔗 Short App - Acortador de URLs

Aplicación web desarrollada con Next.js para acortar URLs, gestionar enlaces y redirigir automáticamente utilizando PostgreSQL en Neon y Drizzle ORM.

---

# 🚀 Tecnologías Utilizadas

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Neon PostgreSQL
- Drizzle ORM
- JWT Authentication
- Vercel

---

# ✨ Funcionalidades

- Registro de usuarios
- Inicio de sesión
- Protección de rutas
- Creación de links cortos
- Redirección automática
- Dashboard de usuario
- Contador de clicks
- Activar / deshabilitar links
- Copiar links rápidamente
- Diseño responsive moderno

---

# 📦 Instalación

Clona el proyecto:

```bash
git clone https://github.com/luisquesada06/short-app.git
````

Entra al proyecto:

```bash
cd short-app
```

Instala dependencias:

```bash
npm install
```

---

# ⚙️ Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL=postgresql://neondb_owner:npg_OpoH85vRYhXT@ep-round-cherry-aqv76rfq-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=miclavesupersecreta123
BETTER_AUTH_SECRET=prueba123

BETTER_AUTH_URL=http://localhost:3000
```

---

# ▶️ Ejecutar Proyecto

```bash
npm run dev
```

Abrir:

```txt
http://localhost:3000
```

---

# ☁️ Deploy

Proyecto desplegado en Vercel:

https://short-app-indol.vercel.app/login


---

# 📁 Estructura

```txt
app/
 ├── api/
 ├── dashboard/
 ├── login/
 ├── register/
 ├── [slug]/
db/
lib/
```

---

# 👨‍💻 Autor

Luis Quesada

