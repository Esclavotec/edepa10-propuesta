# Propuesta para EDEPA 10 · App del congreso (PWA)

> **Propuesta para EDEPA 10.** Logo provisional. Todos los participantes, códigos y cupos son **ficticios**.

Basada en el cronograma y los croquis de EDEPA 9 (los originales no se modificaron).

## Etapas
1. **Diseño de pantallas** — prototipo navegable en `prototipo/` (abrí `prototipo/index.html`). ← *en revisión*
2. Demo funcionando (Vite + TypeScript + PWA) con datos ficticios y pruebas (cupo, choques, asistencia, roles).
3. Firebase (plan gratuito Spark) en un proyecto nuevo, con reglas de seguridad por rol.
4. Publicación (Firebase Hosting) y avisos con la web cerrada (FCM enviado desde GitHub Actions).
5. App para Android y iPhone (Capacitor).

## Códigos de demostración
| Código | Rol |
|---|---|
| `P-4821-DEMO` | Participante |
| `E-1307-DEMO` | Edecán |
| `O-5520-DEMO` | Organización |
| `A-9001-DEMO` | Administración |

## Reglas del repo
- No se suben claves, cuentas de servicio ni datos personales reales.
- Las credenciales de Firebase y FCM van en secretos de GitHub, nunca en el código.

Ver [`docs/flujo.md`](docs/flujo.md) para los diagramas de flujo y [`docs/decisiones.md`](docs/decisiones.md) para decisiones pendientes. La revisión de errores y seguridad está en [`docs/revision-seguridad.md`](docs/revision-seguridad.md).
