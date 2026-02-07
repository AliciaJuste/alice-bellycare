
# SRS: Functional Specifications for BellyCare

---

## EPIC-BC-01: Gestión de Cuenta y Perfil de Usuario

**FR-001: El sistema debe permitir el registro de un nuevo usuario.**
-   **Relacionado a:** EPIC-BC-01, US 1.1
-   **Input:** `name` (string, 2-50 chars), `email` (string, format RFC 5322), `password` (string).
-   **Processing:**
    1.  Validar que todos los campos requeridos estén presentes.
    2.  Validar el formato del `email` y la longitud del `name`.
    3.  Validar que la `password` cumple con la política de seguridad (ver FR-010).
    4.  Verificar que el `email` no exista previamente en la tabla `auth.users` de Supabase.
    5.  Si la validación es exitosa, llamar a la función `supabase.auth.signUp()` para crear el nuevo usuario. El usuario se creará con el rol `authenticated`.
-   **Output:**
    -   **Success (201):** Retorna el objeto de sesión del usuario, incluyendo `access_token` y `user` (con `id`, `email`, etc.).
    -   **Error (400):** Mensaje indicando qué validación falló (ej. "El email ya está en uso", "La contraseña es demasiado corta").
    -   **Error (500):** Error del servidor si Supabase no está disponible.
-   **Validations:** El email debe ser único en el sistema.

**FR-002: El sistema debe permitir la autenticación de un usuario existente.**
-   **Relacionado a:** EPIC-BC-01, US 1.2
-   **Input:** `email` (string), `password` (string).
-   **Processing:**
    1.  Llamar a la función `supabase.auth.signInWithPassword()` con las credenciales proporcionadas.
-   **Output:**
    -   **Success (200):** Retorna el objeto de sesión del usuario.
    -   **Error (400):** Mensaje "Credenciales inválidas" si el email no existe o la contraseña es incorrecta.
-   **Validations:** Las credenciales deben coincidir con un registro activo en `auth.users`.

**FR-003: El sistema debe permitir el restablecimiento de la contraseña.**
-   **Relacionado a:** EPIC-BC-01, US 1.3
-   **Input:** `email` (string).
-   **Processing:**
    1.  Llamar a la función `supabase.auth.resetPasswordForEmail()`. Supabase se encargará de enviar un email al usuario con un enlace para restablecer la contraseña.
-   **Output:**
    -   **Success (200):** Mensaje genérico "Si existe una cuenta con este email, recibirás un enlace para restablecer tu contraseña." (para no revelar qué emails están registrados).
-   **Validations:** El email debe tener un formato válido.

**FR-004: El sistema debe permitir a un usuario ver y actualizar su perfil.**
-   **Relacionado a:** EPIC-BC-01, US 1.4
-   **Input:** `name` (string, 2-50 chars). El `userId` se obtiene del token de sesión.
-   **Processing:**
    1.  El usuario debe estar autenticado.
    2.  El frontend obtiene y muestra el nombre actual del usuario.
    3.  Al enviar el cambio, el sistema actualiza el campo `name` en la tabla `profiles` asociado al `userId`.
-   **Output:**
    -   **Success (200):** Retorna el objeto de perfil actualizado.
    -   **Error (401):** Si el usuario no está autenticado.
-   **Validations:** El `name` debe cumplir con la longitud especificada.

**FR-005: El sistema debe permitir a un usuario eliminar su cuenta.**
-   **Relacionado a:** EPIC-BC-01, US 1.5
-   **Input:** `userId` (obtenido del token de sesión).
-   **Processing:**
    1.  El usuario debe estar autenticado.
    2.  Se requiere una confirmación explícita (ej. escribir "ELIMINAR" en un campo).
    3.  Llamar a una función de servidor (Edge Function) que, con privilegios de `service_role`, elimine el registro del usuario de `auth.users` y todos sus datos asociados en cascada (ON DELETE CASCADE).
-   **Output:**
    -   **Success (204):** No Content. La sesión del usuario se invalida.
    -   **Error (401):** Si el usuario no está autenticado.
-   **Validations:** La confirmación debe ser exacta.

---

## EPIC-BC-02: Registro de Eventos Diarios

**FR-006: El sistema debe permitir el registro de una comida.**
-   **Relacionado a:** EPIC-BC-02, US 2.1, US 2.4
-   **Input:**
    -   `description` (string, 1-280 chars)
    -   `type` (enum: 'Breakfast', 'Lunch', 'Dinner', 'Snack')
    -   `occurred_at` (timestamp, opcional. Si no se provee, usar `now()`)
