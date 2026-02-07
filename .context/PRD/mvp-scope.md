
# PRD: MVP Scope for BellyCare

---

## 1. In Scope (Must Have for MVP)

A continuación se definen las épicas y user stories que constituyen el core del MVP, diseñadas para validar las hipótesis principales de adopción y valor con el mínimo producto viable.

---

### **EPIC-BC-01: Gestión de Cuenta y Perfil de Usuario**
*Esta épica cubre el ciclo de vida completo de la cuenta del usuario, desde el registro hasta la gestión de su perfil, garantizando la seguridad y la personalización básica.*

-   **US 1.1:** Como nuevo usuario, quiero registrarme en la plataforma usando mi email y una contraseña, para poder tener una cuenta personal y segura.
-   **US 1.2:** Como usuario registrado, quiero iniciar sesión con mi email y contraseña, para acceder a mis datos y funcionalidades.
-   **US 1.3:** Como usuario, si olvido mi contraseña, quiero poder solicitar un enlace para restablecerla, para recuperar el acceso a mi cuenta.
-   **US 1.4:** Como usuario, quiero poder ver y editar información básica de mi perfil (nombre, email), para mantener mis datos actualizados.
-   **US 1.5:** Como usuario, quiero poder eliminar mi cuenta y todos mis datos de forma permanente, para tener control total sobre mi información personal (requisito GDPR).

---

### **EPIC-BC-02: Registro de Eventos Diarios**
*Esta es la épica central del producto. Se enfoca en permitir un registro rápido y de baja fricción de comidas, síntomas y otros factores relevantes.*

-   **US 2.1:** Como Ana, quiero registrar una comida (desayuno, almuerzo, cena, snack) con una descripción de texto simple, para llevar un control de lo que como.
-   **US 2.2:** Como David, quiero registrar un síntoma digestivo (ej. hinchazón, acidez) y su intensidad (leve, moderada, severa), para documentar cómo me siento.
-   **US 2.3:** Como usuario, quiero poder registrar factores de estilo de vida como mi nivel de estrés (bajo, medio, alto) y mis horas de sueño, para buscar correlaciones más allá de la comida.
-   **US 2.4:** Como Ana, quiero que cada registro tenga automáticamente una fecha y hora, con la opción de ajustarla manualmente, para ubicar el evento con precisión en mi día.

---

### **EPIC-BC-03: Dashboard y Visualización de Datos**
*El objetivo de esta épica es transformar los datos registrados en insights visuales y accionables, aportando el valor principal de la aplicación.*

-   **US 3.1:** Como usuario, quiero ver un dashboard principal con una vista cronológica de todos los eventos (comidas, síntomas) registrados en el día actual, para entender la secuencia de mi día.
-   **US 3.2:** Como Ana, quiero poder navegar fácilmente a días anteriores (día a día), para comparar mi estado actual con el de días pasados.
-   **US 3.3:** Como David, quiero una vista semanal simple que me muestre la frecuencia de mis síntomas a lo largo de la semana, para identificar si hay días particularmente problemáticos.

---

### **EPIC-BC-04: Historial de Registros**
*Permite al usuario consultar sus datos históricos de forma estructurada.*

-   **US 4.1:** Como usuario, quiero acceder a una sección de "Historial" donde pueda ver una lista de todos mis registros pasados, para tener una visión a largo plazo.
-   **US 4.2:** Como Ana, quiero poder filtrar mi historial por tipo de evento (comida o síntoma), para enfocar mi análisis en lo que me interesa.

---

## 2. Out of Scope (Nice to Have for v2+)

Para mantener el MVP enfocado y ágil, las siguientes funcionalidades se posponen intencionadamente para futuras versiones.

-   **Análisis Avanzado y IA:**
    -   Detección automática de patrones y sugerencias de correlación.
    -   Recomendaciones de dietas o alimentos a evitar/probar.
-   **Funcionalidades Premium:**
    -   Exportación de datos a PDF o CSV para compartir con profesionales.
    -   Reportes avanzados y visualizaciones personalizables.
-   **Mejoras de Usabilidad:**
    -   Registro de comidas mediante fotos o base de datos de alimentos.
    -   Notificaciones y recordatorios para registrar eventos.
-   **Comunidad e Integraciones:**
    -   Funcionalidades sociales o de comunidad.
    -   Integración con wearables (Apple Health, Google Fit) para importar datos de sueño, etc.
    -   Perfiles para profesionales de la salud.
-   **Soporte Multi-idioma:** El MVP se lanzará exclusivamente en español e inglés.

---

## 3. Success Criteria for MVP Launch

El MVP será considerado un éxito y estará listo para un lanzamiento más amplio cuando se cumplan las siguientes condiciones:

-   **Criterios Funcionales:**
    -   Todas las User Stories definidas en la sección "In Scope" están implementadas, probadas y son funcionales en los navegadores soportados.
    -   La aplicación es completamente responsive y ofrece una experiencia de usuario consistente en dispositivos móviles y de escritorio.
    -   El flujo completo (registro, login, registro de eventos, visualización) funciona de principio a fin sin errores críticos.

-   **Criterios de Calidad:**
    -   El rendimiento de la aplicación cumple con los NFRs básicos (ej. TTI < 3s).
    -   No existen vulnerabilidades de seguridad conocidas (según revisión de OWASP Top 10).
    -   La aplicación cumple con los requisitos básicos de GDPR para el manejo de datos de usuario.

-   **Métricas Mínimas a Alcanzar (en Beta Cerrada):**
    -   Lograr una tasa de retención D7 > 20% con un grupo inicial de 50 beta testers.
    -   El 80% de los testers son capaces de registrar una comida y un síntoma sin necesitar ayuda.
    -   El feedback cualitativo confirma que la visualización del dashboard es comprensible y aporta valor.
