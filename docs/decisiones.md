# Decisiones y pendientes · Propuesta para EDEPA 10

## Acceso por rol
Lo que un rol no puede usar **no aparece**: ni en la barra, ni en «Más», ni en el panel de revisión. Si alguien escribe a mano la dirección de una pantalla ajena, la app lo devuelve a su inicio sin mostrar nada. Las acciones ajenas se ignoran en silencio.

| Pantalla | Participante | Edecán | Organización | Admin |
|---|:-:|:-:|:-:|:-:|
| Cronograma, Agenda, Mi QR, Mapa, Cerca | ✅ | ✅ | ✅ | ✅ |
| Ahora, Asistencia | — | ✅ (solo sus salas) | ✅ | ✅ |
| Exportar CSV | — | — | ✅ | ✅ |
| Códigos y roles | — | — | — | ✅ |

- La barra inferior muestra hasta 5 secciones; el resto va en «Más».
- El rol va ligado al código y no se cambia desde la app.
- En la etapa 3 las reglas de Firebase repiten este mismo bloqueo en el servidor.
- El panel lateral de revisión existe solo en el prototipo.

## Datos de cada persona
- Se entra **siempre con el código**; la identificación es un dato, nunca una contraseña.
- Administración crea a la persona: rol y, si los tiene, tipo de identificación (cédula de Costa Rica, DIMEX o pasaporte), número, nombre, apellidos y nacionalidad.
- La primera vez que la persona entra ve «Confirmá tus datos»: corrige lo que esté mal y completa lo que falte. Hasta confirmar no ve el resto de la app. Si administración no cargó nada, la persona lo llena todo.
- Validaciones: cédula CR de 9 dígitos (se guarda como 1-0234-0567), DIMEX de 11 o 12 dígitos, pasaporte de 5 a 20 letras o números; no se repite una identificación.
- La identificación solo la ven la persona y administración, y en la tabla de códigos sale enmascarada (•••• 0567). No va en los CSV.
- En la etapa 3 estos datos viven en Firestore con reglas: cada persona lee y edita solo los suyos; administración, todos. Nunca en el repositorio.

## Exportar
- CSV del día completo o **de un solo participante** (búsqueda por nombre o número): sesión, día, horario, sala, estado (presente, ausente, pendiente), método y hora. Sirve para constancias y reclamos.

## Sesiones seguidas en la misma sala
- Para no interrumpir: si alguien estuvo presente en una sesión y la siguiente en la misma sala empieza en 10 minutos o menos, a los 3 minutos le llega «¿Seguís en la sala?».
- Confirma con un **código de sala** de 4 dígitos que se proyecta o dice quien modera al empezar; así no sirve confirmar desde afuera.
- Queda presente con el método «continuidad». El edecán ve cuántas personas confirmaron y en la puerta registra solo a quien llega.
