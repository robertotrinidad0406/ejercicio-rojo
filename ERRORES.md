# Errores encontrados y correcciones

1. `main.ts`: opción mal escrita, cambie por `whitelist`
2. `prisma.module.ts`: ruta de importación incorrecta: estaba `prisma.sevice.js` en vez de `prisma.service.js`.
3. `users.service.ts`: operación no esperada: tenia que agregar await
4. `matriculas.service.ts`: `findUniqe` se corrigió a `findUnique`.
5. `create-user.dto.ts`: la contraseña seria muy larga ya que tenia 60 la cambie a 8
6. `matriculas.service.ts`: `findMine` buscaba por el id de la matrícula. Ahora filtra por `userId`.
7. `cursos.controller.ts`: parámetro sin conversión (tipo/ruta):** `GET /cursos/:id` recibía texto en vez de número. Ahora usa `ParseIntPipe`.
8. `matriculas.controller.ts` — ruta administrativa no tenia roles de autorización `GET /matriculas` tenía `RolesGuard`, pero faltaba `@Roles('ADMIN')`
9. `auth.controller.ts`: código HTTP incorrecto `POST /auth/login` usaba el estado 201 por defecto. Ahora da 200 OK gracias a `@HttpCode`.
10. `matriculas.service.ts`: descuento de cupos sin control ya que podia aprobar y podía descontar cupos varias veces o dejar cupos negativos. Ahora se hace dentro de una transacción, solo al pasar de pendiente a aprobada y únicamente si existen cupos.
