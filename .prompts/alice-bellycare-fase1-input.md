# alice-bellycare-fase1-input.md

## Contexto del proyecto para generación de Business Model Canvas (BellyCare)

---

## 1. Nombre del proyecto

BellyCare
Descripción del proyecto — Plataforma web orientada al bienestar digestivo y la gestión personal de alimentación. Proyecto diseñado para evolucionar con enfoque en calidad, pruebas y mejora continua.

---

## 2. Industria / Vertical

El proyecto BellyCare pertenece a las siguientes categorías:

- HealthTech (salud digital)
- Wellness & Preventive Health
- Nutrición y hábitos de vida
- Aplicaciones de seguimiento de síntomas
- Software B2C tipo SaaS

No es un producto médico certificado ni una herramienta de diagnóstico clínico. Es una plataforma de autoobservación y apoyo al bienestar digestivo.

---

## 3. Idea inicial (problema y solución)

Un número creciente de personas en Europa sufre problemas digestivos recurrentes como intolerancias alimentarias (lactosa, gluten), SIBO, síndrome del intestino irritable y molestias digestivas asociadas al estrés o a determinados alimentos. Estas personas no disponen de una herramienta sencilla que les permita relacionar de forma clara lo que comen con los síntomas que experimentan.

Actualmente, la información se encuentra fragmentada: los usuarios registran comidas en aplicaciones genéricas de nutrición, síntomas en notas personales y reciben recomendaciones médicas sin datos estructurados. Las aplicaciones existentes se centran en calorías o peso corporal y no en el impacto digestivo de los alimentos, lo que genera frustración, abandono del seguimiento y una sensación de falta de control sobre la propia salud.

BellyCare propone una solución digital que centraliza el registro de comidas, síntomas y factores de estilo de vida (estrés, sueño, hidratación), mostrando visualizaciones simples que permiten identificar patrones y posibles relaciones causa-efecto. El objetivo es ayudar al usuario a comprender su cuerpo y tomar decisiones informadas, sin ofrecer diagnósticos médicos ni sustituir a profesionales sanitarios.

---

## 4. Target Audience

### Demografía primaria

- Edad: 25-45 años
- Ubicación: Europa (mercado inicial España)
- Nivel educativo: medio-alto
- Uso habitual de smartphone y aplicaciones web
- Idioma: español e inglés

### Demografía secundaria

- Personas con intolerancias alimentarias
- Personas con SIBO o síndrome del intestino irritable
- Deportistas
- Profesionales con estrés laboral
- Usuarios de apps de bienestar

### Comportamiento

- Busca información sobre síntomas digestivos en internet
- Ha probado dietas sin saber exactamente su impacto
- Usa apps de hábitos de forma irregular
- Quiere soluciones simples, visuales y comprensibles

### Pain Points críticos

- No sabe identificar qué alimentos provocan síntomas
- No dispone de registros históricos claros
- Información dispersa en distintas herramientas
- Falta de visualización de patrones
- Frustración y ansiedad por falta de control

---

## 5. Modelo de negocio propuesto (alto nivel)

- Tipo de producto: Aplicación B2C tipo SaaS
- Modelo: Freemium + suscripción mensual
- Usuarios acceden gratis a funciones básicas
- Funciones avanzadas mediante plan premium

### Canales de adquisición

- SEO (búsquedas relacionadas con intolerancias y digestión)
- Redes sociales
- Comunidades de salud digestiva
- App stores
- Marketing de contenidos

---

## 6. Funcionalidades MVP (Scope)

### Core Features (Must Have)

- Registro y autenticación de usuarios
- Perfil personal del usuario
- Registro de comidas (fecha, tipo, notas)
- Registro de síntomas (tipo, intensidad, hora)
- Visualización diaria y semanal
- Historial de registros
- Dashboard básico
- Almacenamiento seguro de datos
- Interfaz responsive (mobile-first)

### Nice to Have (post-MVP)

- Exportación de datos
- Notificaciones
- Recomendaciones automáticas
- IA para detección de patrones
- Integración con wearables
- Multiidioma
- Perfil profesional

---

## 7. Diferenciadores clave

- Enfoque exclusivo en salud digestiva
- No centrado en calorías ni peso
- UX simple y no médica
- Visualización de patrones
- Privacidad por diseño (GDPR)
- Orientado a mercado europeo
- Lenguaje comprensible para usuarios no técnicos

---

## 8. Competidores

### Directos

- Cara Care
- Bowelle
- MySymptoms
- FoodMarble App

### Indirectos

- MyFitnessPal
- Fitbit
- Yazio
- Notion
- Google Sheets

---

## 9. Stack técnico definido

- Frontend: Next.js (App Router)
- Backend: Next.js API Routes
- Base de datos: Supabase (PostgreSQL)
- Autenticación: Supabase Auth
- Hosting: Vercel
- Lenguaje: TypeScript
- Validaciones: Zod
- Estilos: Tailwind CSS
- Testing: Playwright, Jest
- CI/CD: GitHub Actions

---

## 10. Hipótesis a validar con MVP

1. Los usuarios registrarán comidas y síntomas de forma diaria.
2. La visualización de patrones aporta valor percibido.
3. La retención a 7 días será superior al 25%.
4. Los usuarios entienden que la aplicación no es médica.
5. Existe disposición a pagar por funcionalidades premium.

---

## 11. Métricas de éxito MVP

- Usuarios activos diarios (DAU)
- Retención día 7 y día 30
- Número medio de registros por usuario
- Tiempo medio de sesión
- Conversión a suscripción
- Feedback cualitativo
- Net Promoter Score (NPS)

---

## 12. Restricciones

- No certificación médica
- Tiempo de desarrollo limitado
- Presupuesto reducido
- MVP con alcance controlado
- Cumplimiento obligatorio de GDPR
- Idiomas iniciales: español e inglés

---

## 13. Consideraciones de testing

- Pruebas funcionales
- Pruebas de regresión
- Pruebas de usabilidad
- Pruebas de accesibilidad
- Pruebas de seguridad
- Pruebas de rendimiento
- Pruebas cross-browser
- Validación de datos
