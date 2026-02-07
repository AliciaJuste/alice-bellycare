
# Business Model Canvas: BellyCare

## Problem Statement

Un número creciente de personas en Europa sufre problemas digestivos recurrentes (intolerancias, SIBO, SII) y no disponen de una herramienta sencilla que relacione lo que comen con sus síntomas. La información se encuentra fragmentada entre apps de nutrición genéricas, notas personales y recomendaciones médicas sin datos estructurados. Las soluciones actuales se centran en contar calorías o gestionar el peso, ignorando el impacto digestivo y generando frustración.

Esta falta de centralización y enfoque provoca que los usuarios abandonen el seguimiento, sientan una total falta de control sobre su salud y no puedan tomar decisiones informadas para mejorar su bienestar. BellyCare nace para resolver este pain point, ofreciendo una plataforma de autoobservación que permite a los usuarios identificar patrones causa-efecto de forma visual y comprensible.

---

## MVP Hypothesis

1.  **Hipótesis de Adopción:** Los usuarios con molestias digestivas registrarán sus comidas y síntomas al menos 4 de 7 días a la semana, demostrando que la herramienta es útil para el seguimiento diario.
2.  **Hipótesis de Valor:** La visualización de patrones y la correlación simple entre alimentos y síntomas será percibida como el principal valor diferencial, logrando una retención a 7 días superior al 25%.
3.  **Hipótesis de Negocio:** Al menos un 5% de los usuarios activos durante el primer mes mostrarán interés (ej. click en "Saber más") en funcionalidades premium, validando la disposición a pagar por análisis más avanzados.

---

## Business Model Canvas

### 1. Customer Segments

-   **Mercado Principal:** Personas de 25 a 45 años en Europa (inicialmente España), digitalmente activas, que sufren problemas digestivos recurrentes (intolerancias, SIBO, SII, estrés). Buscan comprender y gestionar su bienestar digestivo.
-   **Mercado Secundario:**
    -   Deportistas y personas preocupadas por su salud que quieren optimizar su dieta.
    -   Usuarios de otras apps de bienestar que no encuentran una solución específica para la digestión.
    -   Profesionales de la salud (nutricionistas, dietistas) que buscan una herramienta para que sus pacientes realicen un seguimiento estructurado (visión a futuro).

### 2. Value Propositions

-   **Para el Usuario Final:**
    -   **Claridad y Control:** Empodera a los usuarios para entender la relación entre su dieta, estilo de vida y síntomas digestivos a través de una interfaz simple y visual.
    -   **Centralización:** Ofrece un único lugar para registrar comidas, síntomas, hidratación, estrés y sueño, eliminando la fragmentación de datos.
    -   **Enfoque Especializado:** A diferencia de competidores indirectos, se centra exclusivamente en el bienestar digestivo, no en el conteo de calorías ni en la pérdida de peso.
    -   **Privacidad por Diseño:** Garantiza la seguridad y el cumplimiento del GDPR, tratando los datos de salud con la máxima confidencialidad.

### 3. Channels

-   **Adquisición Digital:**
    -   **Marketing de Contenidos y SEO:** Artículos de blog y guías sobre salud digestiva, intolerancias, SIBO, etc., para atraer tráfico orgánico cualificado.
    -   **Redes Sociales:** Presencia en Instagram y TikTok con contenido visual y educativo sobre bienestar digestivo.
    -   **Comunidades Online:** Participación en foros y grupos (Reddit, Facebook) de personas con SII, intolerancias, etc.
-   **Plataformas:**
    -   **App Stores (Google Play / Apple App Store):** Principal canal de distribución de la aplicación móvil.
    -   **Aplicación Web (PWA):** Acceso directo desde cualquier navegador, optimizado para móviles (mobile-first).

### 4. Customer Relationships

-   **Autoservicio y Automatizada:** La relación se basa en la interacción directa del usuario con la aplicación. La propia app proporciona valor a través de sus funcionalidades y visualizaciones.
-   **Soporte y Comunidad:** Canales de soporte vía email o chat y construcción de una comunidad a través de redes sociales para compartir experiencias y consejos.
-   **Comunicación Proactiva:** Notificaciones (post-MVP) y newsletters con consejos de bienestar y actualizaciones del producto.

### 5. Revenue Streams

-   **Modelo Freemium + Suscripción (SaaS B2C):**
    -   **Plan Gratuito:** Acceso a las funcionalidades básicas del MVP: registro de comidas y síntomas, y visualización semanal. Suficiente para validar la utilidad de la app.
    -   **Plan Premium (Mensual/Anual):** Desbloquea funcionalidades avanzadas como:
        -   Exportación de datos en PDF para compartir con profesionales.
        -   Análisis de patrones avanzados con IA.
        -   Historial ilimitado y filtros de búsqueda avanzados.
        -   Recomendaciones personalizadas (post-MVP).

### 6. Key Resources

-   **Plataforma Tecnológica:** La aplicación web/móvil desarrollada con el stack (Next.js, Supabase, Vercel).
-   **Equipo Clave:**
    -   Desarrolladores (Frontend/Backend).
    -   Diseñador UX/UI.
    -   Especialista en Marketing Digital y SEO.
-   **Conocimiento Especializado:** Asesoramiento de nutricionistas o expertos en salud digestiva para guiar el contenido y la lógica de la app.
-   **Infraestructura Cloud:** Servicios de Supabase (Base de datos, Auth) y Vercel (Hosting).

### 7. Key Activities

-   **Desarrollo y Mantenimiento de Software:** Construir, iterar y mantener la aplicación web y móvil, asegurando una experiencia de usuario fluida y segura.
-   **Marketing y Adquisición de Usuarios:** Ejecutar estrategias de SEO, marketing de contenidos y redes sociales para atraer y convertir al público objetivo.
-   **Análisis de Datos de Uso:** Medir métricas clave (DAU, retención, NPS) para entender el comportamiento del usuario y validar las hipótesis del MVP.
-   **Soporte al Cliente:** Gestionar dudas y feedback de los usuarios para mejorar el producto.

### 8. Key Partners

-   **Profesionales de la Salud:** Nutricionistas, dietistas y coaches de salud que puedan recomendar la aplicación a sus pacientes (canal de adquisición a futuro).
-   **Influencers y Creadores de Contenido:** Colaboraciones con influencers del nicho de salud digestiva y bienestar para llegar a audiencias establecidas.
-   **Proveedores Tecnológicos:**
    -   **Vercel:** Hosting y CI/CD.
    -   **Supabase:** Backend as a Service (base de datos, autenticación).
    -   **Google / Apple:** Como distribuidores a través de sus App Stores.

### 9. Cost Structure

-   **Costos de Personal:** Salarios del equipo de desarrollo, diseño y marketing.
-   **Costos de Infraestructura y Software:**
    -   Planes de pago de Vercel y Supabase a medida que la aplicación escale.
    -   Herramientas de marketing, análisis y gestión de proyectos.
-   **Costos de Adquisición de Clientes (CAC):** Inversión en marketing de contenidos, publicidad en redes sociales y otras campañas.
-   **Costos Operativos:** Registros de dominio, licencias de software, y otros gastos generales.
