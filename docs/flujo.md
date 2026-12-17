# Diagramas de flujo · Propuesta para EDEPA 10

## Ingreso
```mermaid
flowchart TD
  A[Abrir app] --> B[Escribir código personal]
  B --> C{¿Código válido?}
  C -- No --> B2[Mensaje: revisá el código] --> B
  C -- Sí --> D{Rol ligado al código}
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
