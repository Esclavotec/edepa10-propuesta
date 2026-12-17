# Diagramas de flujo · Propuesta para EDEPA 10

## Ingreso
```mermaid
flowchart TD
  A[Abrir app] --> B[Escribir código personal]
  B --> C{¿Código válido?}
  C -- No --> B2[Mensaje: revisá el código] --> B
  C -- Sí --> F{¿Primera vez con datos cargados?}
  F -- Sí --> F2[Confirmar o corregir identificación, nombre, apellidos y nacionalidad] --> D
  F -- No --> D{Rol ligado al código}
  D -- Participante --> P[Cronograma · Agenda · Mapa · QR]
  D -- Edecán --> E[Ahora · Asistencia de sus salas]
  D -- Organización --> O[Ahora · Asistencia · Exportar]
  D -- Administración --> AD[Todo + gestión de códigos]
```

## Inscripción a una ponencia
```mermaid
flowchart TD
  A[Tocar sesión] --> B{¿Ya inscrito?}
  B -- Sí --> X[Opción: cancelar]
  B -- No --> C{¿Choque de horario?}
  C -- Sí --> C2[Aviso: ya estás en otra sesión] --> C3{¿Cambiarse?}
  C3 -- No --> FIN[Cerrar]
  C3 -- Sí --> D
  C -- No --> D{¿Quedan cupos?}
  D -- No --> W[Lista de espera]
  D -- Sí --> T[Transacción: cupo -1 y registro] --> OK[Inscrito · aviso programado]
```

## Asistencia
```mermaid
flowchart TD
  A[Edecán elige sesión] --> B{Modo}
  B -- Escanear --> Q[Leer QR del participante]
  B -- Lista --> L[Buscar por nombre]
  B -- Virtual --> V[Participante escribe código que cambia cada 30 s]
  Q --> R{¿Hay internet?}
  L --> R
  R -- No --> COLA[Guardar en cola local] --> SYNC[Sincronizar al volver la conexión]
  R -- Sí --> G[Registrar asistencia]
  V --> VC{¿Código vigente?}
  VC -- Sí --> G
  VC -- No --> VE[Código vencido]
  G --> CSV[Exportar CSV]
```

## Asistencia sin entrar a la sala (sesiones seguidas)
```mermaid
flowchart TD
  A[Participante presente en la sesión A] --> B{¿La siguiente en la MISMA sala empieza en 10 min o menos?}
  B -- No --> Z[Nada: el edecán registra en la puerta de la próxima]
  B -- Sí --> C[A los 3 min de empezar B llega «¿Seguís en la sala?»]
  C -- No, me fui --> Z
  C -- Sí --> D[Escribe el código de sala de 4 dígitos que está en la pantalla o dice quien modera]
  D --> E{¿Código correcto?}
  E -- No --> D
  E -- Sí --> F[Presente en B con método «continuidad»; si no estaba inscrito y hay cupo, queda inscrito]
  F --> G[El edecán ve cuántos confirmaron sin entrar]
```
