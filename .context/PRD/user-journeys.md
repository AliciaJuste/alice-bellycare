
# PRD: User Journeys for BellyCare

---

## 1. Journey: Onboarding y Primer Registro (Happy Path)

-   **Persona:** Ana, la Analista Abrumada.
-   **Scenario:** Ana ha descubierto BellyCare a través de un artículo de blog sobre cómo identificar intolerancias alimentarias y ha decidido probar la aplicación para ver si puede ayudarla a entender sus síntomas. Es su primera interacción con el producto.

---
### Steps

**Step 1: Landing Page y Registro**
-   **User Action:** Ana visita la landing page de BellyCare. Lee la propuesta de valor ("Entiende tu digestión, toma el control") y hace clic en "Regístrate Gratis".
-   **System Response:** El sistema presenta un formulario de registro simple pidiendo nombre, email y contraseña.
-   **Pain Point:** Si el formulario pide demasiada información, Ana podría abandonar el proceso.

**Step 2: Creación de la Cuenta**
-   **User Action:** Ana completa el formulario con sus datos y acepta los términos y condiciones. Hace clic en "Crear Cuenta".
-   **System Response:** El sistema valida los datos. Crea la cuenta de usuario en la base de datos de Supabase. Automáticamente la redirige al dashboard principal (login implícito).
-   **Pain Point:** Un error de validación poco claro (ej. "Error 400") la frustraría. La contraseña debe cumplir los requisitos de seguridad.

**Step 3: Bienvenida y Primer Vistazo al Dashboard**
-   **User Action:** Ana aterriza por primera vez en el dashboard. Está vacío, pero ve una línea de tiempo para el día actual y botones claros para "Añadir Comida" y "Añadir Síntoma".
-   **System Response:** Muestra un mensaje de bienvenida simple (ej. "¡Hola, Ana! empecemos a registrar para descubrir tus patrones.") y destaca los botones de acción principal.
-   **Pain Point:** Si la interfaz está sobrecargada o no es obvio cómo empezar, se sentirá abrumada y podría cerrar la app.

**Step 4: Registro de la Primera Comida**
-   **User Action:** Es la hora del almuerzo. Ana hace clic en "Añadir Comida". Escribe "Ensalada de pollo con aguacate y pan de centeno". Elige "Almuerzo" como tipo. Guarda el registro.
-   **System Response:** Aparece una ventana modal o un formulario simple. El sistema guarda la entrada y la muestra inmediatamente en la línea de tiempo del dashboard, con la hora actual.
-   **Pain Point:** Si registrar la comida requiere más de 2-3 clics o rellenar muchos campos, le parecerá "demasiado trabajo".

**Step 5: Registro del Primer Síntoma**
-   **User Action:** Una hora después, Ana siente un poco de hinchazón. Hace clic en "Añadir Síntoma". Selecciona "Hinchazón" de una lista predefinida y elige la intensidad "Leve". Guarda el registro.
-   **System Response:** El sistema guarda el síntoma y lo añade a la línea de tiempo, justo después de su almuerzo.
-   **Pain Point:** Si el síntoma que siente no está en la lista y no hay una opción para añadir "Otro", la herramienta no le sirve.

**Step 6: Visualización del Patrón Inicial**
-   **User Action:** Ana observa el dashboard. Ve claramente: "13:00 - Almuerzo: Ensalada..." seguido de "14:15 - Síntoma: Hinchazón (Leve)".
-   **System Response:** El sistema simplemente muestra los datos en orden cronológico, permitiendo que la propia Ana haga la conexión visual inicial.
-   **Pain Point:** Si la visualización no es clara o es fea, su confianza en la app disminuirá.

---
### Expected Outcome

Ana ha creado su cuenta, ha registrado su primera comida y síntoma en menos de 5 minutos, y ha visto el valor principal de la aplicación en acción: la correlación visual e inmediata en una línea de tiempo. Se siente motivada para seguir registrando.

---
### Alternative Paths / Edge Cases
-   El email de registro ya existe. El sistema debe mostrar un mensaje claro: "Este email ya está registrado. ¿Quieres iniciar sesión?".
-   Ana introduce una contraseña que no cumple los requisitos de seguridad. El sistema debe indicar los requisitos que faltan en tiempo real (ej. "Mínimo 8 caracteres").
-   Ana se distrae y la sesión expira. Al volver, el sistema debe pedirle que inicie sesión de nuevo de forma segura.

---

## 2. Journey: Error de Registro y Corrección

-   **Persona:** David, el Deportista Cauteloso.
-   **Scenario:** David está registrando su cena rápidamente desde su móvil mientras cocina. Comete un error en la descripción y quiere corregirlo.

---
### Steps

**Step 1: Registro Rápido e Incorrecto**
-   **User Action:** David abre la app y pulsa "Añadir Comida". Escribe "Pasta sin gluten con tomte" (error tipográfico). Lo guarda.
-   **System Response:** El sistema guarda la entrada "Pasta sin gluten con tomte" y la muestra en el dashboard.
-   **Pain Point:** No hay un punto de dolor aquí, la velocidad es la prioridad.

**Step 2: Darse Cuenta del Error**
-   **User Action:** Más tarde, revisando su día, David ve la entrada y se da cuenta del error tipográfico.
-   **System Response:** El registro de la comida en el dashboard muestra un icono o menú (ej. tres puntos) que sugiere que hay más acciones disponibles.
-   **Pain Point:** Si no hay una forma obvia de editar o eliminar el registro, la frustración será muy alta. Ver datos incorrectos que no puede cambiar es peor que no tener datos.

**Step 3: Intento de Corrección (Edge Case: No hay opción de editar)**
-   **User Action:** David hace clic en el registro. Espera ver una opción de "Editar".
-   **System Response (MVP Inicial):** Para simplificar el MVP, no se incluye la función de editar. El sistema solo muestra las opciones "Ver Detalles" y "Eliminar".
-   **Pain Point:** La falta de una función de "Editar" es un pain point significativo. Obliga al usuario a un paso extra (eliminar y volver a crear).

**Step 4: Solución Alternativa (Eliminar y Recrear)**
-   **User Action:** Frustrado pero decidido, David elige la opción "Eliminar". Confirma la eliminación en el diálogo de confirmación. Luego, vuelve a pulsar "Añadir Comida" y registra correctamente "Pasta sin gluten con tomate".
-   **System Response:** El registro original se elimina de la base de datos. El nuevo registro correcto aparece en la línea de tiempo.
-   **Pain Point:** Este flujo de trabajo es ineficiente y puede hacer que los usuarios decidan no corregir los errores, llevando a datos de baja calidad.

---
### Expected Outcome

David consigue corregir su registro, pero el proceso no es ideal. Aunque la funcionalidad core está presente, se identifica una mejora clave para futuras versiones (la función de editar).

---
### Alternative Paths / Edge Cases
-   **Eliminación accidental:** El diálogo de confirmación ("¿Seguro que quieres eliminar este registro?") es crucial para prevenir la pérdida accidental de datos.
-   **Conexión perdida:** Si David pierde la conexión a internet al intentar eliminar o guardar, la app debe guardar la acción y sincronizarla cuando la conexión se restablezca, o al menos notificarle del fallo de forma clara.
