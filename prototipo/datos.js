/* Propuesta para EDEPA 10 · Datos de demostración.
 * Estructura del cronograma (días, horas, salas, códigos y títulos) tomada del programa de EDEPA 9.
 * Todas las personas (participantes, edecanes, moderación, ponentes) y todos los cupos son FICTICIOS.
 * Las coordenadas salen del croquis de EDEPA 9 y son aproximadas. */
window.EDEPA = (function () {
  const DIAS = [
    { id: 'lun', f: '2026-12-07', n: 'Lunes', c: 'Lun', d: 7, nota: 'Pre-EDEPA' },
    { id: 'mar', f: '2026-12-08', n: 'Martes', c: 'Mar', d: 8 },
    { id: 'mie', f: '2026-12-09', n: 'Miércoles', c: 'Mié', d: 9 },
    { id: 'jue', f: '2026-12-10', n: 'Jueves', c: 'Jue', d: 10 },
    { id: 'vie', f: '2026-12-11', n: 'Viernes', c: 'Vie', d: 11, nota: 'Pos-EDEPA' }
  ];

  // [día, inicio, fin, código o título, tipo, nivel, sala]  tipo: C conferencia, P ponencia, T taller, X actividad general
  const FILAS = [
    ['lun','08:00','09:00','C01','C','Todos','Auditorio D3'],
    ['lun','09:00','09:30','Refrigerio','X','','Comedor institucional'],
    ['lun','09:30','10:00','Conversatorio','X','','Auditorio D3'],
    ['lun','10:00','12:30','Proceso de inscripción','X','','C1-07'],
    ['mar','08:00','09:00','Proceso de inscripción','X','','Comedor institucional'],
    ['mar','09:00','10:00','Desayuno','X','','Comedor institucional'],
    ['mar','10:00','11:00','Inauguración','X','','Centro de las Artes'],
    ['mar','11:00','12:30','C02','C','Todos','Centro de las Artes'],
    ['mar','12:30','14:00','Almuerzo','X','',''],
    ['mar','14:00','16:00','T06','T','Primaria','C1-06'],
    ['mar','14:00','16:00','T02','T','Secundaria','B1-10'],
    ['mar','14:00','16:00','T07','T','Secundaria','B3-04'],
    ['mar','14:00','16:00','T01','T','Aplicaciones','Tierra Media (B3-10)'],
    ['mar','14:00','16:00','T11','T','Aplicaciones','Laimi B'],
    ['mie','08:00','09:00','C03','C','Todos','Auditorio D3'],
    ['mie','09:00','09:30','Refrigerio','X','','Comedor institucional'],
    ['mie','09:30','10:00','P15','P','Secundaria','D3-02'],
    ['mie','09:30','10:00','P44','P','Secundaria','D3-03'],
    ['mie','09:30','10:00','P02','P','Aplicaciones','D3-04'],
    ['mie','09:30','10:00','P08','P','Aplicaciones','D3-05'],
    ['mie','10:00','10:30','P38','P','Primaria','D3-02'],
    ['mie','10:00','10:30','P48','P','Secundaria','D3-03'],
    ['mie','10:00','10:30','P06','P','Aplicaciones','D3-04'],
    ['mie','10:00','10:30','P36','P','Aplicaciones','D3-05'],
    ['mie','10:30','11:00','P46','P','Secundaria','D3-03'],
    ['mie','10:30','11:00','P11','P','Aplicaciones','D3-04'],
    ['mie','10:30','11:00','P14','P','Aplicaciones','D3-05'],
    ['mie','10:30','11:00','P07','P','Universidad','D3-06'],
    ['mie','11:00','11:30','P51','P','Secundaria','D3-02'],
    ['mie','11:00','11:30','P03','P','Secundaria','D3-03'],
    ['mie','11:00','11:30','P13','P','Aplicaciones','D3-04'],
    ['mie','11:00','11:30','P16','P','Aplicaciones','D3-05'],
    ['mie','11:00','11:30','P09','P','Universidad','D3-06'],
    ['mie','11:30','12:00','P05','P','Secundaria','D3-03'],
    ['mie','11:30','12:00','P30','P','Aplicaciones','D3-04'],
    ['mie','11:30','12:00','P29','P','Aplicaciones','D3-05'],
    ['mie','12:00','12:30','P21','P','Secundaria','D3-03'],
    ['mie','12:00','12:30','P31','P','Aplicaciones','D3-04'],
    ['mie','12:00','12:30','P32','P','Aplicaciones','D3-05'],
    ['mie','12:30','14:00','Almuerzo','X','',''],
    ['mie','14:00','16:00','T12','T','Primaria','D3-02'],
    ['mie','14:00','16:00','T14','T','Primaria','C1-06'],
    ['mie','14:00','16:00','T09','T','Secundaria','B3-04'],
    ['mie','14:00','16:00','T16','T','Secundaria','Laimi B'],
    ['mie','14:00','16:00','T05','T','Aplicaciones','Tierra Media (B3-10)'],
    ['mie','14:00','16:00','T03','T','Universidad','B1-10'],
    ['jue','08:00','09:00','C04','C','Todos','Auditorio D3'],
    ['jue','09:00','09:30','Refrigerio','X','','Comedor institucional'],
    ['jue','09:30','10:00','P47','P','Secundaria','D3-02'],
    ['jue','09:30','10:00','P01','P','Secundaria','D3-03'],
    ['jue','09:30','10:00','P22','P','Aplicaciones','D3-04'],
    ['jue','09:30','10:00','P20','P','Aplicaciones','D3-05'],
    ['jue','09:30','10:00','P17','P','Universidad','D3-06'],
    ['jue','10:00','10:30','P45','P','Secundaria','D3-02'],
    ['jue','10:00','10:30','P12','P','Secundaria','D3-03'],
    ['jue','10:00','10:30','P25','P','Aplicaciones','D3-04'],
    ['jue','10:00','10:30','P35','P','Aplicaciones','D3-05'],
    ['jue','10:00','10:30','P18','P','Universidad','D3-06'],
    ['jue','10:30','11:00','P49','P','Secundaria','D3-02'],
    ['jue','10:30','11:00','P27','P','Secundaria','D3-03'],
    ['jue','10:30','11:00','P23','P','Aplicaciones','D3-04'],
    ['jue','10:30','11:00','P41','P','Aplicaciones','D3-05'],
    ['jue','10:30','11:00','P39','P','Universidad','D3-06'],
    ['jue','11:00','11:30','P50','P','Secundaria','D3-02'],
    ['jue','11:00','11:30','P10','P','Secundaria','D3-03'],
    ['jue','11:00','11:30','P24','P','Aplicaciones','D3-04'],
    ['jue','11:00','11:30','P42','P','Aplicaciones','D3-05'],
    ['jue','11:00','11:30','P40','P','Universidad','D3-06'],
    ['jue','11:30','12:00','P28','P','Universidad','D3-02'],
    ['jue','11:30','12:00','P19','P','Secundaria','D3-03'],
    ['jue','11:30','12:00','P26','P','Aplicaciones','D3-04'],
    ['jue','11:30','12:00','P43','P','Aplicaciones','D3-05'],
    ['jue','12:00','12:30','Fotografía grupal','X','','Explanada D3'],
    ['jue','12:30','14:00','Almuerzo','X','',''],
    ['jue','14:00','16:00','T04','T','Primaria','D3-03'],
    ['jue','14:00','16:00','T10','T','Secundaria','Laimi B'],
    ['jue','14:00','16:00','T13','T','Aplicaciones','B1-10'],
    ['jue','14:00','16:00','T15','T','Aplicaciones','Tierra Media (B3-10)'],
    ['jue','16:00','16:30','Entrega de certificados y refrigerio','X','','Comedor institucional'],
    ['vie','08:00','09:00','C05','C','Todos','Auditorio D3'],
    ['vie','09:00','09:30','Refrigerio','X','','Comedor institucional'],
    ['vie','09:30','10:00','Conversatorio','X','','Auditorio D3']
  ];

  const TIT = {
    C01: 'Actitudes de los profesores de los primeros años de enseñanza hacia la estadística: el caso portugués',
    C02: 'Probabilidad en movimiento: estrategias activas para formar mentes críticas',
    C03: 'La visualización en la enseñanza de conceptos estadísticos',
    C04: 'La recolección de datos y la experimentación: dos actividades imprescindibles en la enseñanza de la estadística y la probabilidad',
    C05: 'Funciones ejecutivas en acción: potenciando el aprendizaje de la estadística',
    P01: 'Análisis de ítems de estadística y probabilidad en pruebas estandarizadas 2024-2025',
    P02: 'Construcción progresiva del significado de modelo probabilístico mediante experimentación',
    P03: 'Influencia del contexto en la toma de decisiones ante riesgo o incertidumbre',
    P05: 'Sistematización de una propuesta pedagógica por estaciones para la enseñanza de la estadística',
    P06: 'El valor de las decisiones aleatorias en la convergencia de algoritmos de optimización',
    P07: 'De la evaluación tradicional a la parametrización automática con Python e IA',
    P08: 'Validación psicométrica de un índice compuesto formativo: modelo ISIA',
    P09: 'Evaluación diagnóstica en matemática universitaria: relaciones y álgebra',
    P10: 'Descubriendo la variabilidad: una propuesta didáctica basada en el modelo SRLE',
    P11: 'Potencia estadística, tamaño muestral y ensayos clínicos con Shiny/R',
    P12: 'Historias que cuentan los datos: estadística en noveno año con IA y TPACK',
    P13: 'Modelación de ruido gaussiano en imágenes y su reducción con métodos tensoriales',
    P14: 'Historietas, caricaturas y educación estadística: una revisión sistemática',
    P15: 'La feria probabilística: experiencias lúdicas para comprender el azar',
    P16: 'Secuencia Fedathi en la formación continua de docentes en probabilidad y estadística',
    P17: 'Comprensión de lectura de gráficos en un grupo de estadística',
    P18: 'Integración de TIC e IA generativa en la enseñanza de la estadística para ciencias sociales',
    P19: 'Alfabetización estadística en primero medio desde una perspectiva de género',
    P20: 'Diseño de muestreo y estimación en áreas pequeñas',
    P21: 'Entre el azar y la decisión: pensamiento probabilístico en secundaria nocturna',
    P22: 'Análisis estructural, demanda y precios con matrices insumo-producto y Python',
    P23: 'Herramientas digitales para el análisis exploratorio de datos circulares',
    P24: 'Triangulación de datos para la localización de colmenas',
    P25: 'Una experiencia convergente en el análisis de datos reales',
    P26: 'Pensamiento crítico mediante la estadística cívica',
    P27: 'Aprendizaje activo para habilidades estadísticas en décimo año',
    P28: 'Aula invertida para enseñar medidas de tendencia central',
    P29: 'Estadística inferencial en investigación psicológica',
    P30: 'Tipologías de riesgo institucional como recurso para enseñar métodos multivariados',
    P31: 'Restricciones de estacionariedad en optimización bayesiana de estrategias de cointegración',
    P32: 'Trayectoria hipotética de aprendizaje para introducir las pruebas de hipótesis',
    P35: 'Evaluación del razonamiento estadístico situado en ciencias de la salud',
    P36: 'Modelación geoestadística espaciotemporal de precipitación acumulada',
    P38: 'Un libro gratuito para enseñar probabilidad en sexto año de primaria',
    P39: 'Relación entre varias distribuciones de probabilidad',
    P40: 'Actividades para aprender estadística inferencial en la universidad',
    P41: 'Más allá de lo cualitativo y cuantitativo: cinco niveles para clasificar variables',
    P42: 'Conversatorio: estadística robusta en la exploración y descripción de datos',
    P43: 'Visualización estadística para decidir en la prevención del cáncer',
    P44: 'Errores conceptuales sobre el promedio en décimo año',
    P45: 'De los datos a la comprensión crítica con medidas de resumen',
    P46: '¡Tic-tac, mente en acción!',
    P47: 'Abriendo sobres de cartas coleccionables para aprender probabilidad',
    P48: 'Primeros pasos para la alfabetización estadística en secundaria',
    P49: 'El peso de los bolsos como estrategia para enseñar variabilidad',
    P50: 'De la caja al concepto: unión de eventos y complemento en probabilidad',
    P51: 'Actitud hacia la estadística de docentes de secundaria',
    T01: 'La distribución hipergeométrica en el control de calidad',
    T02: 'Probabilidad y GeoGebra',
    T03: 'Profundizando en el teorema central del límite con Excel, RStudio e IA',
    T04: 'La bolsa mágica: probabilidad en primer ciclo con material concreto',
    T05: 'Generación parametrizada de ejercicios de estadística y probabilidad',
    T06: 'La aventura de los datos: enseñar estadística en la era digital',
    T07: 'De los datos a las decisiones: IA y calculadoras en línea para la estadística',
    T09: 'Recursos digitales con IA para problemas de olimpiada en probabilidad',
    T10: 'Cursos virtuales de estadística para secundaria con IA',
    T11: 'Análisis descriptivo de datos ómicos con RStudio',
    T12: 'Correr, contar y predecir: cuentos activos para enseñar probabilidad',
    T13: 'Diagramas de caja con geometría dinámica',
    T14: 'Programación educativa: introducción a Scratch',
    T15: 'Modelos de detección de anomalías aplicados a la auditoría',
    T16: 'Secuencias didácticas y neuroplasticidad en la enseñanza de la estadística'
  };

  // Nombres FICTICIOS (no corresponden a personas reales del evento)
  const NOM = ['Ana','Bruno','Carla','Daniel','Elena','Fabián','Gabriela','Héctor','Irene','Joaquín','Karla','Lucía','Mario','Natalia','Óscar','Paula','Raúl','Sara','Tomás','Valeria','Andrés','Beatriz','César','Diana'];
  const APE = ['Mora','Rojas','Vargas','Jiménez','Castro','Solano','Araya','Quesada','Brenes','Chaves','Calderón','Salas','Navarro','Villalobos','Campos','Sibaja'];
  const EDECANES = ['Carla Mora','Bruno Rojas','Elena Vargas','Daniel Castro','Irene Solano','Joaquín Araya','Paula Brenes','Tomás Chaves'];
  const SALA_EDECAN = {
    'Auditorio D3':'Bruno Rojas','Centro de las Artes':'Bruno Rojas','D3-02':'Carla Mora','D3-03':'Elena Vargas',
    'D3-04':'Daniel Castro','D3-05':'Irene Solano','D3-06':'Joaquín Araya','C1-06':'Carla Mora','B1-10':'Paula Brenes',
    'B3-04':'Tomás Chaves','Tierra Media (B3-10)':'Daniel Castro','Laimi B':'Irene Solano'
  };

  function h(s) { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) % 9973; return x; }

  const SES = FILAS.map(([dia, ini, fin, cod, t, niv, sala]) => {
    const g = t !== 'X';
    const cupo = !g ? 0 : t === 'C' ? (sala === 'Centro de las Artes' ? 300 : 150) : t === 'T' ? 25 : 40;
    let ins = g ? Math.round(cupo * (0.35 + (h(cod) % 60) / 100)) : 0;
    if (cod === 'T02' || cod === 'T05') ins = cupo;           // talleres llenos (ficticio)
    if (cod === 'P47' || cod === 'T13') ins = cupo - 1;       // casi llenos (ficticio)
    const a = h(cod + 'x');
    return {
      id: g ? cod : dia + ini + cod, dia, ini, fin, cod: g ? cod : '', tipo: t, nivel: niv, sala,
      tit: g ? TIT[cod] : cod, cupo, ins,
      ponente: g ? NOM[a % NOM.length] + ' ' + APE[(a >> 2) % APE.length] + ' ' + APE[(a >> 4) % APE.length] : '',
      modera: g ? NOM[(a + 5) % NOM.length] + ' ' + APE[(a + 3) % APE.length] : '',
      edecan: g ? (SALA_EDECAN[sala] || '') : '',
      virtual: t === 'C'
    };
  });

  const PART = Array.from({ length: 96 }, (_, i) => ({
    id: 'P-' + String(1001 + i),
    nombre: NOM[(i * 7) % NOM.length] + ' ' + APE[(i * 5) % APE.length] + ' ' + APE[(i * 11 + 3) % APE.length]
  }));

  // Lugares del croquis de EDEPA 9 (posición en el plano y GPS aproximado)
  const LUGARES = [
    { id: 'd3', n: 'Edificio D3 (aulas centrales)', c: 'D3', x: 673, y: 644, w: 54, h: 31, lat: 9.855532, lng: -83.911351, salas: ['Auditorio D3','D3-02','D3-03','D3-04','D3-05','D3-06'] },
    { id: 'expl', n: 'Explanada D3', c: 'Explanada', ap: 1, x: 668, y: 672, w: 34, h: 12, lat: 9.855354, lng: -83.911384, salas: ['Explanada D3'], plaza: 1 },
    { id: 'artes', n: 'Centro de las Artes (E-8)', c: 'Artes (E-8)', x: 638, y: 343, w: 50, h: 41, lat: 9.857449, lng: -83.911578, salas: ['Centro de las Artes'] },
    { id: 'rest', n: 'Restaurante / Comedor (C-10)', c: 'Comedor (C-10)', x: 442, y: 662, w: 78, h: 51, lat: 9.855417, lng: -83.912844, salas: ['Comedor institucional'] },
    { id: 'c1', n: 'Edificio C1', c: 'C1', ap: 1, x: 396, y: 624, w: 54, h: 19, lat: 9.855659, lng: -83.913142, salas: ['C1-06','C1-07'] },
    { id: 'b1', n: 'Edificio B1', c: 'B1', ap: 1, x: 473, y: 585, w: 51, h: 17, lat: 9.855908, lng: -83.912644, salas: ['B1-10'] },
    { id: 'b3', n: 'Edificio B3', c: 'B3', ap: 1, x: 477, y: 523, w: 51, h: 20, lat: 9.856302, lng: -83.912618, salas: ['B3-04','Tierra Media (B3-10)'] },
    { id: 'laimi', n: 'Laimi (C-9)', c: 'Laimi (C-9)', ap: 1, x: 373, y: 660, w: 34, h: 17, lat: 9.85543, lng: -83.91329, salas: ['Laimi B'] },
    { id: 'a4', n: 'A-4 Esc. Matemática', c: 'A-4', x: 392, y: 557, w: 37, h: 56 },
    { id: 'b2', n: 'B-2', c: 'B-2', x: 477, y: 553, w: 51, h: 17 },
    { id: 'b4', n: 'B-4', c: 'B-4', x: 564, y: 573, w: 68, h: 23 },
    { id: 'b6', n: 'B-6', c: 'B-6', x: 594, y: 484, w: 95, h: 34 },
    { id: 'bib', n: 'Biblioteca (C-3)', c: 'Biblioteca', x: 481, y: 744, w: 68, h: 58, lat: 9.854895, lng: -83.912592 },
    { id: 'd2', n: 'D-2 TEC Digital', c: 'D-2', x: 595, y: 629, w: 51, h: 17 },
    { id: 'd4', n: 'D-4', c: 'D-4', x: 734, y: 654, w: 44, h: 41 }
  ];

  // Servicios: estructura de ejemplo. NINGUNO está verificado todavía.
  const SERVICIOS = [
    { cat: 'Comida', n: 'Comedor institucional', d: 'En el campus · refrigerios del evento', m: 120, ok: false },
    { cat: 'Comida', n: 'Soda del campus (ejemplo)', d: 'Horario por confirmar', m: 260, ok: false },
    { cat: 'Cajeros', n: 'Cajero automático (ejemplo)', d: 'Banco y ubicación por confirmar', m: 350, ok: false },
    { cat: 'Farmacias', n: 'Farmacia cercana (ejemplo)', d: 'Nombre, dirección y horario por confirmar', m: 900, ok: false },
    { cat: 'Buses', n: 'Parada de bus (ejemplo)', d: 'Rutas y horarios por confirmar', m: 450, ok: false }
  ];

  const CODIGOS = [
    { c: 'P-4821-DEMO', rol: 'participante', nombre: 'Lucía Campos Salas', pid: 'P-1042' },
    { c: 'E-1307-DEMO', rol: 'edecan', nombre: 'Carla Mora', pid: 'E-2001' },
    { c: 'O-5520-DEMO', rol: 'organizador', nombre: 'Mario Quesada', pid: 'O-3001' },
    { c: 'A-9001-DEMO', rol: 'admin', nombre: 'Sara Navarro', pid: 'A-4001' }
  ];

  return { DIAS, SES, PART, LUGARES, SERVICIOS, CODIGOS, EDECANES };
})();
