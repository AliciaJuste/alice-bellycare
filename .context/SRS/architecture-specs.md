# SRS: Architecture Specifications for BellyCare

---

## 1. System Architecture (C4 Model - Level 2)

Este diagrama muestra los principales contenedores del sistema BellyCare y cómo interactúan entre sí.

```mermaid
graph TD
    subgraph "User's Device"
        A[User] --> B{BellyCare Frontend Application};
    end

    subgraph "Hosting Platform (e.g., Vercel, Netlify, Custom)"
        B -- "HTTPS (API Calls)" --> C[Bun/TypeScript Backend Application];
    end

    subgraph "Supabase Cloud"
        C -- "SQL over HTTPS (Supabase SDK)" --> E[PostgreSQL Database];
        C -- "Auth Calls (JWT)" --> F[Supabase Auth];
        F -- "Manages Users" --> E;
        F -- "Sends Emails" --> G[Supabase Email Service];
    end

    A -- "Interacts with" --> B;
    B -- "Renders UI, makes API calls to" --> C;
    C -- "Executes business logic, queries" --> E;
    C -- "Handles authentication via" --> F;
    G -- "Sends verification/reset emails to" --> A;

    style A fill:#00aaff,stroke:#333,stroke-width:2px
    style B fill:#66ccff
    style C fill:#f9f,stroke:#333,stroke-width:2px
    style E fill:#ccff66,stroke:#333,stroke-width:2px
```

- **User:** Interactúa con la aplicación desde su navegador (móvil o escritorio).
- **BellyCare Frontend Application:** La aplicación de una sola página (SPA/PWA) construida con un framework moderno (ej. React, Vue, Svelte), renderizada en el navegador del usuario. Se conectará al Backend de Bun/TypeScript.
- **Bun/TypeScript Backend Application:** Un servicio de backend independiente, construido con Bun y TypeScript, que maneja la lógica de negocio, recibe las llamadas de la aplicación Frontend y se comunica con Supabase. Se puede desplegar en cualquier plataforma de hosting adecuada para Node.js/Bun (ej. Vercel, Netlify, Fly.io, un VPS).
- **PostgreSQL Database (Supabase):** La base de datos donde se almacenan todos los datos de la aplicación (perfiles, comidas, síntomas).
- **Supabase Auth:** Servicio externo que gestiona la autenticación, el registro y la seguridad de los usuarios.
- **Supabase Email Service:** Servicio para el envío de emails transaccionales (confirmación de cuenta, reseteo de contraseña).

---

## 2. Database Design (ERD)

Este ERD muestra las entidades principales y sus relaciones. El schema real se gestionará a través de migraciones de Supabase.

```mermaid
erDiagram
    users {
        uuid id PK "auth.users.id"
        string name
        string email
    }

    meals {
        uuid id PK
        uuid user_id FK
        string description
        string type "enum: Breakfast, Lunch, Dinner, Snack"
        timestamp occurred_at
        timestamp created_at
    }

    symptoms {
        uuid id PK
        uuid user_id FK
        string type
        string intensity "enum: Low, Medium, High"
        timestamp occurred_at
        timestamp created_at
    }

    lifestyle_factors {
        uuid id PK
        uuid user_id FK
        string type "enum: Stress, Sleep"
        string value "stress: Low/Medium/High, sleep: '8.5 hours'"
        timestamp occurred_at
        timestamp created_at
    }

    users ||--o{ meals : "has"
    users ||--o{ symptoms : "has"
    users ||--o{ lifestyle_factors : "has"

```

- **users:** Representa el perfil de un usuario, vinculado a la tabla `auth.users` de Supabase a través de una relación 1:1.
- **meals, symptoms, lifestyle_factors:** Contienen los registros del usuario. Cada tabla tiene una relación `N:1` con la tabla `users` a través de la `user_id`, que es una Foreign Key. Se aplicará **Row Level Security (RLS)** en todas estas tablas para que un usuario solo pueda acceder a sus propios registros.

---

## 3. Tech Stack Justification

- **Backend: Bun/TypeScript Application**
  - ✅ **Rendimiento:** Bun es un runtime JavaScript/TypeScript extremadamente rápido, ideal para servicios backend de API.
  - ✅ **Type Safety:** TypeScript garantiza la robustez y mantenibilidad del código a gran escala.
  - ✅ **Independencia:** Al ser un backend desacoplado, ofrece flexibilidad total para elegir el framework frontend.
  - ❌ **Trade-off:** Requiere configurar el routing, la lógica de negocio y la conexión con Supabase manualmente (en contraste con frameworks full-stack).

- **Frontend: [A definir - e.g., React, Vue, Svelte]**
  - ✅ **Flexibilidad:** Se elegirá un framework moderno para construir una SPA/PWA robusta, interactiva y responsive.
  - ✅ **Comunidad y Ecosistema:** Amplio soporte y librerías disponibles.
  - ❌ **Trade-off:** Requiere un proyecto y despliegue separado del backend.

