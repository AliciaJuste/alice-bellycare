
# SRS: Non-Functional Specifications for BellyCare

---

## 1. Performance

-   **Page Load Time (LCP):** El Largest Contentful Paint para las vistas principales (Dashboard, Historial) debe ser **< 2.5 segundos** en una conexión 4G promedio.
-   **API Response Time:** Todas las llamadas a la API de Next.js (ej. guardar registro, obtener datos del día) deben tener una respuesta del servidor en **< 400ms** para el percentil 95.
-   **Time to Interactive (TTI):** La aplicación debe ser completamente interactiva en **< 3.5 segundos** en la primera visita.
-   **Concurrent Users (MVP Target):** El sistema debe soportar **100 usuarios concurrentes** sin degradación notable del rendimiento.
-   **Database Query Time:** Las consultas a Supabase para obtener los datos de un día (FR-009) deben ejecutarse en **< 150ms**.

---

## 2. Security

-   **Authentication:** Se utilizará el sistema de autenticación de Supabase Auth, basado en **JWT (JSON Web Tokens)**. Los tokens se almacenarán de forma segura en el cliente.
-   **Authorization:** Se implementará **Row Level Security (RLS)** en Supabase. Las políticas de RLS asegurarán que un usuario solo pueda leer o escribir sus propios datos (ej. `auth.uid() = user_id`).
-   **Data Encryption:**
    -   **En Tránsito:** Toda la comunicación entre el cliente y el servidor (Vercel) y entre el servidor y la base de datos (Supabase) será cifrada mediante **HTTPS/TLS 1.3**.
    -   **En Reposo:** Los datos en la base de datos de Supabase están cifrados por defecto por el proveedor cloud (AWS).
-   **Input Validation:** Toda entrada del usuario será validada tanto en el **cliente (con Zod)** para una retroalimentación rápida, como en el **servidor (API Routes, también con Zod)** antes de cualquier operación de base de datos para prevenir ataques como inyección de código.
-   **Password Policy:** La política de contraseñas será gestionada por Supabase Auth, con una longitud mínima de **8 caracteres**. Se habilitará el chequeo de contraseñas débiles de Supabase.
-   **Session Management:** Los JWT tendrán una vida corta (ej. **1 hora**). Se implementará un flujo de `refresh_token` para mantener la sesión del usuario sin necesidad de volver a iniciar sesión constantemente.
-   **OWASP Top 10:** El desarrollo seguirá las mejores prácticas para mitigar las vulnerabilidades comunes, incluyendo protección contra XSS (Cross-Site Scripting) y CSRF (Cross-Site Request Forgery), gestionadas en gran medida por Next.js y Vercel.

---

## 3. Scalability

-   **Arquitectura del Backend:** Las API Routes de Next.js son **stateless y serverless**, lo que permite un escalado horizontal automático gestionado por Vercel.
-   **Base de Datos:** Se utilizará PostgreSQL a través de Supabase. El plan inicial será el gratuito, con un plan de escalado a un plan de pago a medida que el uso aumente. Supabase gestiona el **connection pooling**.
-   **CDN (Content Delivery Network):** Vercel Edge Network distribuirá automáticamente los activos estáticos del frontend a nivel global, reduciendo la latencia para los usuarios.
-   **Caching Strategy:**
    -   Las páginas de la aplicación se renderizarán en el servidor (SSR) o cliente (CSR) según sea necesario. No se usará ISR en el MVP.
    -   Las respuestas de la API no se cachearán por defecto al ser datos de usuario dinámicos, pero se explorará el uso de `stale-while-revalidate` si es necesario.

---

## 4. Accessibility

-   **WCAG Compliance:** El objetivo es alcanzar el nivel **AA de WCAG 2.1**.
-   **Keyboard Navigation:** Toda la funcionalidad interactiva (botones, formularios, enlaces) será completamente accesible y operable utilizando solo el teclado.
-   **Screen Reader Support:** Se usarán etiquetas semánticas de HTML5 y atributos **ARIA** (Accessible Rich Internet Applications) donde sea necesario para garantizar la compatibilidad con lectores de pantalla.
-   **Color Contrast:** El contraste de color entre el texto y el fondo cumplirá con el ratio mínimo de **4.5:1** para texto de tamaño normal.
-   **Focus Indicators:** Los indicadores de foco del navegador serán visibles y personalizados para que coincidan con la estética de la marca sin perder claridad.

---

## 5. Browser Support

-   **Desktop:**
    -   Chrome (últimas 2 versiones)
    -   Firefox (últimas 2 versiones)
    -   Safari (últimas 2 versiones)
    -   Edge (últimas 2 versiones)
-   **Mobile:**
    -   iOS Safari (versión actual y anterior)
    -   Android Chrome (versión actual y anterior)

---

## 6. Reliability & Maintainability

-   **Uptime:** El objetivo de disponibilidad para la aplicación es del **99.8%**.
-   **Error Rate:** El porcentaje de peticiones a la API que resulten en un error 5xx debe ser **< 0.5%**.
-   **Code Coverage:** Se buscará una cobertura de tests unitarios y de integración **> 75%** para la lógica de negocio crítica.
-   **Code Style & Linting:** Se configurará y aplicará de forma automática **ESLint** y **Prettier** a través de hooks de pre-commit para garantizar un estilo de código consistente.
-   **TypeScript:** Se habilitará el modo **`strict`** de TypeScript en todo el proyecto para minimizar errores en tiempo de ejecución.
