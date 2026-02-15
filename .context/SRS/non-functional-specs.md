# SRS: Non-Functional Specifications for BellyCare

---

## 1. Performance

- **Page Load Time (LCP):** El Largest Contentful Paint para las vistas principales (Dashboard, Historial) debe ser **< 2.5 segundos** en una conexión 4G promedio, **dependiendo del framework frontend elegido y su optimización**.
- **API Response Time (Backend - Bun/TypeScript):** Todas las llamadas a la API del Backend de Bun/TypeScript (ej. guardar registro, obtener datos del día) deben tener una respuesta del servidor en **< 400ms** para el percentil 95.
- **Time to Interactive (TTI):** La aplicación frontend debe ser completamente interactiva en **< 3.5 segundos** en la primera visita, **dependiendo del framework frontend elegido y su optimización**.
- **Concurrent Users (MVP Target):** El sistema debe soportar **100 usuarios concurrentes** sin degradación notable del rendimiento en el backend.
- **Database Query Time:** Las consultas a Supabase para obtener los datos de un día (FR-009) deben ejecutarse en **< 150ms**.

---

## 2. Security

- **Authentication:** Se utilizará el sistema de autenticación de Supabase Auth, basado en **JWT (JSON Web Tokens)**. Los tokens se almacenarán de forma segura en el cliente (frontend) y se gestionarán adecuadamente en el backend de Bun/TypeScript.
- **Authorization:** Se implementará **Row Level Security (RLS)** en Supabase. Las políticas de RLS asegurarán que un usuario solo pueda leer o escribir sus propios datos (ej. `auth.uid() = user_id`).
- **Data Encryption:**
  - **En Tránsito:** Toda la comunicación entre el cliente (Frontend) y el servidor (Backend de Bun/TypeScript), y entre el Backend y la base de datos (Supabase) será cifrada mediante **HTTPS/TLS 1.3**.
  - **En Reposo:** Los datos en la base de datos de Supabase están cifrados por defecto por el proveedor cloud (AWS).
- **Input Validation:** Toda entrada del usuario será validada tanto en el **cliente (con Zod o similar)** para una retroalimentación rápida, como en el **servidor (endpoints del Backend de Bun/TypeScript, también con Zod o similar)** antes de cualquier operación de base de datos para prevenir ataques como inyección de código.
- **Password Policy:** La política de contraseñas será gestionada por Supabase Auth, con una longitud mínima de **8 caracteres**. Se habilitará el chequeo de contraseñas débiles de Supabase.
- **Session Management:** Los JWT tendrán una vida corta (ej. **1 hora**). Se implementará un flujo de `refresh_token` en el backend para mantener la sesión del usuario sin necesidad de volver a iniciar sesión constantemente.
- **OWASP Top 10:** El desarrollo seguirá las mejores prácticas para mitigar las vulnerabilidades comunes, incluyendo protección contra XSS (Cross-Site Scripting) y CSRF (Cross-Site Request Forgery), **dependiendo de las implementaciones del frontend y backend**.

---

## 3. Scalability

- **Arquitectura del Backend:** El Backend de Bun/TypeScript será **stateless**, lo que permitirá un escalado horizontal automático gestionado por la plataforma de hosting elegida (ej. Vercel Functions, Fly.io, etc.).
- **Base de Datos:** Se utilizará PostgreSQL a través de Supabase. El plan inicial será el gratuito, con un plan de escalado a un plan de pago a medida que el uso aumente. Supabase gestiona el **connection pooling**.
- **CDN (Content Delivery Network):** Se utilizará una CDN para distribuir los activos estáticos del frontend a nivel global, **dependiendo de la plataforma de hosting del frontend**.
- **Caching Strategy:**
  - La estrategia de caching del frontend dependerá del framework elegido (ej. CSR, SSR, SSG).
  - Las respuestas de la API del Backend no se cachearán por defecto al ser datos de usuario dinámicos, pero se explorará el uso de `stale-while-revalidate` o cachés a nivel de CDN/gateway si es necesario.

---

## 4. Accessibility

- **WCAG Compliance:** El objetivo es alcanzar el nivel **AA de WCAG 2.1** para la aplicación frontend.
- **Keyboard Navigation:** Toda la funcionalidad interactiva (botones, formularios, enlaces) será completamente accesible y operable utilizando solo el teclado en el frontend.
- **Screen Reader Support:** Se usarán etiquetas semánticas de HTML5 y atributos **ARIA** (Accessible Rich Internet Applications) donde sea necesario en el frontend para garantizar la compatibilidad con lectores de pantalla.
- **Color Contrast:** El contraste de color entre el texto y el fondo cumplirá con el ratio mínimo de **4.5:1** para texto de tamaño normal en el frontend.
- **Focus Indicators:** Los indicadores de foco del navegador serán visibles y personalizados en el frontend para que coincidan con la estética de la marca sin perder claridad.

---

## 5. Browser Support

- **Desktop (Frontend):**
  - Chrome (últimas 2 versiones)
  - Firefox (últimas 2 versiones)
  - Safari (últimas 2 versiones)
  - Edge (últimas 2 versiones)
- **Mobile (Frontend):**
  - iOS Safari (versión actual y anterior)
  - Android Chrome (versión actual y anterior)

---

## 6. Reliability & Maintainability

- **Uptime:** El objetivo de disponibilidad para la aplicación (frontend + backend) es del **99.8%**, **dependiendo de las plataformas de hosting elegidas**.
- **Error Rate (Backend API):** El porcentaje de peticiones a la API del Backend de Bun/TypeScript que resulten en un error 5xx debe ser **< 0.5%**.
- **Code Coverage:** Se buscará una cobertura de tests unitarios y de integración **> 75%** para la lógica de negocio crítica del backend.
- **Code Style & Linting:** Se configurará y aplicará de forma automática **ESLint** y **Prettier** a través de hooks de pre-commit para garantizar un estilo de código consistente **tanto en el frontend como en el backend**.
- **TypeScript:** Se habilitará el modo **`strict`** de TypeScript en todo el proyecto para minimizar errores en tiempo de ejecución **tanto en el frontend como en el backend**.