-   **Processing:**
    1.  El usuario debe estar autenticado. El `userId` se obtiene de la sesión.
    2.  Validar la longitud de `description` y que `type` sea uno de los valores permitidos.
    3.  Insertar un nuevo registro en la tabla `meals` con `user_id`, `description`, `type`, y `occurred_at`.
-   **Output:**
    -   **Success (201):** Retorna el objeto de la comida recién creada.
    -   **Error (400):** Si faltan campos o las validaciones fallan.
    -   **Error (401):** Si el usuario no está autenticado.
-   **Validations:** `description` y `type` son campos obligatorios.

**FR-007: El sistema debe permitir el registro de un síntoma.**
-   **Relacionado a:** EPIC-BC-02, US 2.2, US 2.4
-   **Input:**
    -   `type` (string, ej. 'Bloating', 'Heartburn', 'Headache')
    -   `intensity` (enum: 'Low', 'Medium', 'High')
    -   `occurred_at` (timestamp, opcional. Si no se provee, usar `now()`)
-   **Processing:**
    1.  El usuario debe estar autenticado.
    2.  Insertar un nuevo registro en la tabla `symptoms` con `user_id`, `type`, `intensity`, y `occurred_at`.
-   **Output:**
    -   **Success (201):** Retorna el objeto del síntoma recién creado.
    -   **Error (400):** Si faltan campos o las validaciones fallan.
-   **Validations:** `type` e `intensity` son campos obligatorios.

**FR-008: El sistema debe permitir el registro de factores de estilo de vida.**
-   **Relacionado a:** EPIC-BC-02, US 2.3, US 2.4
-   **Input:**
    -   `type` (enum: 'Stress', 'Sleep')
    -   `value` (para `Stress`, enum: 'Low', 'Medium', 'High'; para `Sleep`, float: horas de sueño)
    -   `occurred_at` (timestamp, opcional)
-   **Processing:**
    1.  El usuario debe estar autenticado.
    2.  Insertar un nuevo registro en la tabla `lifestyle_factors` con `user_id`, `type`, `value` y `occurred_at`.
-   **Output:**
    -   **Success (201):** Retorna el objeto del factor recién creado.
-   **Validations:** `type` y `value` son obligatorios y deben corresponderse.

---

## EPIC-BC-03: Dashboard y Visualización de Datos

**FR-009: El sistema debe mostrar los eventos del día en un dashboard.**
-   **Relacionado a:** EPIC-BC-03, US 3.1, US 3.2
-   **Input:** `date` (opcional, por defecto es el día actual).
-   **Processing:**
    1.  El usuario debe estar autenticado.
    2.  Realizar una consulta a la base de datos para obtener todos los registros de las tablas `meals`, `symptoms` y `lifestyle_factors` que pertenezcan al `userId` y cuya `occurred_at` esté dentro del rango de la fecha solicitada (00:00 - 23:59).
    3.  Combinar y ordenar los resultados por `occurred_at` en orden ascendente.
-   **Output:**
    -   **Success (200):** Retorna un array de objetos de eventos, cada uno con su tipo, datos y timestamp.
    -   **Error (401):** Si el usuario no está autenticado.
-   **Validations:** El usuario solo puede solicitar sus propios datos.

---

## EPIC-BC-04: Historial de Registros

**FR-010: El sistema debe mostrar una lista paginada de todos los registros.**
-   **Relacionado a:** EPIC-BC-04, US 4.1
-   **Input:** `page` (integer, opcional, por defecto 1), `limit` (integer, opcional, por defecto 20).
-   **Processing:**
    1.  El usuario debe estar autenticado.
    2.  Realizar una consulta similar a FR-009 pero sin filtro de fecha y con paginación (`OFFSET`, `LIMIT`).
    3.  Ordenar los resultados por `occurred_at` en orden descendente.
-   **Output:**
    -   **Success (200):** Retorna un objeto con `data` (el array de eventos) y `pagination` (total de páginas, página actual).
-   **Validations:** El usuario solo puede ver sus propios registros.

**FR-011: El sistema debe permitir filtrar el historial por tipo de evento.**
-   **Relacionado a:** EPIC-BC-04, US 4.2
-   **Input:** `filter_type` (enum: 'Meal', 'Symptom', 'Lifestyle', opcional).
-   **Processing:**
    1.  Añadir una cláusula `WHERE` a la consulta de FR-010 para filtrar por el tipo de evento si `filter_type` está presente.
-   **Output:**
    -   **Success (200):** Retorna la lista de eventos filtrada y paginada.
-   **Validations:** `filter_type` debe ser uno de los valores permitidos.
