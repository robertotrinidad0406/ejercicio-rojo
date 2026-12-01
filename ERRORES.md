# Errores encontrados y correcciones

1. **`main.ts` — opción mal escrita (configuración):** `whitelistt` no existe en `ValidationPipe`. Se cambió por `whitelist`, que elimina propiedades no aceptadas por los DTO.
2. **`prisma.module.ts` — ruta de importación incorrecta (sintaxis/ruta):** se importaba `prisma.sevice.js` en vez de `prisma.service.js`.
3. **`users.service.ts` — operación no esperada (asíncrona):** `bcrypt.hash` devuelve una promesa. Se agregó `await` antes de guardar la contraseña.
4. **`matriculas.service.ts` — método de Prisma mal escrito (API):** `findUniqe` no existe; se corrigió a `findUnique`.
5. **`create-user.dto.ts` — longitud mínima incorrecta (validación):** exigía 60 caracteres para una contraseña normal. Se estableció un mínimo razonable de 8 caracteres.
6. **`matriculas.service.ts` — filtro incorrecto (lógica):** `findMine` buscaba por el id de la matrícula. Ahora filtra por `userId`.
7. **`cursos.controller.ts` — parámetro sin conversión (tipo/ruta):** `GET /cursos/:id` recibía texto en vez de número. Ahora usa `ParseIntPipe`.
8. **`matriculas.controller.ts` — ruta administrativa sin roles (autorización):** `GET /matriculas` tenía `RolesGuard`, pero faltaba `@Roles('ADMIN')`. Se agregó.
9. **`auth.controller.ts` — código HTTP incorrecto (contrato HTTP):** `POST /auth/login` usaba el estado 201 por defecto. Ahora devuelve 200 OK mediante `@HttpCode`.
10. **`matriculas.service.ts` — descuento de cupos sin control (lógica):** aprobar podía descontar cupos varias veces o dejar cupos negativos. Ahora se hace dentro de una transacción, solo al pasar de pendiente a aprobada y únicamente si existen cupos.