- **Base de Datos y Auth: Supabase (PostgreSQL)**
  - ✅ **Backend-as-a-Service (BaaS):** Provee base de datos, autenticación, API automática y Edge Functions, acelerando enormemente el desarrollo del backend.
  - ✅ **Basado en PostgreSQL:** Permite usar el poder de una base de datos relacional, con la capacidad de añadir extensiones y usar SQL estándar.
  - ✅ **Row Level Security (RLS):** Solución robusta y nativa para la autorización y el aislamiento de datos de los usuarios.
  - ❌ **Trade-off:** Dependencia de un proveedor externo. Una mala configuración de RLS puede llevar a brechas de seguridad.

- **Hosting (Backend): [A definir - e.g., Fly.io, Vercel, Netlify Functions, Custom VPS]**
  - ✅ **Despliegue Flexible:** Se elegirá una plataforma que soporte aplicaciones Bun/TypeScript.
  - ✅ **Escalado Automático:** Las plataformas modernas ofrecen escalado automático para el backend.
  - ❌ **Trade-off:** Requiere configuración y gestión separada del hosting del frontend.

---

## 4. Data Flow: User Registration

1.  **Form Submission (Frontend):** Ana introduce su nombre, email y contraseña en el formulario de registro en la aplicación Frontend y hace clic en "Crear Cuenta".
2.  **Client-Side Validation (Zod/similar):** El navegador valida los datos con un schema (ej. Zod, Yup). Si hay errores (ej. email inválido), se muestran mensajes de error sin enviar la petición.
3.  **POST Request to Backend API:** Si la validación pasa, la aplicación Frontend hace una petición `POST` a un endpoint de API en el Backend de Bun/TypeScript (ej. `/api/auth/register`) con los datos del usuario.
4.  **Server-Side Validation (Zod/similar):** El endpoint de API del Backend de Bun/TypeScript vuelve a validar los datos con el mismo schema (ej. Zod) como medida de seguridad.
5.  **Create User in Supabase:** El Backend de Bun/TypeScript llama a `supabase.auth.signUp()`, pasando el email y la contraseña.
6.  **Supabase Processing:**
    - Supabase Auth verifica si el email ya existe. Si existe, devuelve un error.
    - Si no existe, crea el usuario en la tabla `auth.users`.
    - Un **Database Trigger** se activa y copia el `id` y `email` del nuevo usuario a la tabla pública `profiles`.
7.  **Send Verification Email:** Supabase Auth envía automáticamente un email de confirmación a la dirección de Ana.
8.  **Return Response:** Supabase devuelve una respuesta exitosa al Backend de Bun/TypeScript, que a su vez retorna una respuesta `201 Created` al Frontend con la sesión del nuevo usuario.
9.  **Frontend Handles Response:** El frontend recibe la sesión, guarda el JWT de forma segura y redirige a Ana al dashboard de la aplicación.

---

## 5. Security Architecture

- **Auth Flow:** La autenticación se basa en JWT (JSON Web Tokens).
  1.  **Login:** El usuario envía credenciales a un endpoint del Backend (ej. `/api/auth/login`), que luego usa Supabase Auth para devolver un `access_token` (corta duración) y un `refresh_token`.
  2.  **API Requests:** La aplicación Frontend envía el `access_token` en la cabecera `Authorization` (Bearer Token) de cada petición a los endpoints del Backend de Bun/TypeScript.
  3.  **Token Validation:** El Backend de Bun/TypeScript valida el token con la clave pública de Supabase. Si es válido, permite el acceso y obtiene el `user_id` del token.
  4.  **Token Refresh:** Cuando el `access_token` expira, la aplicación Frontend usa el `refresh_token` (enviado a un endpoint del Backend) para obtener uno nuevo sin que el usuario tenga que volver a iniciar sesión.

- **RBAC (Role-Based Access Control):** Para el MVP, el sistema es simple. Todos los usuarios registrados tienen el rol de `authenticated`. La autorización se gestiona principalmente a través de **Row Level Security (RLS)** en la base de datos, que es una forma de control de acceso basado en atributos (ABAC), asegurando que `user.id` coincida con `table.user_id`.

- **Data Protection:**
  - **Input Sanitization:** Además de la validación con Zod (o similar), las librerías de cliente de Supabase parametrizan las consultas SQL para prevenir inyecciones SQL.
  - **API Keys:** Las claves de Supabase (y otras claves secretas) se almacenan como **Environment Variables** en el entorno de despliegue del Backend de Bun/TypeScript y nunca se exponen en el lado del cliente (excepto las `NEXT_PUBLIC_*` si se usa un patrón similar para el frontend que expone variables públicas).
  - **CORS:** El Backend de Bun/TypeScript deberá configurar adecuadamente las políticas de **CORS (Cross-Origin Resource Sharing)** para aceptar solicitudes de la aplicación Frontend.
