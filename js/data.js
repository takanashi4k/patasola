// ============================================================================
// DATA.JS — Datos estructurados del proyecto "Patasola: El Inicio de la Leyenda (Kienan)"
// Autor: Diego Fernando Aroca Romero | UNAD - Proyecto de Ingeniería I - TIC
// ============================================================================

const PROJECT_DATA = {
  itchioUrl: "https://hitamuki.itch.io/kienan-tarea-4",
  youtubeUrl: "https://youtu.be/x7iZFuUBS88",

  // Capítulos del Catálogo Digital (Libro de producción.pdf — 19 páginas reales)
  catalogChapters: [
    { id: "portada", label: "Portada", startPage: 1 },
    { id: "alcance", label: "Ficha y Alcance", startPage: 2 },
    { id: "contexto", label: "Contexto y Ética", startPage: 5 },
    { id: "guion", label: "Sinopsis y Guion", startPage: 7 },
    { id: "storyboard", label: "Storyboard", startPage: 10 },
    { id: "moodboard", label: "Moodboard", startPage: 13 },
    { id: "concept", label: "Concept Art", startPage: 14 },
    { id: "referencias", label: "Referencias", startPage: 18 }
  ],

  // Las 19 páginas exactas renderizadas de Libro de producción.pdf
  catalogPages: [
    { num: 1, chapter: "portada", category: "Portada Oficial", title: "Patasola: El inicio de la leyenda", img: "assets/img/catalogo/pagina-01.webp", summary: "Portada oficial del Libro de Producción protagonizada por Kienan en el bosque nocturno." },
    { num: 2, chapter: "alcance", category: "Ficha Técnica", title: "Especificaciones generales del videojuego", img: "assets/img/catalogo/pagina-02.webp", summary: "Título, motor Unity, cámara en tercera persona, controles, escenario rural nocturno y objetivo de supervivencia." },
    { num: 3, chapter: "alcance", category: "Alcance del Juego", title: "Delimitación mecánica y gráfica", img: "assets/img/catalogo/pagina-03.webp", summary: "Escenario acotado estilo Low Poly, una protagonista jugable, un modelo enemigo básico y oleadas progresivas." },
    { num: 4, chapter: "alcance", category: "Alcance del Juego", title: "Gestión de recursos y licencias", img: "assets/img/catalogo/pagina-04.webp", summary: "Elaboración propia apoyada con inteligencia artificial y bibliotecas gratuitas verificadas y acreditadas." },
    { num: 5, chapter: "contexto", category: "Marco Contextual", title: "Pérdida de la memoria oral del territorio", img: "assets/img/catalogo/pagina-05.webp", summary: "Impacto de la migración juvenil y el fallecimiento de los sabedores mayores sobre las historias contadas junto al fogón." },
    { num: 6, chapter: "contexto", category: "Marco Ético", title: "Adaptación creativa responsable", img: "assets/img/catalogo/pagina-06.webp", summary: "Reinterpretación respetuosa del mito de la Patasola hacia el género de supervivencia sin pretender ser versión única." },
    { num: 7, chapter: "guion", category: "Sinopsis", title: "El juicio y la huida de Kienan", img: "assets/img/catalogo/pagina-07.webp", summary: "Condena injusta por la muerte del Cacique, escape nocturno al bosque de niebla y hallazgo de la escopeta en la palma de cuesco." },
    { num: 8, chapter: "guion", category: "Guion Literario (I)", title: "La aldea indígena y el palo de mango", img: "assets/img/catalogo/pagina-08.webp", summary: "Secuencia diurna: hallazgo del Cacique sin vida, aviso al anciano Raúl y sentencia pública ante la comunidad." },
    { num: 9, chapter: "guion", category: "Guion Literario (II)", title: "La celda de madera y el bosque de niebla", img: "assets/img/catalogo/pagina-09.webp", summary: "Secuencia nocturna: barrote flojo, huida entre la niebla, escopeta oxidada y emboscada en el claro." },
    { num: 10, chapter: "storyboard", category: "Storyboard (I)", title: "Lámina 1 — El crimen y la condena", img: "assets/img/catalogo/pagina-10.webp", summary: "Primeras cuatro viñetas ilustradas de la historieta introductoria en la aldea." },
    { num: 11, chapter: "storyboard", category: "Storyboard (II)", title: "Lámina 2 — Escape y palma de cuesco", img: "assets/img/catalogo/pagina-11.webp", summary: "Cuatro viñetas nocturnas que narran la fuga de la celda y la persecución en el bosque." },
    { num: 12, chapter: "storyboard", category: "Storyboard (III)", title: "Lámina 3 — Concepto de cámara y HUD", img: "assets/img/catalogo/pagina-12.webp", summary: "Previsualización del enfrentamiento en tercera persona con radar, indicador de cartuchos y barra de vida." },
    { num: 13, chapter: "moodboard", category: "Moodboard", title: "Estética PS2 y texturas del territorio", img: "assets/img/catalogo/pagina-13.webp", summary: "Comparativa entre paisajes reales, palma de cuesco, texturas orgánicas locales y su traducción gráfica estilo PS2." },
    { num: 14, chapter: "concept", category: "Concept Art", title: "Ficha de personaje — Kienan (27 años)", img: "assets/img/catalogo/pagina-14.webp", summary: "Vistas ortogonales frontal y lateral de la protagonista jugable junto a su lista de animaciones." },
    { num: 15, chapter: "concept", category: "Concept Art", title: "Ficha de enemigo — Anacleto (55 años)", img: "assets/img/catalogo/pagina-15.webp", summary: "Diseño frontal y lateral del poblador perseguidor controlado por inteligencia artificial." },
    { num: 16, chapter: "concept", category: "Concept Art", title: "Ficha de arma — Escopeta oxidada", img: "assets/img/catalogo/pagina-16.webp", summary: "Detalle superior y lateral del arma de doble cañón con madera gastada y metal envejecido." },
    { num: 17, chapter: "concept", category: "Concept Art", title: "Ficha de entorno — Paisaje rural nocturno", img: "assets/img/catalogo/pagina-17.webp", summary: "Atmósfera de claro nocturno con niebla densa y diseño sonoro hostil tipo ASMR." },
    { num: 18, chapter: "referencias", category: "Referencia Visual (I)", title: "Inspiración mecánica y bosque seco", img: "assets/img/catalogo/pagina-18.webp", summary: "Referente de supervivencia por rondas estilo Call of Duty Zombies articulado con el bosque seco local." },
    { num: 19, chapter: "referencias", category: "Referencia Visual (II)", title: "Entorno natural y simplicidad gráfica", img: "assets/img/catalogo/pagina-19.webp", summary: "Quebradas misteriosas del territorio y priorización de la jugabilidad funcional con gráficos sencillos." }
  ],

  // Guion Literario dividido en 2 actos
  scriptActs: [
    {
      id: "acto-1",
      title: "Acto I: El Hallazgo y la Sentencia",
      subtitle: "Día en la aldea indígena — El descubrimiento del crimen y el juicio bajo el palo de mango",
      scenes: [
        {
          number: "ESCENA 01",
          heading: "EXT. PATIO DE LA CASA DE KIENAN — DÍA",
          action: "KIENAN, mujer indígena joven de 27 años, camina con tranquilidad por el patio en dirección a su hogar, una choza tradicional construida en palma.",
          sfx: "Al abrir la puerta se escucha un chirrido suave de madera."
        },
        {
          number: "ESCENA 02",
          heading: "INT. CASA DE KIENAN — DÍA",
          action: "Kienan se sobresalta al ver en el suelo el cadáver de su marido, el CACIQUE, un hombre de mediana edad vestido con atuendos indígenas tradicionales. Ella lo toma en brazos, lo examina con desesperación y sale corriendo fuera de la casa."
        },
        {
          number: "ESCENA 03",
          heading: "EXT. CAMINO DE LA ALDEA — DÍA",
          action: "En medio del sendero, Kienan se encuentra con RAÚL, el anciano sabio de la aldea. Agitada, le informa que el Cacique ha muerto."
        },
        {
          number: "ESCENA 04",
          heading: "EXT. PALO DE MANGO — DÍA",
          action: "La comunidad está alterada alrededor del gran árbol. Kienan es acusada injustamente de haber asesinado al Cacique y permanece atada al tronco.",
          sfx: "Bullicio creciente de la multitud y abucheos de indignación.",
          dialogues: [
            {
              speaker: "RAÚL",
              parenthetical: "(en voz alta, imponiendo autoridad)",
              line: "¡Silencio! Por el acto de acabar con la vida de nuestro líder el Cacique, sentencio a Kienan a que le corten una pata."
            },
            {
              speaker: "RAÚL",
              parenthetical: "(ante los abucheos de quienes exigen un castigo mayor)",
              line: "¡Calma! La sentencia será ejecutada mañana al mediodía."
            },
            {
              speaker: "KIENAN",
              parenthetical: "(forcejeando atada al palo de mango, con voz desgarrada)",
              line: "¡Yo no lo maté! ¡Él ya estaba muerto, soy inocente!"
            }
          ]
        }
      ]
    },
    {
      id: "acto-2",
      title: "Acto II: La Fuga y el Bosque de Niebla",
      subtitle: "Noche cerrada — El escape de la celda de madera, la palma de cuesco y el inicio de las oleadas",
      scenes: [
        {
          number: "ESCENA 05",
          heading: "INT. CELDA DE MADERA — NOCHE",
          action: "Kienan llora en el interior de la celda de madera. Está asustada aguardando el amanecer en que ejecutarán su condena."
        },
        {
          number: "ESCENA 06",
          heading: "INT./EXT. CELDA DE MADERA — NOCHE",
          action: "Horas más tarde, Kienan nota que uno de los barrotes de madera está flojo. Lo desplaza con cuidado y, gracias a su complexión delgada, logra deslizarse hacia la oscuridad."
        },
        {
          number: "ESCENA 07",
          heading: "EXT. BOSQUE DE NIEBLA — NOCHE",
          action: "Kienan corre internándose en el monte. La densa niebla nocturna apenas deja distinguir el sendero entre los árboles."
        },
        {
          number: "ESCENA 08",
          heading: "EXT. BASE DE LA PALMA DE CUESCO — NOCHE",
          action: "Al pie de una palma de cuesco, Kienan halla una escopeta oxidada junto con algunos cartuchos. Por instinto de supervivencia recoge el arma y las municiones y continúa huyendo.",
          sfx: "Gritos lejanos de los pobladores rastreando el bosque."
        },
        {
          number: "ESCENA 09",
          heading: "EXT. CLARO DEL BOSQUE DE NIEBLA — NOCHE",
          action: "Agitada, Kienan desemboca en un pequeño claro donde descubre que está completamente rodeada. Carga un cartucho en la recámara y se prepara para resistir.",
          sfx: "Sonido metálico de recarga — Transición directa a la partida interactiva."
        }
      ]
    }
  ],

  // Galería clasificada de piezas gráficas relevantes
  galleryItems: [
    {
      id: "gal-1",
      title: "Concept Art — Kienan (Protagonista)",
      category: "concept",
      badge: "Concept Art",
      paperBg: true,
      img: "assets/img/pptx/image20.webp",
      desc: "Diseño de personaje en vista frontal y lateral de Kienan (27 años), base para el modelado 3D Low Poly."
    },
    {
      id: "gal-2",
      title: "Concept Art — Anacleto (Aldeano)",
      category: "concept",
      badge: "Concept Art",
      paperBg: true,
      img: "assets/img/pptx/image21.webp",
      desc: "Diseño de personaje de Anacleto (55 años), arquetipo de los perseguidores que atacan en oleadas."
    },
    {
      id: "gal-3",
      title: "Concept Art — Escopeta Oxidada",
      category: "concept",
      badge: "Concept Art",
      paperBg: true,
      img: "assets/img/pptx/image22.webp",
      desc: "Arma principal hallada al pie de la palma de cuesco: doble cañón con metal oxidado y amarres."
    },
    {
      id: "gal-4",
      title: "Concept Art — Claro del Bosque de Niebla",
      category: "concept",
      badge: "Concept Art",
      paperBg: false,
      img: "assets/img/pptx/image23.webp",
      desc: "Atmósfera nocturna del mapa jugable: luna llena, árboles secos, niebla espesa y siluetas acercándose."
    },
    {
      id: "gal-5",
      title: "Arte Principal — Portada de Kienan",
      category: "concept",
      badge: "Arte Clave",
      paperBg: false,
      img: "assets/img/pptx/image1.webp",
      desc: "Ilustración principal que establece el tono sombrío y de supervivencia del proyecto."
    },
    {
      id: "gal-6",
      title: "Storyboard — Lámina 1: El Juicio",
      category: "storyboard",
      badge: "Storyboard",
      paperBg: false,
      img: "assets/img/pptx/image9.webp",
      desc: "Viñetas 1 a 4: llegada a la choza de palma, hallazgo del Cacique sin vida y condena bajo el palo de mango."
    },
    {
      id: "gal-7",
      title: "Storyboard — Lámina 2: La Fuga",
      category: "storyboard",
      badge: "Storyboard",
      paperBg: false,
      img: "assets/img/pptx/image11.webp",
      desc: "Viñetas 5 a 8: celda de madera nocturna, barrote flojo, hallazgo de la escopeta y persecución."
    },
    {
      id: "gal-8",
      title: "Storyboard — Lámina 3: HUD y Combate",
      category: "storyboard",
      badge: "Storyboard",
      paperBg: false,
      img: "assets/img/pptx/image12.webp",
      desc: "Previsualización de cámara sobre el hombro, radar de proximidad, cartuchos (2/2) y barra de salud."
    },
    {
      id: "gal-9",
      title: "Moodboard — Reimaginación Estilo PS2",
      category: "moodboard",
      badge: "Moodboard PS2",
      paperBg: false,
      img: "assets/img/pptx/image17.webp",
      desc: "Traducción visual del paisaje local hacia geometría simple y texturas pixeladas estilo PlayStation 2."
    },
    {
      id: "gal-10",
      title: "Territorio Real — Bosque de Referencia",
      category: "moodboard",
      badge: "Territorio Real",
      paperBg: false,
      img: "assets/img/pptx/image16.webp",
      desc: "Fotografía original tomada en la zona que sirvió como referencia directa para la conversión Low Poly."
    },
    {
      id: "gal-11",
      title: "Territorio Real — Palma de Cuesco",
      category: "moodboard",
      badge: "Territorio Real",
      paperBg: false,
      img: "assets/img/pptx/image18.webp",
      desc: "Especie autóctona del territorio integrada en el guion como el punto donde Kienan halla el arma."
    },
    {
      id: "gal-12",
      title: "Territorio Real — Quebrada Local",
      category: "moodboard",
      badge: "Territorio Real",
      paperBg: false,
      img: "assets/img/pptx/image25.webp",
      desc: "Entorno natural de guaduales y bosque seco asociado a los relatos tradicionales de la región."
    },
    {
      id: "gal-13",
      title: "Referencia Material — Corteza Nativa",
      category: "moodboard",
      badge: "Textura Local",
      paperBg: false,
      img: "assets/img/pptx/image14.webp",
      desc: "Captura fotográfica de líquenes y corteza arbórea local empleada como referencia de texturizado."
    },
    {
      id: "gal-14",
      title: "Arquitectura — Mapa de Interacciones",
      category: "diagramas",
      badge: "Diagrama Sistema",
      paperBg: true,
      img: "assets/img/docx/image1.webp",
      desc: "Lógica completa de control WASD, disparo, recarga, persecución enemiga y cálculo de daño."
    },
    {
      id: "gal-15",
      title: "Arquitectura — Flujo de Navegación",
      category: "diagramas",
      badge: "Flujo Pantallas",
      paperBg: true,
      img: "assets/img/docx/image3.webp",
      desc: "Transiciones entre Menú Principal, Historieta Introductoria, Carga, Partida, Pausa y Derrota."
    },
    {
      id: "gal-16",
      title: "Conceptualización — Mapa Mental (Fase 1)",
      category: "diagramas",
      badge: "Fase 1",
      paperBg: true,
      img: "assets/img/pdf/pdf_img_3.webp",
      desc: "Síntesis inicial de los 5 ejes del proyecto: Público, Problema, Alcance, Beneficio y Temática."
    },
    {
      id: "gal-17",
      title: "Validación Docente — Fase de Diseño",
      category: "diagramas",
      badge: "Validación UNAD",
      paperBg: true,
      img: "assets/img/docx/image5.webp",
      desc: "Retroalimentación académica de la tutora Lina Beatriz Forero Rojas valorando el Libro de Producción y Concept Art."
    },
    {
      id: "gal-18",
      title: "Entorno de Desarrollo — Unity 6.3 LTS",
      category: "diagramas",
      badge: "Motor Unity",
      paperBg: false,
      img: "assets/img/pdf/pdf_img_1.webp",
      desc: "Configuración de herramientas y plantilla Universal Render Pipeline (URP) en Unity Hub."
    }
  ],

  // 20 Requerimientos Funcionales y No Funcionales
  requirements: [
    { id: "RF-01", category: "Interfaz y Flujo", title: "Menú principal", req: "Mostrar un menú principal al iniciar el videojuego con acceso directo para comenzar la partida.", criteria: "Al pulsar Jugar, el sistema inicia la introducción narrativa o carga el escenario principal." },
    { id: "RF-02", category: "Interfaz y Flujo", title: "Introducción narrativa", req: "Reproducir una historieta introductoria en el primer inicio para presentar la historia de Kienan.", criteria: "Las viñetas aparecen en el orden del guion y permiten avanzar hasta el inicio del combate." },
    { id: "RF-03", category: "Control Jugador", title: "Movimiento (WASD)", req: "Permitir desplazar al personaje utilizando las teclas W, A, S y D.", criteria: "El personaje se desplaza en las cuatro direcciones respetando los límites del escenario." },
    { id: "RF-04", category: "Control Jugador", title: "Carrera táctica (Shift)", req: "Aumentar temporalmente la velocidad de movimiento al mantener presionada la tecla Shift.", criteria: "Velocidad superior activa mientras se combinen Shift y cualquier tecla de dirección." },
    { id: "RF-05", category: "Control Jugador", title: "Cámara en tercera persona", req: "Implementar seguimiento de cámara en tercera persona por encima del hombro durante la partida.", criteria: "Mantiene visible a Kienan y despeja el campo visual inmediato de combate." },
    { id: "RF-06", category: "Combate", title: "Disparo (Clic Izquierdo)", req: "Disparar la escopeta oxidada mediante el clic izquierdo del ratón.", criteria: "Produce respuesta visual y sonora, descuenta munición y aplica daño al impactar enemigos." },
    { id: "RF-07", category: "Combate", title: "Sistema de recarga (Tecla R)", req: "Recargar los cartuchos de la escopeta presionando la tecla R.", criteria: "Inhabilita el disparo durante la animación y restablece la munición al finalizar." },
    { id: "RF-08", category: "Combate", title: "Sistema de salud del jugador", req: "Asignar 100% de salud a Kienan y reducirla gradualmente al recibir impactos enemigos.", criteria: "Al llegar la salud a cero, finaliza la partida y se despliega la pantalla de derrota." },
    { id: "RF-09", category: "IA y Oleadas", title: "Generación de enemigos", req: "Instanciar enemigos en puntos distribuidos del claro al comenzar cada oleada.", criteria: "Los enemigos aparecen en zonas válidas sin solaparse con la posición del jugador." },
    { id: "RF-10", category: "IA y Oleadas", title: "Persecución autónoma", req: "Localizar continuamente la posición de Kienan y desplazarse hacia ella.", criteria: "Todo enemigo activo reduce constantemente su distancia respecto al jugador." },
    { id: "RF-11", category: "IA y Oleadas", title: "Ataque cuerpo a cuerpo", req: "Ejecutar animación de ataque cuando el enemigo alcance el rango próximo al jugador.", criteria: "Reduce la salud del jugador respetando un intervalo mínimo entre golpes." },
    { id: "RF-12", category: "Combate", title: "Daño y eliminación enemiga", req: "Reducir la salud del enemigo al recibir disparos y retirarlo al agotarse su vida.", criteria: "El enemigo abatido detiene su persecución, cae y se limpia de la escena." },
    { id: "RF-13", category: "IA y Oleadas", title: "Progresión de oleadas", req: "Iniciar una nueva oleada tras derrotar a la totalidad de enemigos de la ronda vigente.", criteria: "Incrementa el contador de oleada y escala el reto mientras el jugador sobreviva." },
    { id: "RF-14", category: "Interfaz y Flujo", title: "Registro de puntaje", req: "Contabilizar la cantidad de enemigos derrotados durante la sesión.", criteria: "El marcador aumenta en tiempo real con cada eliminación confirmada." },
    { id: "RF-15", category: "Interfaz y Flujo", title: "HUD de partida", req: "Visualizar en pantalla salud actual, munición disponible, puntaje y número de oleada.", criteria: "Sincronización inmediata ante cualquier cambio de estado en el combate." },
    { id: "RF-16", category: "Interfaz y Flujo", title: "Pantalla de derrota", req: "Presentar pantalla de cierre cuando la vida del personaje se agote.", criteria: "Ofrece opciones funcionales para reiniciar la partida o volver al menú inicial." },
    { id: "RF-17", category: "Interfaz y Flujo", title: "Pausa y colisiones de borde", req: "Permitir pausar/reanudar el juego y bloquear la salida del área delimitada del bosque.", criteria: "En pausa se congelan las entidades; los límites perimetrales impiden caídas fuera del mapa." },
    { id: "RNF-01", category: "Rendimiento y Calidad", title: "Rendimiento estable (60 FPS)", req: "Garantizar ejecución fluida mediante geometría Low Poly y control de instancias.", criteria: "Tasa de refresco estable tanto en compilación de escritorio como en itch.io." },
    { id: "RNF-02", category: "Rendimiento y Calidad", title: "Carga ágil entre escenas", req: "Optimizar el peso de texturas y mallas para transiciones menores a 10 segundos.", criteria: "Paso fluido entre menú, secuencia introductoria y escenario nocturno." },
    { id: "RNF-03", category: "Rendimiento y Calidad", title: "Accesibilidad bimodal", req: "Acompañar eventos clave con señales tanto visuales como auditivas y alto contraste.", criteria: "Controles visibles al inicio/pausa e indicadores legibles sin depender solo del audio." }
  ],

  // 17 Referencias Bibliográficas en formato APA 7
  apaReferences: [
    {
      citation: "Alexander, B. (2017). <em>The New Digital Storytelling: Creating Narratives with New Media</em> (Revised and updated edition). Praeger.",
      note: "Narrativa digital interactiva y adaptación de relatos tradicionales."
    },
    {
      citation: "Bravo, L. (s.f.). <em>Introducción al Game Design: ¡Aprende a Crear Juegos Hoy!</em> [Curso en línea]. Udemy. <a href='https://www.udemy.com/course/introduccion-al-game-design-aprende-a-crear-juegos-hoy/' target='_blank' rel='noopener noreferrer'>https://www.udemy.com/course/introduccion-al-game-design-aprende-a-crear-juegos-hoy/</a>",
      note: "Principios prácticos de diseño de mecánicas y bucle principal de juego."
    },
    {
      citation: "Corbal Romero, J. A. (2017). <em>Narrativa en videojuegos</em>. Editorial RA-MA.",
      note: "Construcción dramática de Kienan y articulación entre guion y supervivencia."
    },
    {
      citation: "Corbal Romero, J. A. (2018). <em>Estética en videojuegos</em>. Editorial RA-MA.",
      note: "Fundamentos para la dirección artística Low Poly inspirada en consolas de sexta generación."
    },
    {
      citation: "Díaz, J., & Amadeo, A. P. (2013). Guía de recomendaciones para diseño de software centrado en el usuario (pp. 38–58). <em>SEDICI - Repositorio Institucional de la UNLP</em>. <a href='http://sedici.unlp.edu.ar/handle/10915/32172' target='_blank' rel='noopener noreferrer'>http://sedici.unlp.edu.ar/handle/10915/32172</a>",
      note: "Diseño centrado en las necesidades y hábitos digitales del público objetivo."
    },
    {
      citation: "García-Sánchez, P. (2018). Georgios N. Yannakakis and Julian Togelius: Artificial Intelligence and Games. <em>Genetic Programming and Evolvable Machines</em>, 20, 143–145. <a href='https://doi.org/10.1007/s10710-018-9337-0' target='_blank' rel='noopener noreferrer'>https://doi.org/10.1007/s10710-018-9337-0</a>",
      note: "Comportamiento autónomo de persecución y ataque por oleadas."
    },
    {
      citation: "Hollister, A. (2011). Garrett, Jesse James. The Elements of User Experience: User-Centered Design for the Web and Beyond. <em>CHOICE: Current Reviews for Academic Libraries</em>, 49(1), 153.",
      note: "Arquitectura de información y experiencia de usuario aplicada al portal documental."
    },
    {
      citation: "Leitner, L., & Maggs, B. (2022). Video game writing and a protagonist you don’t control. <em>Kill Your Darlings</em>, 41–44.",
      note: "Relación entre agencia del jugador y destino trágico en relatos folclóricos."
    },
    {
      citation: "Li, J., Du, X., Wu, S., & Yao, X. (2021). Contextual-Aware Product Interaction Design (Vol. 275). <em>Springer International Publishing</em>. <a href='https://doi.org/10.1007/978-3-030-80091-8_71' target='_blank' rel='noopener noreferrer'>https://doi.org/10.1007/978-3-030-80091-8_71</a>",
      note: "Retroalimentación clara de estados críticos durante la interacción."
    },
    {
      citation: "Mariani, I., & Ciancia, M. (2023). Design for Narrative Change. A Pedagogical Model for Interactive Digital Narratives. <em>International Journal of Art & Design Education</em>, 42(3), 384–401. <a href='https://doi.org/10.1111/jade.12468' target='_blank' rel='noopener noreferrer'>https://doi.org/10.1111/jade.12468</a>",
      note: "Apropiación cultural y reflexión social a través de narrativas interactivas."
    },
    {
      citation: "Norman, D., & Euchner, J. (2023). Design for a Better World: A Conversation with Don Norman. <em>Research-Technology Management</em>, 66(3), 11–18. <a href='https://doi.org/10.1080/08956308.2023.2183015' target='_blank' rel='noopener noreferrer'>https://doi.org/10.1080/08956308.2023.2183015</a>",
      note: "Responsabilidad ética y valor cultural del diseño tecnológico."
    },
    {
      citation: "Patton, J. (2008). A conversation with Alan Cooper: The origin of interaction design. <em>IEEE Software</em>, 25(6), 15–17. <a href='https://doi.org/10.1109/MS.2008.142' target='_blank' rel='noopener noreferrer'>https://doi.org/10.1007/MS.2008.142</a>",
      note: "Bases del diseño de interacción orientado a objetivos."
    },
    {
      citation: "Reina, J. (2022). <em>Diseño de metáforas para interfaz de usuario</em> [Objeto virtual de información - OVI]. Repositorio Institucional UNAD. <a href='https://repository.unad.edu.co/handle/10596/49597' target='_blank' rel='noopener noreferrer'>https://repository.unad.edu.co/handle/10596/49597</a>",
      note: "Metáforas visuales aplicadas a indicadores de salud y munición."
    },
    {
      citation: "Ripalda, D., Garrido, A., & Guevara, C. (2018). Framework Gestalt en el diseño de interfaces: Planteamiento teórico. <em>CISTI - Iberian Conference on Information Systems and Technologies</em>, 1–4.",
      note: "Jerarquía perceptiva, proximidad y contraste en el diseño de HUD."
    },
    {
      citation: "Santos, D. J. (2023). <em>Introducción al diseño interactivo</em> [Objeto virtual de aprendizaje - OVA]. Repositorio Institucional UNAD. <a href='https://repository.unad.edu.co/handle/10596/56844' target='_blank' rel='noopener noreferrer'>https://repository.unad.edu.co/handle/10596/56844</a>",
      note: "Proceso iterativo de prototipado y evaluación en ingeniería multimedia."
    },
    {
      citation: "Saza, I. D. (2019). <em>Interfaz gráfica en videojuegos</em> [Objeto virtual de información - OVI]. Repositorio Institucional UNAD. <a href='https://repository.unad.edu.co/handle/10596/30198' target='_blank' rel='noopener noreferrer'>https://repository.unad.edu.co/handle/10596/30198</a>",
      note: "Criterios de legibilidad para menús principales, pausa y pantallas de estado."
    },
    {
      citation: "Wilkes, C. (2021). Game on! <em>Library Journal</em>, 146(9), 26–29.",
      note: "Los videojuegos como medio de divulgación cultural en jóvenes."
    }
  ]
};
