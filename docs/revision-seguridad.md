# Revisión de errores y seguridad — Propuesta para EDEPA 10

Fecha: 17 de diciembre de 2026. Revisión del prototipo y del diseño de las etapas 3 a 5. Todo se probó con datos ficticios.

## Lo que pasó bien
- Código malicioso en nombre, apellidos, nacionalidad o búsquedas (por ejemplo `<img onerror=…>`): se muestra como texto y no se ejecuta.
- Un participante que fuerza acciones del equipo (marcar asistencia, exportar, crear códigos): se ignoran.
- Inscribirse a la fuerza en una sesión llena o que choca con otra: se bloquea.
- Entrar a pantallas de otro rol escribiendo la dirección: vuelve a su inicio.

## A. Errores encontrados en el prototipo
| # | Problema | Cómo se reproduce | Gravedad |
|---|---|---|---|
| A1 | Se puede inscribir en una sesión **ya terminada** | El botón no aparece, pero la acción no lo revisa | Media |
| A2 | **Inscripción duplicada**: la misma sesión queda 2 o 3 veces en la agenda | Tocar «Inscribirme» varias veces seguidas | Media |
| A3 | La lista de espera también se duplica | Tocar «Unirme a la lista de espera» dos veces | Baja |
| A4 | «¿Seguís en la sala?» acepta la confirmación aunque la persona **no estuvo** en la sesión anterior | Solo se revisa el código de sala | Alta |
| A5 | El CSV de una persona creada por administración sale **sin nombre** | Crear a alguien, darle asistencia y exportar | Media |
| A6 | Los códigos nuevos usan 4 dígitos al azar **sin revisar si ya existen** | Dos personas pueden recibir el mismo código | Media |
| A7 | Una dirección inexistente (`#algo`) con la sesión abierta muestra la pantalla de ingreso sin cerrar la sesión | Escribir `#algo` en la dirección | Baja |
| A8 | Al «Probar» a otra persona se ve la agenda de la anterior | Solo pasa en el prototipo, que guarda todo junto | Baja |

## B. Riesgos de seguridad para la app real
| # | Riesgo | Qué puede pasar | Cómo evitarlo | Gravedad |
|---|---|---|---|---|
| B1 | **Códigos adivinables** (`P-4821`: 10 000 combinaciones) | Un programa los prueba todos en minutos y entra como otra persona, incluso como admin | Códigos de 10 a 12 caracteres al azar sin letras confusas (0/O, 1/I), límite de intentos y App Check | Crítica |
| B2 | **Todo se controla en el teléfono** (cupo, choques, rol, sesiones terminadas) | Alguien con conocimientos escribe directo en la base de datos | Reglas de Firestore que repitan cada control: rol leído de un documento que solo admin edita; el edecán solo marca en sus sesiones; inscripción en transacción con contador; nada en sesiones terminadas; id `persona_sesión` para que no se duplique; choques con un documento de franjas por persona | Alta |
| B3 | **QR falsificable o prestado** | Captura del QR de un amigo para marcarlo presente sin que vaya | QR firmado con clave privada y verificable sin internet con la pública, que cambie cada 30 s y muestre el nombre al edecán para comparar; una marca por sesión | Alta |
| B4 | **Código virtual y código de sala calculables** (la fórmula está en la app que todos descargan) | Marcar asistencia sin estar | El teléfono del equipo genera un número al azar y lo guarda en un documento que solo el equipo lee; la regla lo compara | Alta |
| B5 | El código de sala se puede pasar por WhatsApp | Confirmar «sigo en la sala» desde afuera | Preguntar solo a quien tiene marca en la sesión anterior de esa sala, ventana de 10 minutos, código distinto por sesión y el edecán compara con un conteo desde la puerta | Media |
| B6 | **Datos personales (cédula)**: Ley 8968 de Costa Rica | Problema legal si no hay consentimiento ni aviso | Casilla de consentimiento en «Confirmá tus datos», aviso de privacidad (para qué se usa y quién lo ve), derecho a corregir y borrar, y borrado de cédulas al cerrar las constancias. Validarlo con la parte legal de la organización | Alta |
| B7 | **Fórmulas en el CSV** | Un nombre que empieza con `=`, `+`, `-` o `@` se ejecuta como fórmula al abrir en Excel (por ejemplo, un enlace malicioso) | Anteponer `'` a esos valores al exportar | Media |
| B8 | La hora de las marcas sin internet la pone el teléfono | Se puede cambiar la hora del teléfono | Hora del servidor al sincronizar y la del teléfono aparte | Media |
| B9 | Datos guardados en teléfonos del equipo | Un teléfono prestado o perdido deja nombres de inscritos | Sin cédulas en el teléfono; «Salir» borra los datos guardados; cada edecán solo baja sus salas | Media |
| B10 | **Límites del plan gratuito** (Spark: 50 000 lecturas y 20 000 escrituras por día) | La app deja de funcionar a media mañana del congreso | El cronograma va dentro de la app y no en la base de datos; datos en vivo solo en pantallas del equipo; prueba de carga antes | Alta |
| B11 | La clave del robot de avisos (GitHub Actions) | Si se filtra, se pueden mandar avisos falsos | Permiso mínimo (solo mensajería), guardada como secreto de GitHub, rotarla y no imprimirla en registros | Media |
| B12 | Un código de admin filtrado da control total | Crear códigos, ver cédulas, exportar | Código largo, segundo paso por correo para admin y registro de quién hizo cada cambio | Media |
| B13 | Sin cabeceras de seguridad en el hosting | Más fácil inyectar contenido externo | Content-Security-Policy y otras cabeceras en `firebase.json` | Baja |
| B14 | Repositorio público | Hoy no hay claves ni datos reales (revisado). La configuración web de Firebase no es secreta, pero queda a la vista | Reglas estrictas y la clave web restringida al dominio | Baja |

## Prioridad sugerida
1. Antes de la etapa 3: B1, B2, B4, B6 y B10.
2. Corregir en el prototipo: A1, A2, A4, A5, A6 y B7.
3. Antes de publicar (etapa 4): B3, B5, B8, B9, B11, B12 y B13.
