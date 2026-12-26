const currData = {
    "1. [IA] Inteligencia Artificial": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Fundamentos de IA": [
                "IA-S1-M1-T1: Qué es la IA y cómo funciona el Cerebro (Modelos)",
                "IA-S1-M1-T2: Asistentes de IA y cómo Conversar con Ellos",
                "IA-S1-M1-T3: Los 5 Pilares del Prompt Perfecto",
                "IA-S1-M1-T4: Uso Responsable, Privacidad y Verificación"
            ],
            "Módulo 2: APIs, RAG y MCP": [
                "IA-S1-M2-T1: Plataformas de IA, Cuentas, Planes y Nube vs. Local",
                "IA-S1-M2-T2: Qué es una API, API Keys, Cuotas y Costos",
                "IA-S1-M2-T3: Memoria Externa, RAG y Tus Propios Documentos",
                "IA-S1-M2-T4: Herramientas, Plugins y MCP"
            ],
            "Módulo 3: Agentes y Antigravity": [
                "IA-S1-M3-T1: Fundamentos, Primeros Pasos y Planes",
                "IA-S1-M3-T2: Trabajar desde el Teléfono y en la Nube",
                "IA-S1-M3-T3: Proyectos, Comandos Clave, Flujos y Permisos",
                "IA-S1-M3-T4: Reglas, Skills, Plugins y Buenas Prácticas"
            ],
            "Módulo 4: Git, GitHub y GitLab": [
                "IA-S1-M4-T1: Git desde Cero",
                "IA-S1-M4-T2: Ramas, Fusiones y Conflictos",
                "IA-S1-M4-T3: GitHub a Fondo",
                "IA-S1-M4-T4: GitLab a Fondo y Comparativa"
            ],
            "Módulo 5: Proyecto Integrador IA": [
                "IA-S1-M5-T1: Planificar un Proyecto con IA antes de Construir",
                "IA-S1-M5-T2: Flujo Real Antigravity + Git, GitHub y GitLab",
                "IA-S1-M5-T3: Pruebas, Seguridad, CI/CD y Publicación en Vivo",
                "IA-S1-M5-T4: Proyecto Integrador Final"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Word y PDF con IA": [
                "IA-S2-M1-T1: Redacción de Cartas, Informes y Currículums con IA",
                "IA-S2-M1-T2: Formato Profesional en Word y Google Docs",
                "IA-S2-M1-T3: Creación, Conversión y Revisión de Archivos PDF",
                "IA-S2-M1-T4: Plantillas Reutilizables y Entrega Profesional"
            ],
            "Módulo 7: Docs de Negocio e IA": [
                "IA-S2-M2-T1: Recibos, Notas de Entrega y Comprobantes",
                "IA-S2-M2-T2: Cotizaciones, Presupuestos y Hojas Básicas",
                "IA-S2-M2-T3: Presentaciones Visuales Claras y PDF",
                "IA-S2-M2-T4: Paquete Completo de Documentos para Negocio"
            ],
            "Módulo 8: Imágenes y Google Flow": [
                "IA-S2-M3-T1: Cómo Pedir Buenas Imágenes con IA",
                "IA-S2-M3-T2: Crear y Editar Imágenes en Google Flow",
                "IA-S2-M3-T3: Piezas para Publicidad y Redes",
                "IA-S2-M3-T4: Consistencia Visual, Upscale y Uso Responsable"
            ],
            "Módulo 9: Video con Google Flow": [
                "IA-S2-M4-T1: Planear un Video Corto (Guion y Tomas)",
                "IA-S2-M4-T2: Texto a Video e Imagen a Video en Google Flow",
                "IA-S2-M4-T3: Referencias, Cámara y Scenebuilder",
                "IA-S2-M4-T4: Voz en Off con ElevenLabs y Clips Listos"
            ],
            "Módulo 10: Edición en CapCut": [
                "IA-S2-M5-T1: Primeros Pasos en CapCut (9:16 y 16:9)",
                "IA-S2-M5-T2: Cortes, Transiciones, Ritmo y Clips",
                "IA-S2-M5-T3: Textos, Subtítulos, Audio y Exportación Final",
                "IA-S2-M5-T4: Proyecto Integrador Auxiliar (Rúbrica 100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Marketing y Copy con IA": [
                "IA-S3-M1-T1: Cliente Ideal y Propuesta de Valor",
                "IA-S3-M1-T2: Copywriting Persuasivo para Anuncios y WhatsApp",
                "IA-S3-M1-T3: Embudos Simples y Pruebas A/B con IA",
                "IA-S3-M1-T4: Brief Creativo y Plan de Campaña de 30 Días"
            ],
            "Módulo 12: Marca e Identidad Visual": [
                "IA-S3-M2-T1: Manual de Marca Express",
                "IA-S3-M2-T2: Lenguaje Fotográfico y Dirección de Arte",
                "IA-S3-M2-T3: Consistencia Visual y Personajes en Flow",
                "IA-S3-M2-T4: Producción en Lote con Flow Agent y Kit Visual"
            ],
            "Módulo 13: Video Pro en Google Flow": [
                "IA-S3-M3-T1: Guion Audiovisual y Storyboard Técnico",
                "IA-S3-M3-T2: Motores de Video (Omni Flash y Veo 3.1 Lite)",
                "IA-S3-M3-T3: Continuidad Avanzada (Omni Extend y Scenebuilder)",
                "IA-S3-M3-T4: Voces (@Voice) y Entrega para CapCut"
            ],
            "Módulo 14: Postproducción CapCut": [
                "IA-S3-M4-T1: Narrativa, Ritmo y Retención 3 Segundos",
                "IA-S3-M4-T2: Color, Keyframes, Máscaras y Curvas",
                "IA-S3-M4-T3: Diseño Sonoro y Subtítulos Dinámicos",
                "IA-S3-M4-T4: Adaptación Multiplataforma y Miniaturas"
            ],
            "Módulo 15: Publicación y Métricas": [
                "IA-S3-M5-T1: Publicación, Calendario y Atención con IA",
                "IA-S3-M5-T2: Métricas que Sí Importan",
                "IA-S3-M5-T3: Derechos de Autor, Ética y Transparencia IA",
                "IA-S3-M5-T4: Proyecto Integrador Medio I (Rúbrica 100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Automatización No-Code": [
                "IA-S4-M1-T1: Detectar Tareas Repetitivas y Mapear Flujo EPS",
                "IA-S4-M1-T2: Automatización Forms, Sheets, Docs y PDF y Alertas",
                "IA-S4-M1-T3: Integración de IA en Flujos y JSON",
                "IA-S4-M1-T4: Control de Errores, Límites y Respaldo Manual"
            ],
            "Módulo 17: Datos y Dashboards IA": [
                "IA-S4-M2-T1: Limpieza, Orden y Validación de Datos Reales",
                "IA-S4-M2-T2: Fórmulas Inteligentes y Tablas Dinámicas",
                "IA-S4-M2-T3: Diseño de Tableros KPI Claros para Negocios",
                "IA-S4-M2-T4: Informes Ejecutivos en PDF o Slides"
            ],
            "Módulo 18: Web y Mini-Apps con IA": [
                "IA-S4-M3-T1: Arquitectura de Landing Page y Mobile-First",
                "IA-S4-M3-T2: Catálogos Interactivos en HTML, CSS y JS con IA",
                "IA-S4-M3-T3: Mini-Apps Web y Criterio Frente a Backend",
                "IA-S4-M3-T4: Publicación Web, Dominio y Checklist"
            ],
            "Módulo 19: Agentes, RAG y MCP": [
                "IA-S4-M4-T1: Agentes Personalizados e Instrucciones de Sistema",
                "IA-S4-M4-T2: Bases de Conocimiento (RAG) Bien Preparadas",
                "IA-S4-M4-T3: MCP y Conexión Segura a Herramientas Reales",
                "IA-S4-M4-T4: Seguridad, Prompt Injection y Pruebas"
            ],
            "Módulo 20: Consultoría y Proyecto": [
                "IA-S4-M5-T1: Empaquetar Servicios de IA Reales",
                "IA-S4-M5-T2: Propuesta Comercial, Costos en Bs. y Ética",
                "IA-S4-M5-T3: Portafolio Técnico, Entrega y Traspaso",
                "IA-S4-M5-T4: Proyecto Final de Egreso y Defensa (Rúbrica 100 pts)"
            ]
        }
    },
    "2. [SIS] Sistemas Informáticos": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Fundamentos de Sistemas": [
                "SIS-S1-M1-T1: Qué es un Sistema Informático (EPS)",
                "SIS-S1-M1-T2: Hardware, Software y Periféricos Clave",
                "SIS-S1-M1-T3: Archivos, Carpetas y Almacenamiento",
                "SIS-S1-M1-T4: Uso Seguro, Ergonomía y Diagnóstico"
            ],
            "Módulo 2: Sistemas Operativos": [
                "SIS-S1-M2-T1: Windows y Linux: Interfaz y Control",
                "SIS-S1-M2-T2: Usuarios, Permisos y Configuración",
                "SIS-S1-M2-T3: Instalación Limpia y Controladores",
                "SIS-S1-M2-T4: Mantenimiento Preventivo y Respaldo"
            ],
            "Módulo 3: Ofimática Profesional": [
                "SIS-S1-M3-T1: Documentos Formales y Estilos (Word/Docs)",
                "SIS-S1-M3-T2: Hojas de Cálculo Básicas y Fórmulas",
                "SIS-S1-M3-T3: Presentaciones Claras y Exportación PDF",
                "SIS-S1-M3-T4: Paquete de Oficina para Trabajo Real"
            ],
            "Módulo 4: Redes e Internet": [
                "SIS-S1-M4-T1: Cómo Funciona una Red (IP, Router y WiFi)",
                "SIS-S1-M4-T2: Cableado Básico y Recursos Compartidos",
                "SIS-S1-M4-T3: Correo, Nube y Trabajo Colaborativo",
                "SIS-S1-M4-T4: Navegación Segura y Detección de Fraudes"
            ],
            "Módulo 5: Lógica e Integrador": [
                "SIS-S1-M5-T1: Pensamiento Lógico y Diagramas de Flujo",
                "SIS-S1-M5-T2: Datos, Tablas y Reglas de Negocio",
                "SIS-S1-M5-T3: Documentar una Solución Informática",
                "SIS-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Hojas de Cálculo Pro": [
                "SIS-S2-M1-T1: Limpieza y Validación de Datos Reales",
                "SIS-S2-M1-T2: Funciones Lógicas, Búsqueda y Texto",
                "SIS-S2-M1-T3: Tablas Dinámicas y Gráficos Claros",
                "SIS-S2-M1-T4: Plantilla de Control para Pymes"
            ],
            "Módulo 7: Modelado de Datos": [
                "SIS-S2-M2-T1: Entidades, Atributos y Relaciones",
                "SIS-S2-M2-T2: Diagrama Entidad-Relación (DER)",
                "SIS-S2-M2-T3: Normalización Práctica (1FN a 3FN)",
                "SIS-S2-M2-T4: Caso Real: Tienda, Colegio o Clínica"
            ],
            "Módulo 8: Bases de Datos y SQL": [
                "SIS-S2-M3-T1: Tablas, Claves Primarias y Foráneas",
                "SIS-S2-M3-T2: Consultas SELECT, Filtros y Orden",
                "SIS-S2-M3-T3: Relaciones (JOIN), Totales y Vistas",
                "SIS-S2-M3-T4: Insertar, Actualizar y Respaldar Datos"
            ],
            "Módulo 9: Sistemas de Control": [
                "SIS-S2-M4-T1: Control de Inventarios y Kardex",
                "SIS-S2-M4-T2: Registro de Ventas, Caja y Recibos",
                "SIS-S2-M4-T3: Gestión de Clientes, Pedidos y Créditos",
                "SIS-S2-M4-T4: Integración de Formularios y Reportes"
            ],
            "Módulo 10: Soporte y Proyecto": [
                "SIS-S2-M5-T1: Atención al Usuario y Bitácora Técnica",
                "SIS-S2-M5-T2: Resolución Metódica de Fallas Comunes",
                "SIS-S2-M5-T3: Manual de Usuario Claro y Visual",
                "SIS-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Análisis de Sistemas": [
                "SIS-S3-M1-T1: Levantamiento de Requerimientos Reales",
                "SIS-S3-M1-T2: Flujos de Proceso (BPMN / Casos de Uso)",
                "SIS-S3-M1-T3: Prototipo de Pantallas y Reportes",
                "SIS-S3-M1-T4: Especificación Técnica de un Sistema"
            ],
            "Módulo 12: Sistemas POS y Ventas": [
                "SIS-S3-M2-T1: Arquitectura de un Sistema Punto de Venta",
                "SIS-S3-M2-T2: Catálogo, Código de Barras y Precios",
                "SIS-S3-M2-T3: Caja, Arqueo, Devoluciones y Tickets",
                "SIS-S3-M2-T4: Implementación POS para Tienda Real"
            ],
            "Módulo 13: Redes Empresariales": [
                "SIS-S3-M3-T1: Direccionamiento IP, Subredes y DHCP",
                "SIS-S3-M3-T2: Carpetas Compartidas, Impresión y NAS",
                "SIS-S3-M3-T3: Servidores Locales y Acceso Remoto",
                "SIS-S3-M3-T4: Documentación y Mapa de Red Física"
            ],
            "Módulo 14: Seguridad Informática": [
                "SIS-S3-M4-T1: Amenazas Reales: Malware y Phishing",
                "SIS-S3-M4-T2: Contraseñas, 2FA, Cifrado y Permisos",
                "SIS-S3-M4-T3: Firewall Básico y Actualizaciones",
                "SIS-S3-M4-T4: Política de Seguridad para Pymes"
            ],
            "Módulo 15: Proyecto de Sistemas": [
                "SIS-S3-M5-T1: Planificación de Alcance y Cronograma",
                "SIS-S3-M5-T2: Pruebas Funcionales y Control de Errores",
                "SIS-S3-M5-T3: Migración de Datos y Capacitación",
                "SIS-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Nube y Virtualización": [
                "SIS-S4-M1-T1: Máquinas Virtuales (VirtualBox / Linux)",
                "SIS-S4-M1-T2: Servicios en la Nube y Almacenamiento",
                "SIS-S4-M1-T3: Correo Corporativo y Espacios de Equipo",
                "SIS-S4-M1-T4: Despliegue de Sistema en Entorno Seguro"
            ],
            "Módulo 17: Reportes y Tableros": [
                "SIS-S4-M2-T1: Indicadores Clave (KPIs) para Negocios",
                "SIS-S4-M2-T2: SQL Analítico y Consultas de Resumen",
                "SIS-S4-M2-T3: Tableros Dinámicos (Sheets / Looker)",
                "SIS-S4-M2-T4: Informe Gerencial Listo para Decidir"
            ],
            "Módulo 18: Administración TI": [
                "SIS-S4-M3-T1: Inventario de Equipos y Licencias",
                "SIS-S4-M3-T2: Mesa de Ayuda, Tickets y Acuerdos (SLA)",
                "SIS-S4-M3-T3: Gestión de Proveedores y Costos en Bs.",
                "SIS-S4-M3-T4: Plan Anual de Tecnología para Pymes"
            ],
            "Módulo 19: Auditoría y Respaldos": [
                "SIS-S4-M4-T1: Estrategia de Respaldos 3-2-1",
                "SIS-S4-M4-T2: Recuperación ante Desastres y Pruebas",
                "SIS-S4-M4-T3: Auditoría de Accesos y Trazabilidad",
                "SIS-S4-M4-T4: Ética, Normativa y Protección de Datos"
            ],
            "Módulo 20: Defensa de Egreso": [
                "SIS-S4-M5-T1: Diagnóstico y Propuesta Comercial (Bs.)",
                "SIS-S4-M5-T2: Portafolio Técnico y Casos Reales",
                "SIS-S4-M5-T3: Traspaso, Garantía y Soporte al Cliente",
                "SIS-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "3. [PRG] Programación, Web y Apps Móviles": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Lógica de Programación": [
                "PRG-S1-M1-T1: Cómo Pensar como Programador",
                "PRG-S1-M1-T2: Variables, Tipos y Decisiones",
                "PRG-S1-M1-T3: Bucles, Listas y Funciones",
                "PRG-S1-M1-T4: Ejercicios Reales Paso a Paso"
            ],
            "Módulo 2: HTML5 y Estructura Web": [
                "PRG-S1-M2-T1: Anatomía de una Página Web",
                "PRG-S1-M2-T2: Textos, Enlaces, Imágenes y Listas",
                "PRG-S1-M2-T3: Tablas y Formularios de Contacto",
                "PRG-S1-M2-T4: Maquetar un Sitio Personal"
            ],
            "Módulo 3: CSS3 y Diseño Moderno": [
                "PRG-S1-M3-T1: Colores, Tipografía y Cajas (Box)",
                "PRG-S1-M3-T2: Flexbox y Grid Sin Complicaciones",
                "PRG-S1-M3-T3: Diseño Responsive (Mobile-First)",
                "PRG-S1-M3-T4: Estilizar un Portafolio Real"
            ],
            "Módulo 4: JavaScript Inicial": [
                "PRG-S1-M4-T1: Variables, Condicionales y Bucles",
                "PRG-S1-M4-T2: Funciones y Manejo del DOM",
                "PRG-S1-M4-T3: Eventos, Formularios y Validación",
                "PRG-S1-M4-T4: Mini-App Interactiva en Vivo"
            ],
            "Módulo 5: Git y Proyecto Web": [
                "PRG-S1-M5-T1: Git Básico: Guardar Versiones",
                "PRG-S1-M5-T2: Subir Proyectos a GitHub",
                "PRG-S1-M5-T3: Publicar Web Gratis (Pages)",
                "PRG-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: JavaScript Moderno": [
                "PRG-S2-M1-T1: Objetos, Arreglos y Métodos Clave",
                "PRG-S2-M1-T2: Módulos, JSON y LocalStorage",
                "PRG-S2-M1-T3: Promesas, Async/Await y Fetch",
                "PRG-S2-M1-T4: Consumir una API Pública Real"
            ],
            "Módulo 7: Interfaces con Tailwind": [
                "PRG-S2-M2-T1: Utilidades de Espaciado y Color",
                "PRG-S2-M2-T2: Tarjetas, Menús y Tablas Limpias",
                "PRG-S2-M2-T3: Modo Oscuro y Estados Hover",
                "PRG-S2-M2-T4: Landing Page Comercial en Horas"
            ],
            "Módulo 8: React desde Cero": [
                "PRG-S2-M3-T1: Componentes y Props Reutilizables",
                "PRG-S2-M3-T2: Estado (useState) y Formularios",
                "PRG-S2-M3-T3: Efectos y Consumo de Datos",
                "PRG-S2-M3-T4: Panel de Tareas Interactivo"
            ],
            "Módulo 9: Tiendas Web WhatsApp": [
                "PRG-S2-M4-T1: Estructura de Catálogo y Filtros",
                "PRG-S2-M4-T2: Carrito de Compras Local",
                "PRG-S2-M4-T3: Checkout Directo a WhatsApp",
                "PRG-S2-M4-T4: Publicar Tienda para Negocio Local"
            ],
            "Módulo 10: Proyecto Frontend": [
                "PRG-S2-M5-T1: Pruebas en Celular y Escritorio",
                "PRG-S2-M5-T2: SEO Básico y Velocidad de Carga",
                "PRG-S2-M5-T3: Documentación y Traspaso",
                "PRG-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Backend con Node.js": [
                "PRG-S3-M1-T1: Cómo Funciona Cliente-Servidor",
                "PRG-S3-M1-T2: Express: Rutas y Middlewares",
                "PRG-S3-M1-T3: Validación y Manejo de Errores",
                "PRG-S3-M1-T4: Variables de Entorno (.env)"
            ],
            "Módulo 12: Bases de Datos App": [
                "PRG-S3-M2-T1: Diseño de Tablas para Apps",
                "PRG-S3-M2-T2: CRUD Completo desde el Backend",
                "PRG-S3-M2-T3: Relaciones y Consultas Seguras",
                "PRG-S3-M2-T4: Migraciones y Respaldos Base"
            ],
            "Módulo 13: APIs REST y Pruebas": [
                "PRG-S3-M3-T1: Diseño REST y Códigos HTTP",
                "PRG-S3-M3-T2: Paginación, Búsqueda y Filtros",
                "PRG-S3-M3-T3: Pruebas de Endpoints (Postman)",
                "PRG-S3-M3-T4: Integración Frontend + Backend"
            ],
            "Módulo 14: Login y Seguridad Web": [
                "PRG-S3-M4-T1: Registro, Hashing y Contraseñas",
                "PRG-S3-M4-T2: Sesiones, JWT y Control de Roles",
                "PRG-S3-M4-T3: Protección Contra Ataques Comunes",
                "PRG-S3-M4-T4: Checklist de Seguridad Pre-Lanzar"
            ],
            "Módulo 15: Sistema Full-Stack": [
                "PRG-S3-M5-T1: Arquitectura de un Sistema Real",
                "PRG-S3-M5-T2: Gestión de Pedidos o Citas",
                "PRG-S3-M5-T3: Despliegue en la Nube",
                "PRG-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Apps Móviles (Flutter)": [
                "PRG-S4-M1-T1: Entorno y Primer Proyecto Móvil",
                "PRG-S4-M1-T2: Widgets, Listas y Formularios",
                "PRG-S4-M1-T3: Navegación y Tema de Marca",
                "PRG-S4-M1-T4: Vista Previa en Celular Real"
            ],
            "Módulo 17: Apps Conectadas a API": [
                "PRG-S4-M2-T1: Consumo REST desde el Teléfono",
                "PRG-S4-M2-T2: Estado, Cargando y Errores",
                "PRG-S4-M2-T3: Guardar Datos Locales Offline",
                "PRG-S4-M2-T4: App de Pedidos o Inventario"
            ],
            "Módulo 18: Pruebas y Calidad": [
                "PRG-S4-M3-T1: Pruebas Unitarias y Manuales",
                "PRG-S4-M3-T2: Depuración en Web y Móvil",
                "PRG-S4-M3-T3: Optimización y Accesibilidad",
                "PRG-S4-M3-T4: Control de Versiones en Equipo"
            ],
            "Módulo 19: Despliegue y DevOps": [
                "PRG-S4-M4-T1: Dominios, HTTPS y Hosting Cloud",
                "PRG-S4-M4-T2: Automatizar Despliegues (Actions)",
                "PRG-S4-M4-T3: Monitoreo Básico y Logs",
                "PRG-S4-M4-T4: Publicar APK / Web en Vivo"
            ],
            "Módulo 20: Freelance y Egreso": [
                "PRG-S4-M5-T1: Presupuestar Webs y Apps (Bs.)",
                "PRG-S4-M5-T2: Portafolio en GitHub con Demos",
                "PRG-S4-M5-T3: Contrato, Entrega y Mantenimiento",
                "PRG-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "4. [SRC] Soporte Técnico, Redes y Cámaras (CCTV)": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Taller y Seguridad": [
                "SRC-S1-M1-T1: Seguridad Eléctrica y Antiestática",
                "SRC-S1-M1-T2: Herramientas Esenciales de Taller",
                "SRC-S1-M1-T3: Uso Básico del Multímetro",
                "SRC-S1-M1-T4: Orden, Inventario y Ética Técnica"
            ],
            "Módulo 2: Hardware de PC": [
                "SRC-S1-M2-T1: Placa Madre, CPU, RAM y Discos",
                "SRC-S1-M2-T2: Fuente de Poder y Refrigeración",
                "SRC-S1-M2-T3: Ensamblaje Completo Paso a Paso",
                "SRC-S1-M2-T4: Diagnóstico de Arranque (POST)"
            ],
            "Módulo 3: Mantenimiento de PC": [
                "SRC-S1-M3-T1: Mantenimiento Preventivo y Polvo",
                "SRC-S1-M3-T2: Cambio de Pasta Térmica y Cables",
                "SRC-S1-M3-T3: Actualización a SSD y más RAM",
                "SRC-S1-M3-T4: Clonación y Respaldo de Datos"
            ],
            "Módulo 4: Software y Formateo": [
                "SRC-S1-M4-T1: Configuración de BIOS / UEFI",
                "SRC-S1-M4-T2: Instalación de Windows y Linux",
                "SRC-S1-M4-T3: Controladores, Office y Antivirus",
                "SRC-S1-M4-T4: Recuperación de Archivos Básicos"
            ],
            "Módulo 5: Soporte Integrador": [
                "SRC-S1-M5-T1: Checklist de Recepción de Equipos",
                "SRC-S1-M5-T2: Diagnóstico Estructurado de Fallas",
                "SRC-S1-M5-T3: Cotización de Reparación en Bs.",
                "SRC-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Diagnóstico de Laptops": [
                "SRC-S2-M1-T1: Apertura Segura de Laptops",
                "SRC-S2-M1-T2: Cambio de RAM, Disco y Batería",
                "SRC-S2-M1-T3: Teclado, Bisagras y Pantalla",
                "SRC-S2-M1-T4: Limpieza Térmica en Portátiles"
            ],
            "Módulo 7: Celulares: Software": [
                "SRC-S2-M2-T1: Diagnóstico Android y iOS",
                "SRC-S2-M2-T2: Respaldos, Restauración y Flasheo",
                "SRC-S2-M2-T3: Detección de Batería y Fallas App",
                "SRC-S2-M2-T4: Seguridad de Cuentas y FRP Legal"
            ],
            "Módulo 8: Celulares: Hardware": [
                "SRC-S2-M3-T1: Herramientas de Microapertura",
                "SRC-S2-M3-T2: Cambio de Batería y Módulo",
                "SRC-S2-M3-T3: Revisión de Pin de Carga y Audio",
                "SRC-S2-M3-T4: Pruebas de Control Post-Armado"
            ],
            "Módulo 9: Impresoras y Escáneres": [
                "SRC-S2-M4-T1: Tipos de Impresoras (Tinta/Láser)",
                "SRC-S2-M4-T2: Limpieza de Cabezales y Rodillos",
                "SRC-S2-M4-T3: Compartir Impresoras por WiFi/LAN",
                "SRC-S2-M4-T4: Mantenimiento Preventivo de Oficina"
            ],
            "Módulo 10: Taller y Clientes": [
                "SRC-S2-M5-T1: Lista de Precios de Taller (Bs.)",
                "SRC-S2-M5-T2: Registro de Garantías y Repuestos",
                "SRC-S2-M5-T3: Atención Clara por WhatsApp",
                "SRC-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Cableado Estructurado": [
                "SRC-S3-M1-T1: Categorías Cat5e/Cat6 y Conectores",
                "SRC-S3-M1-T2: Ponchado T568A/B y Probador",
                "SRC-S3-M1-T3: Canaletas, Cajas y Rack Básico",
                "SRC-S3-M1-T4: Buenas Prácticas de Tendido"
            ],
            "Módulo 12: Routers y Redes WiFi": [
                "SRC-S3-M2-T1: Configuración de Router y AP",
                "SRC-S3-M2-T2: Cobertura Mesh y Canales WiFi",
                "SRC-S3-M2-T3: DHCP, IP Estática e Invitados",
                "SRC-S3-M2-T4: Diagnóstico de Velocidad y Cortes"
            ],
            "Módulo 13: Cámaras Analógicas HD": [
                "SRC-S3-M3-T1: Tipos de Cámaras (Domo/Bala/PTZ)",
                "SRC-S3-M3-T2: Fuentes 12V, Balun y Coaxial/UTP",
                "SRC-S3-M3-T3: Conexión a DVR y Disco Duro",
                "SRC-S3-M3-T4: Instalación Física en Exterior"
            ],
            "Módulo 14: Cámaras IP y NVR": [
                "SRC-S3-M4-T1: Cámaras IP vs. Analógicas HD",
                "SRC-S3-M4-T2: Switches PoE y Configuración NVR",
                "SRC-S3-M4-T3: Visualización Remota en Celular",
                "SRC-S3-M4-T4: Grabación por Movimiento y Alertas"
            ],
            "Módulo 15: Proyecto CCTV y Red": [
                "SRC-S3-M5-T1: Levantamiento y Puntos Ciegos",
                "SRC-S3-M5-T2: Cálculo de Almacenamiento y Fuente",
                "SRC-S3-M5-T3: Pruebas Nocturnas y de Grabación",
                "SRC-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Seguridad y Privacidad": [
                "SRC-S4-M1-T1: Endurecer DVR/NVR y Cámaras IP",
                "SRC-S4-M1-T2: Acceso Seguro Sin Exponer Puertos",
                "SRC-S4-M1-T3: Señalización y Privacidad Legal",
                "SRC-S4-M1-T4: Políticas para Hogares y Tiendas"
            ],
            "Módulo 17: Alarmas y Cercos": [
                "SRC-S4-M2-T1: Sensores de Movimiento y Puerta",
                "SRC-S4-M2-T2: Integración Cámara + Alarma",
                "SRC-S4-M2-T3: Control de Acceso y Porteros",
                "SRC-S4-M2-T4: Mantenimiento de Baterías/Panel"
            ],
            "Módulo 18: Energía y UPS": [
                "SRC-S4-M3-T1: Cálculo Básico de Consumo (Watts)",
                "SRC-S4-M3-T2: Selección e Instalación de UPS",
                "SRC-S4-M3-T3: Protectores de Pico y Tierra",
                "SRC-S4-M3-T4: Continuidad para Cámaras y Router"
            ],
            "Módulo 19: Fibra y Enlaces Base": [
                "SRC-S4-M4-T1: Introducción a Fibra Óptica FTTH",
                "SRC-S4-M4-T2: Enlaces Punto a Punto (Conceptos)",
                "SRC-S4-M4-T3: Diagnóstico de Señal y Atenuación",
                "SRC-S4-M4-T4: Orden en Gabinetes y Etiquetado"
            ],
            "Módulo 20: Negocio de Servicio": [
                "SRC-S4-M5-T1: Cómo Cotizar Instalación CCTV (Bs.)",
                "SRC-S4-M5-T2: Contratos de Mantenimiento Mensual",
                "SRC-S4-M5-T3: Portafolio de Obras y Garantía",
                "SRC-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "5. [MDG] Marketing Digital, Diseño y Ventas Online": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Marketing desde Cero": [
                "MDG-S1-M1-T1: Qué es Marketing y Ventas Hoy",
                "MDG-S1-M1-T2: Definir Cliente Ideal y Problema",
                "MDG-S1-M1-T3: Propuesta de Valor Diferente",
                "MDG-S1-M1-T4: Mapa del Viaje del Cliente"
            ],
            "Módulo 2: Identidad de Marca": [
                "MDG-S1-M2-T1: Personalidad y Voz de la Marca",
                "MDG-S1-M2-T2: Paleta 60-30-10 y Tipografías",
                "MDG-S1-M2-T3: Logotipo Simple y Usos Correctos",
                "MDG-S1-M2-T4: Mini Manual de Marca Express"
            ],
            "Módulo 3: Diseño para Redes": [
                "MDG-S1-M3-T1: Jerarquía Visual y Espacios",
                "MDG-S1-M3-T2: Canva/Herramientas desde Celular",
                "MDG-S1-M3-T3: Formatos 1:1, 4:5, 9:16 y 16:9",
                "MDG-S1-M3-T4: Kit Inicial de 5 Plantillas"
            ],
            "Módulo 4: Redacción Comercial": [
                "MDG-S1-M4-T1: Escribir Beneficios y No Solo Datos",
                "MDG-S1-M4-T2: Ganchos para los Primeros 3 Seg.",
                "MDG-S1-M4-T3: Llamados a la Acción Efectivos",
                "MDG-S1-M4-T4: Descripciones para Catálogo"
            ],
            "Módulo 5: Plan de Marca Inicial": [
                "MDG-S1-M5-T1: Auditoría Rápida de Redes Sociales",
                "MDG-S1-M5-T2: Calendario Simple de Publicación",
                "MDG-S1-M5-T3: Organizar Carpeta de Marca",
                "MDG-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Redes Estratégicas": [
                "MDG-S2-M1-T1: Qué Funciona en Cada Plataforma",
                "MDG-S2-M1-T2: Optimizar Biografía y Perfil",
                "MDG-S2-M1-T3: Pilares de Contenido Semanal",
                "MDG-S2-M1-T4: Rutina Real de 1 Hora al Día"
            ],
            "Módulo 7: Foto y Video Móvil": [
                "MDG-S2-M2-T1: Fotografía de Producto en Casa",
                "MDG-S2-M2-T2: Grabación Vertical Estable",
                "MDG-S2-M2-T3: Audio Claro con Pocos Recursos",
                "MDG-S2-M2-T4: Guiones Cortos de 15 a 45 Seg."
            ],
            "Módulo 8: Edición Ágil (CapCut)": [
                "MDG-S2-M3-T1: Cortes Dinámicos y Retención",
                "MDG-S2-M3-T2: Subtítulos Legibles y Zona Segura",
                "MDG-S2-M3-T3: Música, Volumen y Exportación",
                "MDG-S2-M3-T4: Crear 3 Reels para una Marca"
            ],
            "Módulo 9: WhatsApp Business": [
                "MDG-S2-M4-T1: Perfil Profesional y Catálogo",
                "MDG-S2-M4-T2: Etiquetas, Respuestas y Bienvenida",
                "MDG-S2-M4-T3: Guiones para Responder Precios",
                "MDG-S2-M4-T4: Seguimiento Amable Sin Presionar"
            ],
            "Módulo 10: Campaña de Contenido": [
                "MDG-S2-M5-T1: Grilla de 30 Días de Contenido",
                "MDG-S2-M5-T2: Checklist de Publicación Perfecta",
                "MDG-S2-M5-T3: Leer Alcance, Guardados y Mensajes",
                "MDG-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Copywriting Persuasivo": [
                "MDG-S3-M1-T1: Psicología Clara del Comprador",
                "MDG-S3-M1-T2: Fórmulas AIDA, PAS y BAB",
                "MDG-S3-M1-T3: Responder Objeciones con Prueba",
                "MDG-S3-M1-T4: Textos para Anuncios y Estados"
            ],
            "Módulo 12: Meta Ads desde Cero": [
                "MDG-S3-M2-T1: Anatomía del Administrador Meta",
                "MDG-S3-M2-T2: Objetivos: Mensajes vs. Tráfico",
                "MDG-S3-M2-T3: Segmentación Local por Ciudad",
                "MDG-S3-M2-T4: Presupuesto Inicial en Bs. y Pruebas"
            ],
            "Módulo 13: TikTok y Google Ads": [
                "MDG-S3-M3-T1: Anuncios de Video en TikTok",
                "MDG-S3-M3-T2: Perfil de Negocio en Google Maps",
                "MDG-S3-M3-T3: Conceptos Base de Google Ads",
                "MDG-S3-M3-T4: Elegir Canal Según el Producto"
            ],
            "Módulo 14: Embudos y Landings": [
                "MDG-S3-M4-T1: Qué es un Embudo Simple",
                "MDG-S3-M4-T2: Anatomía de una Landing Efectiva",
                "MDG-S3-M4-T3: Pruebas A/B de Creativos y Texto",
                "MDG-S3-M4-T4: Recuperar Clientes Interesados"
            ],
            "Módulo 15: Campaña Pagada Real": [
                "MDG-S3-M5-T1: Brief Creativo Profesional",
                "MDG-S3-M5-T2: Plan de Anuncios de 14 Días",
                "MDG-S3-M5-T3: Cómo Decidir Apagar o Escalar",
                "MDG-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Métricas y ROI": [
                "MDG-S4-M1-T1: Métricas de Vanidad vs. Ventas",
                "MDG-S4-M1-T2: Costo por Mensaje y Conversión",
                "MDG-S4-M1-T3: Calcular Retorno de Inversión",
                "MDG-S4-M1-T4: Tablero Mensual para Clientes"
            ],
            "Módulo 17: Ventas Online y Pagos": [
                "MDG-S4-M2-T1: Flujo de Pedido Online Seguro",
                "MDG-S4-M2-T2: Confirmación de Pagos QR/Transf.",
                "MDG-S4-M2-T3: Coordinar Delivery y Empaque",
                "MDG-S4-M2-T4: Fidelización y Reseñas Reales"
            ],
            "Módulo 18: Ética y Derechos": [
                "MDG-S4-M3-T1: Derechos de Autor, Música y Fotos",
                "MDG-S4-M3-T2: Evitar Promesas Engañosas",
                "MDG-S4-M3-T3: Políticas de Facebook y TikTok",
                "MDG-S4-M3-T4: Manejo Profesional de Reclamos"
            ],
            "Módulo 19: IA para Marketing": [
                "MDG-S4-M4-T1: Lluvia de Ideas y Guiones con IA",
                "MDG-S4-M4-T2: Acelerar Variantes de Anuncios",
                "MDG-S4-M4-T3: Cuidar la Voz Propia de Marca",
                "MDG-S4-M4-T4: Revisión Humana Obligatoria"
            ],
            "Módulo 20: Agencia y Egreso": [
                "MDG-S4-M5-T1: Armar 3 Paquetes de Servicio",
                "MDG-S4-M5-T2: Cotización y Contrato Mensual (Bs.)",
                "MDG-S4-M5-T3: Portafolio de Campañas Reales",
                "MDG-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "6. [CON] Contabilidad, Finanzas y Gestión de Negocios": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Contabilidad Inicial": [
                "CON-S1-M1-T1: Para Qué Sirve la Contabilidad",
                "CON-S1-M1-T2: Ecuación Contable Fundamental",
                "CON-S1-M1-T3: Cuentas de Activo, Pasivo e Ingreso",
                "CON-S1-M1-T4: Separar Dinero Personal y Negocio"
            ],
            "Módulo 2: Documentos Mercantiles": [
                "CON-S1-M2-T1: Recibos y Notas de Venta/Entrega",
                "CON-S1-M2-T2: Factura, Letra y Comprobante",
                "CON-S1-M2-T3: Archivo Cronológico y Digital",
                "CON-S1-M2-T4: Control de Errores y Anulaciones"
            ],
            "Módulo 3: Control de Caja Diaria": [
                "CON-S1-M3-T1: Apertura, Movimientos y Cierre",
                "CON-S1-M3-T2: Arqueo de Efectivo y QR/Banco",
                "CON-S1-M3-T3: Caja Chica y Reposiciones",
                "CON-S1-M3-T4: Detectar Faltantes y Sobrantes"
            ],
            "Módulo 4: Excel/Sheets Base": [
                "CON-S1-M4-T1: Diseño Limpio de Registros",
                "CON-S1-M4-T2: SUMA, PROMEDIO, SI y CONTAR",
                "CON-S1-M4-T3: Validaciones y Formato Moneda Bs.",
                "CON-S1-M4-T4: Plantilla de Ingresos y Gastos"
            ],
            "Módulo 5: Cierre Mensual Básico": [
                "CON-S1-M5-T1: Conciliación Simple con Banco",
                "CON-S1-M5-T2: Resumen de Utilidad Mensual",
                "CON-S1-M5-T3: Lista de Chequeo Administrativo",
                "CON-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Costos y Gastos": [
                "CON-S2-M1-T1: Diferencia Entre Costo y Gasto",
                "CON-S2-M1-T2: Costos Fijos vs. Variables",
                "CON-S2-M1-T3: Calcular Costo Unitario Real",
                "CON-S2-M1-T4: Mermas, Pérdidas y Desperdicios"
            ],
            "Módulo 7: Fijación de Precios": [
                "CON-S2-M2-T1: Markup vs. Margen Real de Venta",
                "CON-S2-M2-T2: Cálculo del Punto de Equilibrio",
                "CON-S2-M2-T3: Promociones Sin Perder Dinero",
                "CON-S2-M2-T4: Escenarios de Precios en Bs."
            ],
            "Módulo 8: Inventarios y Kardex": [
                "CON-S2-M3-T1: Métodos PEPS y Promedio Ponderado",
                "CON-S2-M3-T2: Registro de Kardex en Hojas",
                "CON-S2-M3-T3: Conteo Físico vs. Registro",
                "CON-S2-M3-T4: Alertas de Stock y Rotación"
            ],
            "Módulo 9: Excel/Sheets Avanzado": [
                "CON-S2-M4-T1: SUMAR.SI, BUSCARV / XLOOKUP",
                "CON-S2-M4-T2: Tablas Dinámicas para Finanzas",
                "CON-S2-M4-T3: Gráficos de Ventas y Gastos",
                "CON-S2-M4-T4: Automatizar Reportes Mensuales"
            ],
            "Módulo 10: Planilla Pyme Real": [
                "CON-S2-M5-T1: Unificar Registros de un Negocio",
                "CON-S2-M5-T2: Control de Proveedores y Compras",
                "CON-S2-M5-T3: Informe Visual de Resultados",
                "CON-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Libro Diario y Mayor": [
                "CON-S3-M1-T1: Partida Doble y Reglas de Cargo",
                "CON-S3-M1-T2: Registro de Asientos en Diario",
                "CON-S3-M1-T3: Pase al Libro Mayor y Saldos",
                "CON-S3-M1-T4: Balance de Sumas y Saldos"
            ],
            "Módulo 12: Estados Financieros": [
                "CON-S3-M2-T1: Estado de Resultados Mensual",
                "CON-S3-M2-T2: Balance General Clasificado",
                "CON-S3-M2-T3: Flujo de Efectivo Operativo",
                "CON-S3-M2-T4: Leer Números Sin Ser Experto"
            ],
            "Módulo 13: Tributación Práctica": [
                "CON-S3-M3-T1: Tipos de Regímenes (General/Simp.)",
                "CON-S3-M3-T2: Conceptos de IVA, IT e IUE (Ref.)",
                "CON-S3-M3-T3: Calendario y Respaldos Fiscales",
                "CON-S3-M3-T4: Cuándo Acudir a un Contador"
            ],
            "Módulo 14: Planillas y Nómina": [
                "CON-S3-M4-T1: Estructura de Planilla de Sueldos",
                "CON-S3-M4-T2: Horas Extra, Bonos y Vacaciones",
                "CON-S3-M4-T3: Conceptos de Cargas Sociales",
                "CON-S3-M4-T4: Boletas de Pago y Archivo"
            ],
            "Módulo 15: Cierre Contable Real": [
                "CON-S3-M5-T1: Ajustes y Depreciaciones Básicas",
                "CON-S3-M5-T2: Elaboración de Paquete Contable",
                "CON-S3-M5-T3: Revisión de Errores Frecuentes",
                "CON-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Flujo de Caja y Metas": [
                "CON-S4-M1-T1: Flujo de Caja Proyectado (Bs.)",
                "CON-S4-M1-T2: Temporadas Altas y Bajas",
                "CON-S4-M1-T3: Fondo de Emergencia del Negocio",
                "CON-S4-M1-T4: Plan de Ahorro y Reinversión"
            ],
            "Módulo 17: Presupuestos y KPIs": [
                "CON-S4-M2-T1: Presupuesto de Ventas y Gastos",
                "CON-S4-M2-T2: Indicadores de Liquidez y Margen",
                "CON-S4-M2-T3: Control de Desvíos Mensuales",
                "CON-S4-M2-T4: Tablero Financiero Ejecutivo"
            ],
            "Módulo 18: Créditos y Finanzas": [
                "CON-S4-M3-T1: Interés Simple y Compuesto",
                "CON-S4-M3-T2: Tablas de Amortización en Hojas",
                "CON-S4-M3-T3: Cuándo Conviene Pedir Crédito",
                "CON-S4-M3-T4: Evaluar Inversión y Retorno"
            ],
            "Módulo 19: Control y Auditoría": [
                "CON-S4-M4-T1: Controles Internos en Tiendas",
                "CON-S4-M4-T2: Separación de Funciones Clave",
                "CON-S4-M4-T3: Conciliaciones y Pistas de Control",
                "CON-S4-M4-T4: Ética y Confidencialidad"
            ],
            "Módulo 20: Consultoría y Egreso": [
                "CON-S4-M5-T1: Paquetes de Orden Financiero Pyme",
                "CON-S4-M5-T2: Honorarios y Propuesta en Bs.",
                "CON-S4-M5-T3: Entrega de Plantillas al Cliente",
                "CON-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "7. [ADM] Secretariado Ejecutivo y Oficina Digital": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Rol de Oficina": [
                "ADM-S1-M1-T1: Funciones del Secretariado Actual",
                "ADM-S1-M1-T2: Ética, Discreción y Puntualidad",
                "ADM-S1-M1-T3: Comunicación Asertiva en Oficina",
                "ADM-S1-M1-T4: Organizar tu Espacio de Trabajo"
            ],
            "Módulo 2: Atención al Cliente": [
                "ADM-S1-M2-T1: Protocolos de Recepción y Saludo",
                "ADM-S1-M2-T2: Atención Telefónica Profesional",
                "ADM-S1-M2-T3: Mensajería Formal por WhatsApp",
                "ADM-S1-M2-T4: Manejo Calmado de Reclamos"
            ],
            "Módulo 3: Redacción Comercial": [
                "ADM-S1-M3-T1: Ortografía y Claridad Práctica",
                "ADM-S1-M3-T2: Estructura de Carta y Solicitud",
                "ADM-S1-M3-T3: Memorandos, Actas y Circulares",
                "ADM-S1-M3-T4: Correos Corporativos Efectivos"
            ],
            "Módulo 4: Ortografía y Estilo": [
                "ADM-S1-M4-T1: Tildes y Signos de Puntuación",
                "ADM-S1-M4-T2: Evitar Muletillas y Redundancias",
                "ADM-S1-M4-T3: Adaptar Tono: Formal vs. Cercano",
                "ADM-S1-M4-T4: Checklist Antes de Enviar"
            ],
            "Módulo 5: Módulo Integrador": [
                "ADM-S1-M5-T1: Armar Kit de 5 Documentos Tipo",
                "ADM-S1-M5-T2: Registro de Correspondencia",
                "ADM-S1-M5-T3: Evaluación de Atención Simulada",
                "ADM-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Word y Docs Pro": [
                "ADM-S2-M1-T1: Estilos, Márgenes y Encabezados",
                "ADM-S2-M1-T2: Tablas Limpias y Combinación",
                "ADM-S2-M1-T3: Índice Automático y Numeración",
                "ADM-S2-M1-T4: Plantillas con Membrete Oficial"
            ],
            "Módulo 7: Archivos PDF Pro": [
                "ADM-S2-M2-T1: DOCX vs. PDF: Cuándo Usar Cada",
                "ADM-S2-M2-T2: Unir, Dividir y Reducir Peso PDF",
                "ADM-S2-M2-T3: Revisión Visual Antes de Imprimir",
                "ADM-S2-M2-T4: Formularios y Firmas Digitales"
            ],
            "Módulo 8: Hojas de Oficina": [
                "ADM-S2-M3-T1: Registro de Gastos e Inventarios",
                "ADM-S2-M3-T2: Fórmulas SUMA, PROMEDIO y SI",
                "ADM-S2-M3-T3: Filtros, Orden y Formato Limpio",
                "ADM-S2-M3-T4: Cotizaciones Simples en Bs."
            ],
            "Módulo 9: Presentaciones Claras": [
                "ADM-S2-M4-T1: Regla 1 Idea por Diapositiva",
                "ADM-S2-M4-T2: Gráficos y Tablas Legibles",
                "ADM-S2-M4-T3: Notas de Orador y Exportación PDF",
                "ADM-S2-M4-T4: Presentación de Informe Mensual"
            ],
            "Módulo 10: Kit Documental Real": [
                "ADM-S2-M5-T1: Armar Carpeta de Reunión Completa",
                "ADM-S2-M5-T2: Entrega por Correo y Nube",
                "ADM-S2-M5-T3: Control de Versiones de Archivos",
                "ADM-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Archivo y Nube": [
                "ADM-S3-M1-T1: Clasificación y Nomenclatura Útil",
                "ADM-S3-M1-T2: Carpetas y Permisos en Drive",
                "ADM-S3-M1-T3: Digitalizar y Respaldar Papeles",
                "ADM-S3-M1-T4: Retención y Resguardo Seguro"
            ],
            "Módulo 12: Agenda y Reuniones": [
                "ADM-S3-M2-T1: Google Calendar y Recordatorios",
                "ADM-S3-M2-T2: Preparar Agenda Antes de Reunir",
                "ADM-S3-M2-T3: Redacción de Actas y Acuerdos",
                "ADM-S3-M2-T4: Reuniones por Zoom o Meet"
            ],
            "Módulo 13: Trámites y Proveedores": [
                "ADM-S3-M3-T1: Solicitud de Cotizaciones en Bs.",
                "ADM-S3-M3-T2: Cuadro Comparativo de Proveedores",
                "ADM-S3-M3-T3: Seguimiento de Órdenes y Pagos",
                "ADM-S3-M3-T4: Archivo de Contratos y Pólizas"
            ],
            "Módulo 14: Eventos y Protocolo": [
                "ADM-S3-M4-T1: Cronograma y Lista de Invitados",
                "ADM-S3-M4-T2: Confirmaciones y Acreditación",
                "ADM-S3-M4-T3: Logística de Sala, Sonido y Café",
                "ADM-S3-M4-T4: Informe y Fotos Post-Evento"
            ],
            "Módulo 15: Gestión de Oficina": [
                "ADM-S3-M5-T1: Tablero Simple de Tareas (Kanban)",
                "ADM-S3-M5-T2: Reportes Semanales de Avance",
                "ADM-S3-M5-T3: Resolución de Imprevistos",
                "ADM-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Oficina Virtual y IA": [
                "ADM-S4-M1-T1: Trabajo Remoto y Comunicación",
                "ADM-S4-M1-T2: Resumir y Redactar Borradores IA",
                "ADM-S4-M1-T3: Privacidad: Qué NO Subir a la IA",
                "ADM-S4-M1-T4: Automatizar Respuestas Frecuentes"
            ],
            "Módulo 17: Caja y Compras Pyme": [
                "ADM-S4-M2-T1: Caja Chica y Rendición de Cuentas",
                "ADM-S4-M2-T2: Recibos, Notas y Respaldos",
                "ADM-S4-M2-T3: Flujo Básico Mensual en Bs.",
                "ADM-S4-M2-T4: Informe para Jefatura o Gerencia"
            ],
            "Módulo 18: Marca y Currículum": [
                "ADM-S4-M3-T1: Armar un CV Claro en 1 Página",
                "ADM-S4-M3-T2: Carta de Presentación Efectiva",
                "ADM-S4-M3-T3: Perfil Profesional y Portafolio",
                "ADM-S4-M3-T4: Preparación para Entrevistas"
            ],
            "Módulo 19: Asistencia Freelance": [
                "ADM-S4-M4-T1: Paquetes de Asistente Virtual",
                "ADM-S4-M4-T2: Cómo Cobrar por Hora o Mes (Bs.)",
                "ADM-S4-M4-T3: Contratos de Confidencialidad",
                "ADM-S4-M4-T4: Buscar Primeros Clientes Locales"
            ],
            "Módulo 20: Simulacro y Egreso": [
                "ADM-S4-M5-T1: Dossier Ejecutivo de Prácticas",
                "ADM-S4-M5-T2: Simulación de Jornada Real",
                "ADM-S4-M5-T3: Evaluación Integral de Competencias",
                "ADM-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "8. [PAR] Educación Parvularia y Cuidado Infantil": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Desarrollo Infantil": [
                "PAR-S1-M1-T1: Cómo Crece el Cerebro Infantil",
                "PAR-S1-M1-T2: Hitos Motores de 0 a 6 Años",
                "PAR-S1-M1-T3: Lenguaje, Afecto y Apego Seguro",
                "PAR-S1-M1-T4: Observación y Registro por Edad"
            ],
            "Módulo 2: Higiene y Cuidado": [
                "PAR-S1-M2-T1: Higiene Diaria y Cambio Seguro",
                "PAR-S1-M2-T2: Alimentación Saludable por Edad",
                "PAR-S1-M2-T3: Rutinas de Sueño y Calma",
                "PAR-S1-M2-T4: Checklist de Cuidado en Casa"
            ],
            "Módulo 3: Seguridad Infantil": [
                "PAR-S1-M3-T1: Espacios Seguros Sin Peligros",
                "PAR-S1-M3-T2: Prevención de Caídas y Asfixia",
                "PAR-S1-M3-T3: Primeros Auxilios Básicos (Ref.)",
                "PAR-S1-M3-T4: Plan de Evacuación en Guardería"
            ],
            "Módulo 4: Trato y Protección": [
                "PAR-S1-M4-T1: Comunicación Afectiva con Niños",
                "PAR-S1-M4-T2: Límites Claros Sin Violencia",
                "PAR-S1-M4-T3: Señales de Alerta y Protección",
                "PAR-S1-M4-T4: Relación Cercana con las Familias"
            ],
            "Módulo 5: Rutina Integradora": [
                "PAR-S1-M5-T1: Armar un Horario por Edades",
                "PAR-S1-M5-T2: Bitácora Diaria para Padres",
                "PAR-S1-M5-T3: Ética y Confidencialidad",
                "PAR-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Estimulación Temprana": [
                "PAR-S2-M1-T1: Estimulación Sensorial y Visual",
                "PAR-S2-M1-T2: Juegos para Gateo y Marcha",
                "PAR-S2-M1-T3: Estimular el Habla Cotidiana",
                "PAR-S2-M1-T4: Sesión Guía para Casa o Sala"
            ],
            "Módulo 7: Psicomotricidad": [
                "PAR-S2-M2-T1: Motricidad Gruesa y Circuitos",
                "PAR-S2-M2-T2: Motricidad Fina y Pinza Digital",
                "PAR-S2-M2-T3: Esquema Corporal y Espacio",
                "PAR-S2-M2-T4: Evaluación Simple con Juegos"
            ],
            "Módulo 8: Cuentos y Lenguaje": [
                "PAR-S2-M3-T1: Elegir Cuentos por Edad",
                "PAR-S2-M3-T2: Voz, Expresión y Dramatización",
                "PAR-S2-M3-T3: Títeres Simples con Reciclaje",
                "PAR-S2-M3-T4: Rincón de Lectura en el Aula"
            ],
            "Módulo 9: Música y Movimiento": [
                "PAR-S2-M4-T1: Valor del Ritmo en la Infancia",
                "PAR-S2-M4-T2: Rondas y Juegos Tradicionales",
                "PAR-S2-M4-T3: Instrumentos Caseros Seguros",
                "PAR-S2-M4-T4: Armar una Sesión Musical"
            ],
            "Módulo 10: Taller de Juego": [
                "PAR-S2-M5-T1: Diseñar Juegos con Propósito",
                "PAR-S2-M5-T2: Adaptar Actividades al Grupo",
                "PAR-S2-M5-T3: Registro de Avances y Fotos",
                "PAR-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Didáctica Inicial": [
                "PAR-S3-M1-T1: Principios de Educación Inicial",
                "PAR-S3-M1-T2: Organización por Rincones",
                "PAR-S3-M1-T3: Proyectos Cortos con Niños",
                "PAR-S3-M1-T4: Estrategias para Mantener Calma"
            ],
            "Módulo 12: Material Didáctico": [
                "PAR-S3-M2-T1: Material con Cartón y Reciclaje",
                "PAR-S3-M2-T2: Tarjetas, Loterías y Encajes",
                "PAR-S3-M2-T3: Seguridad de Piezas y Pinturas",
                "PAR-S3-M2-T4: Catálogo de Recursos para Venta"
            ],
            "Módulo 13: Arte y Creatividad": [
                "PAR-S3-M3-T1: Pintura, Sellos y Collage Seguro",
                "PAR-S3-M3-T2: Plastilina Casera No Tóxica",
                "PAR-S3-M3-T3: Valorar el Proceso Más que Resultado",
                "PAR-S3-M3-T4: Muestra de Trabajos con Padres"
            ],
            "Módulo 14: Inclusión y Apoyo": [
                "PAR-S3-M4-T1: Cada Niño Aprende a su Ritmo",
                "PAR-S3-M4-T2: Detección Temprana Sin Etiquetar",
                "PAR-S3-M4-T3: Adaptaciones Simples en Clase",
                "PAR-S3-M4-T4: Trabajo en Equipo con Especialistas"
            ],
            "Módulo 15: Unidad Didáctica": [
                "PAR-S3-M5-T1: Estructura de un Plan Semanal",
                "PAR-S3-M5-T2: Evaluación Cualitativa Clara",
                "PAR-S3-M5-T3: Reunión y Retroalimentación",
                "PAR-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Apoyo en Guarderías": [
                "PAR-S4-M1-T1: Rol del Auxiliar vs. Docente",
                "PAR-S4-M1-T2: Organización de Sala y Materiales",
                "PAR-S4-M1-T3: Protocolos de Entrega y Recojo",
                "PAR-S4-M1-T4: Comunicación Efectiva en Equipo"
            ],
            "Módulo 17: Herramientas Digitales": [
                "PAR-S4-M2-T1: Crear Fichas Visuales en Word/Canva",
                "PAR-S4-M2-T2: Informes Trimestrales Claros",
                "PAR-S4-M2-T3: Organizar Carpetas de Estudiantes",
                "PAR-S4-M2-T4: Uso Responsable de Pantallas"
            ],
            "Módulo 18: Asesoría a Familias": [
                "PAR-S4-M3-T1: Orientar Rutinas en el Hogar",
                "PAR-S4-M3-T2: Talleres de Juego para Padres",
                "PAR-S4-M3-T3: Manejo de Berrinches y Límites",
                "PAR-S4-M3-T4: Guía de Convivencia Escolar"
            ],
            "Módulo 19: Emprender en Cuidado": [
                "PAR-S4-M4-T1: Ideas: Refuerzo, Juego y Material",
                "PAR-S4-M4-T2: Cálculo de Costos y Tarifas (Bs.)",
                "PAR-S4-M4-T3: Normas Locales e Higiene (Ref.)",
                "PAR-S4-M4-T4: Publicidad Respetuosa para Madres"
            ],
            "Módulo 20: Portafolio y Egreso": [
                "PAR-S4-M5-T1: Carpeta de Evidencias y Sesiones",
                "PAR-S4-M5-T2: Simulacro de Clase o Taller",
                "PAR-S4-M5-T3: Cuidado del Rol y Vocación",
                "PAR-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "9. [ELE] Electricidad Domiciliaria y Energía Solar": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Seguridad y EPP": [
                "ELE-S1-M1-T1: Peligros de la Corriente Eléctrica",
                "ELE-S1-M1-T2: EPP y Herramientas Aisladas",
                "ELE-S1-M1-T3: Regla de Oro: Sin Tensión y Bloqueo",
                "ELE-S1-M1-T4: Primeros Auxilios Eléctricos (Ref.)"
            ],
            "Módulo 2: Magnitudes Eléctricas": [
                "ELE-S1-M2-T1: Voltaje (V), Amperios (A) y Watts",
                "ELE-S1-M2-T2: Ley de Ohm con Ejemplos de Casa",
                "ELE-S1-M2-T3: Corriente Alterna vs. Continua",
                "ELE-S1-M2-T4: Cálculo de Consumo en Bs. (kWh)"
            ],
            "Módulo 3: Instrumentos de Medida": [
                "ELE-S1-M3-T1: Uso Seguro del Buscapolos",
                "ELE-S1-M3-T2: Multímetro: Continuidad y Voltaje",
                "ELE-S1-M3-T3: Pinza Amperimétrica Básica",
                "ELE-S1-M3-T4: Detectar Cortos y Fugas Simples"
            ],
            "Módulo 4: Cables y Empalmes": [
                "ELE-S1-M4-T1: Código de Colores (Fase/Neutro)",
                "ELE-S1-M4-T2: Calibres de Cable Según Carga",
                "ELE-S1-M4-T3: Empalmes Seguros y Conectores",
                "ELE-S1-M4-T4: Aislamiento con Cinta y Termo"
            ],
            "Módulo 5: Práctica de Banco": [
                "ELE-S1-M5-T1: Lectura de Símbolos Eléctricos",
                "ELE-S1-M5-T2: Circuito Simple con Interruptor",
                "ELE-S1-M5-T3: Pruebas Antes de Energizar",
                "ELE-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Iluminación LED": [
                "ELE-S2-M1-T1: Conexión de Foco y Portalámpara",
                "ELE-S2-M1-T2: Interruptor Doble y Triple",
                "ELE-S2-M1-T3: Conmutación de Escalera (3 Vías)",
                "ELE-S2-M1-T4: Ahorro y Elección de Luz LED"
            ],
            "Módulo 7: Tomacorrientes": [
                "ELE-S2-M2-T1: Tomas Dobles y Polarización",
                "ELE-S2-M2-T2: Circuitos para Cocina y Ducha",
                "ELE-S2-M2-T3: Altura y Ubicación Segura",
                "ELE-S2-M2-T4: Reemplazo Seguro de Accesorios"
            ],
            "Módulo 8: Ductos y Cajas": [
                "ELE-S2-M3-T1: Tubos PVC, Corrugado y Canaleta",
                "ELE-S2-M3-T2: Cajas Octogonales y Rectangulares",
                "ELE-S2-M3-T3: Paso de Cables con Guía (Sonda)",
                "ELE-S2-M3-T4: Estética y Seguridad en Obra"
            ],
            "Módulo 9: Planos Eléctricos": [
                "ELE-S2-M4-T1: Interpretar Planos de Vivienda",
                "ELE-S2-M4-T2: Separar Circuitos de Luz y Tomas",
                "ELE-S2-M4-T3: Cuadro de Cargas Simple",
                "ELE-S2-M4-T4: Lista de Materiales desde Plano"
            ],
            "Módulo 10: Vivienda Tipo": [
                "ELE-S2-M5-T1: Presupuesto de Materiales (Bs.)",
                "ELE-S2-M5-T2: Montaje de Tablero de Prueba",
                "ELE-S2-M5-T3: Checklist de Revisión Final",
                "ELE-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Tablero Principal": [
                "ELE-S3-M1-T1: Partes de un Tablero Moderno",
                "ELE-S3-M1-T2: Balance de Cargas por Circuito",
                "ELE-S3-M1-T3: Orden, Rotulado y Reserva",
                "ELE-S3-M1-T4: Errores Peligrosos en Tableros"
            ],
            "Módulo 12: Protecciones Clave": [
                "ELE-S3-M2-T1: Cómo Protege el Termomagnético",
                "ELE-S3-M2-T2: Interruptor Diferencial (Salva Vidas)",
                "ELE-S3-M2-T3: Selección de Amperaje Correcto",
                "ELE-S3-M2-T4: Prueba Mensual de Disparo"
            ],
            "Módulo 13: Puesta a Tierra": [
                "ELE-S3-M3-T1: Por Qué es Vital la Puesta a Tierra",
                "ELE-S3-M3-T2: Instalación de Jabalina y Pozo",
                "ELE-S3-M3-T3: Conexión a Tablero y Equipos",
                "ELE-S3-M3-T4: Nociones de Medición de Tierra"
            ],
            "Módulo 14: Diagnóstico de Fallas": [
                "ELE-S3-M4-T1: Por Qué Salta el Disyuntor",
                "ELE-S3-M4-T2: Localizar Cortos Paso a Paso",
                "ELE-S3-M4-T3: Caída de Tensión y Recalentamiento",
                "ELE-S3-M4-T4: Informe Técnico de Diagnóstico"
            ],
            "Módulo 15: Renovación Segura": [
                "ELE-S3-M5-T1: Evaluar Cableado Viejo y Riesgos",
                "ELE-S3-M5-T2: Plan de Actualización por Etapas",
                "ELE-S3-M5-T3: Entrega y Garantía al Propietario",
                "ELE-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Fundamentos Solares": [
                "ELE-S4-M1-T1: Cómo Funciona un Panel Solar",
                "ELE-S4-M1-T2: Tipos de Paneles (Mono/Poli)",
                "ELE-S4-M1-T3: Orientación e Inclinación en Bolivia",
                "ELE-S4-M1-T4: Sombras y Seguridad en Techos"
            ],
            "Módulo 17: Sistemas Off-Grid": [
                "ELE-S4-M2-T1: Anatomía de un Kit Solar Aislado",
                "ELE-S4-M2-T2: Controladores PWM vs. MPPT",
                "ELE-S4-M2-T3: Baterías Gel/Litio y Cuidado",
                "ELE-S4-M2-T4: Inversores Onda Pura vs. Mod."
            ],
            "Módulo 18: Cálculo Solar Base": [
                "ELE-S4-M3-T1: Tabla de Consumo Diario (Wh)",
                "ELE-S4-M3-T2: Cálculo Simple de Paneles y Batería",
                "ELE-S4-M3-T3: Protecciones DC y Fusibles",
                "ELE-S4-M3-T4: Sistemas de Iluminación Rural"
            ],
            "Módulo 19: Montaje y Cuidado": [
                "ELE-S4-M4-T1: Fijación Segura de Soportes",
                "ELE-S4-M4-T2: Conectores MC4 y Polaridad",
                "ELE-S4-M4-T3: Limpieza de Paneles Sin Dañarlos",
                "ELE-S4-M4-T4: Fallas Comunes en Kits Solares"
            ],
            "Módulo 20: Servicio y Egreso": [
                "ELE-S4-M5-T1: Cotizar Obra Eléctrica y Solar (Bs.)",
                "ELE-S4-M5-T2: Ética, Normativa Local (Ref.) y Firma",
                "ELE-S4-M5-T3: Portafolio de Instalaciones Reales",
                "ELE-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "10. [TXT] Confección Textil, Patronaje y Moda": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Taller y Telas Base": [
                "TXT-S1-M1-T1: Seguridad, Postura y Orden",
                "TXT-S1-M1-T2: Herramientas de Corte y Medición",
                "TXT-S1-M1-T3: Tipos de Telas y Sus Usos",
                "TXT-S1-M1-T4: Cuidado de Telas y Encogimiento"
            ],
            "Módulo 2: Máquina Recta": [
                "TXT-S1-M2-T1: Partes de la Máquina Recta",
                "TXT-S1-M2-T2: Enhebrado, Bobina y Tensión",
                "TXT-S1-M2-T3: Puntadas, Remate y Control Recto",
                "TXT-S1-M2-T4: Limpieza y Lubricación Básica"
            ],
            "Módulo 3: Máquina Overlock": [
                "TXT-S1-M3-T1: Recta vs. Overlock vs. Collaretera",
                "TXT-S1-M3-T2: Enhebrado y Calibración de Hilos",
                "TXT-S1-M3-T3: Unión de Telas de Punto",
                "TXT-S1-M3-T4: Cuidados para Evitar Atasco"
            ],
            "Módulo 4: Arreglos Rentables": [
                "TXT-S1-M4-T1: Bastillas Invisibles y Jeans",
                "TXT-S1-M4-T2: Cambio de Cierres y Botones",
                "TXT-S1-M4-T3: Entalles, Pinzas y Parches",
                "TXT-S1-M4-T4: Tabla de Precios de Arreglos (Bs.)"
            ],
            "Módulo 5: Práctica de Costura": [
                "TXT-S1-M5-T1: Corte y Armado de Bolsa de Tela",
                "TXT-S1-M5-T2: Mandil o Delantal Funcional",
                "TXT-S1-M5-T3: Control de Calidad de Costuras",
                "TXT-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Toma de Medidas": [
                "TXT-S2-M1-T1: Puntos Exactos de Medición",
                "TXT-S2-M1-T2: Tablas de Tallas Niños/Adulto",
                "TXT-S2-M1-T3: Holguras Según Tipo de Tela",
                "TXT-S2-M1-T4: Ficha de Pedido para Clientes"
            ],
            "Módulo 7: Patronaje de Falda": [
                "TXT-S2-M2-T1: Falda Recta Base Paso a Paso",
                "TXT-S2-M2-T2: Variantes: Línea A y Pliegues",
                "TXT-S2-M2-T3: Pretina, Cierre y Forro Simple",
                "TXT-S2-M2-T4: Tizado y Corte en Tela"
            ],
            "Módulo 8: Patronaje de Blusa": [
                "TXT-S2-M3-T1: Trazado Base Delantero y Espalda",
                "TXT-S2-M3-T2: Traslado de Pinzas y Escotes",
                "TXT-S2-M3-T3: Trazo de Manga Básica",
                "TXT-S2-M3-T4: Armado y Prueba en Cuerpo"
            ],
            "Módulo 9: Pantalón Base": [
                "TXT-S2-M4-T1: Medidas y Trazo de Pantalón",
                "TXT-S2-M4-T2: Bolsillos Laterales y Traseros",
                "TXT-S2-M4-T3: Colocación de Cierre y Pretina",
                "TXT-S2-M4-T4: Ajustes de Calce y Comodidad"
            ],
            "Módulo 10: Cápsula de 3 Prendas": [
                "TXT-S2-M5-T1: Planificación y Consumo de Tela",
                "TXT-S2-M5-T2: Planchado Técnico Entre Pasos",
                "TXT-S2-M5-T3: Revisión Final de Terminados",
                "TXT-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Telas de Punto": [
                "TXT-S3-M1-T1: Elasticidad y Sentido del Hilo",
                "TXT-S3-M1-T2: Agujas y Puntadas para Punto",
                "TXT-S3-M1-T3: Tizado para Ahorrar Tela",
                "TXT-S3-M1-T4: Preparación de Piezas en Lote"
            ],
            "Módulo 12: Poleras y Buzos": [
                "TXT-S3-M2-T1: Trazo y Armado de Polera Base",
                "TXT-S3-M2-T2: Polera Polo con Pechera",
                "TXT-S3-M2-T3: Buzo / Hoodie con Capucha",
                "TXT-S3-M2-T4: Acabados de Puños y Pretinas"
            ],
            "Módulo 13: Ropa Deportiva": [
                "TXT-S3-M3-T1: Patrones con Reducción Elástica",
                "TXT-S3-M3-T2: Camiseta Deportiva y Sesgos",
                "TXT-S3-M3-T3: Short y Calza con Pretina Firme",
                "TXT-S3-M3-T4: Personalización (Sublimado Ref.)"
            ],
            "Módulo 14: Uniformes Escolares": [
                "TXT-S3-M4-T1: Estándares de Resistencia Escolar",
                "TXT-S3-M4-T2: Organización de Pedidos por Talla",
                "TXT-S3-M4-T3: Cuellos, Puños y Ojales Prolijos",
                "TXT-S3-M4-T4: Etiquetado y Empaque por Curso"
            ],
            "Módulo 15: Lote de Producción": [
                "TXT-S3-M5-T1: Armado en Serie vs. Uno a Uno",
                "TXT-S3-M5-T2: Control de Calidad por Prenda",
                "TXT-S3-M5-T3: Cálculo de Merma y Reposición",
                "TXT-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Escalado de Tallas": [
                "TXT-S4-M1-T1: Concepto de Progresión y Puntos",
                "TXT-S4-M1-T2: Escalado Manual de Polera/Falda",
                "TXT-S4-M1-T3: Control de Medidas Terminadas",
                "TXT-S4-M1-T4: Archivo Ordenado de Moldes"
            ],
            "Módulo 17: Acabados de Moda": [
                "TXT-S4-M2-T1: Sesgos, Vivos y Encajes",
                "TXT-S4-M2-T2: Forrado Limpio de Prendas",
                "TXT-S4-M2-T3: Planchado Final y Presentación",
                "TXT-S4-M2-T4: Valor Agregado que Vende Más"
            ],
            "Módulo 18: Costos y Precios (Bs.)": [
                "TXT-S4-M3-T1: Cálculo Exacto de Insumos/Metro",
                "TXT-S4-M3-T2: Costo por Minuto y Margen Real",
                "TXT-S4-M3-T3: Cotización para Colegios y Pymes",
                "TXT-S4-M3-T4: Anticipos, Plazos y Contratos"
            ],
            "Módulo 19: Marca y Ventas": [
                "TXT-S4-M4-T1: Nombre, Etiqueta y Empaque",
                "TXT-S4-M4-T2: Fotografía de Prendas con Celular",
                "TXT-S4-M4-T3: Vender por WhatsApp y TikTok",
                "TXT-S4-M4-T4: Atención y Cambios Sin Perder"
            ],
            "Módulo 20: Taller y Egreso": [
                "TXT-S4-M5-T1: Distribución de un Taller en Casa",
                "TXT-S4-M5-T2: Inversión Inicial y Equipos Clave",
                "TXT-S4-M5-T3: Portafolio de Prendas Terminadas",
                "TXT-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "11. [GAS] Gastronomía, Repostería y Negocio de Comida": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Higiene y BPM": [
                "GAS-S1-M1-T1: Lavado, Uniforme y Orden en Cocina",
                "GAS-S1-M1-T2: Contaminación Cruzada y Tablas",
                "GAS-S1-M1-T3: Cadena de Frío y Conservación",
                "GAS-S1-M1-T4: Seguridad con Gas y Fuego"
            ],
            "Módulo 2: Cortes y Herramientas": [
                "GAS-S1-M2-T1: Cuchillos Esenciales y Afilado",
                "GAS-S1-M2-T2: Técnicas de Corte Seguras",
                "GAS-S1-M2-T3: Mise en Place Antes de Cocinar",
                "GAS-S1-M2-T4: Ahorro de Tiempo y Mermas"
            ],
            "Módulo 3: Métodos de Cocción": [
                "GAS-S1-M3-T1: Calor Húmedo vs. Calor Seco",
                "GAS-S1-M3-T2: Punto de Cocción en Carnes y Aves",
                "GAS-S1-M3-T3: Fondos, Caldos y Salsas Madre",
                "GAS-S1-M3-T4: Sabor, Sal y Balance Aromático"
            ],
            "Módulo 4: Cocina Diaria Rentable": [
                "GAS-S1-M4-T1: Sopas y Cremas Rendidoras",
                "GAS-S1-M4-T2: Segundos y Platos Económicos",
                "GAS-S1-M4-T3: Ensaladas Frescas y Aderezos",
                "GAS-S1-M4-T4: Porcionado Exacto para Negocio"
            ],
            "Módulo 5: Menú Semanal Base": [
                "GAS-S1-M5-T1: Diseñar Menú de 5 Días",
                "GAS-S1-M5-T2: Lista de Compras y Proveedores",
                "GAS-S1-M5-T3: Emplatado Limpio y Apetitoso",
                "GAS-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Panadería Artesanal": [
                "GAS-S2-M1-T1: Ingredientes y Función de Cada Uno",
                "GAS-S2-M1-T2: Amasado, Fermentado y Horneado",
                "GAS-S2-M1-T3: Panes de Casa y Salados",
                "GAS-S2-M1-T4: Conservación y Venta Fresca"
            ],
            "Módulo 7: Masas y Empanadas": [
                "GAS-S2-M2-T1: Masas Quebradas y Rellenas",
                "GAS-S2-M2-T2: Empanadas al Horno y Fritas",
                "GAS-S2-M2-T3: Masas Dulces y Roles",
                "GAS-S2-M2-T4: Armado en Lote para Eventos"
            ],
            "Módulo 8: Queques y Bizcochos": [
                "GAS-S2-M3-T1: Báscula, Tazas y Temperaturas",
                "GAS-S2-M3-T2: Bizcochuelo Esponjoso Base",
                "GAS-S2-M3-T3: Queques de Fruta, Cacao y Vainilla",
                "GAS-S2-M3-T4: Errores Comunes y Soluciones"
            ],
            "Módulo 9: Tortas y Decoración": [
                "GAS-S2-M4-T1: Almíbares y Rellenos Estables",
                "GAS-S2-M4-T2: Crema Chantilly y Ganache",
                "GAS-S2-M4-T3: Alisado, Boquillas y Presentación",
                "GAS-S2-M4-T4: Transporte Seguro de Tortas"
            ],
            "Módulo 10: Mesa Dulce Rentable": [
                "GAS-S2-M5-T1: Postres Fríos de Alta Rotación",
                "GAS-S2-M5-T2: Cajas para Fechas Especiales",
                "GAS-S2-M5-T3: Cálculo de Porciones por Evento",
                "GAS-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Comida Rápida Pro": [
                "GAS-S3-M1-T1: Salsas de la Casa Memorables",
                "GAS-S3-M1-T2: Hamburguesas y Sándwiches",
                "GAS-S3-M1-T3: Alitas, Broaster y Acompañantes",
                "GAS-S3-M1-T4: Rapidez en Horas Pico"
            ],
            "Módulo 12: Catering y Eventos": [
                "GAS-S3-M2-T1: Cálculo por Persona en Eventos",
                "GAS-S3-M2-T2: Bandejas Frías y Calientes",
                "GAS-S3-M2-T3: Armado, Higiene y Montaje",
                "GAS-S3-M2-T4: Alquiler/Coordinación de Menaje"
            ],
            "Módulo 13: Conservación y Batch": [
                "GAS-S3-M3-T1: Etiquetado con Fecha y Lote",
                "GAS-S3-M3-T2: Congelar Bases Sin Perder Sabor",
                "GAS-S3-M3-T3: Enfriamiento Rápido Seguro",
                "GAS-S3-M3-T4: Reducir Desperdicios en Cocina"
            ],
            "Módulo 14: Receta Estándar": [
                "GAS-S3-M4-T1: Ficha Técnica y Gramajes",
                "GAS-S3-M4-T2: Calcular Costo Unitario + Gas/Luz",
                "GAS-S3-M4-T3: Margen, Precio de Venta y Combos",
                "GAS-S3-M4-T4: Merma y Rendimiento Real"
            ],
            "Módulo 15: Menú Comercial": [
                "GAS-S3-M5-T1: Ingeniería de Menú (Platos Estrella)",
                "GAS-S3-M5-T2: Prueba de Degustación y Ajustes",
                "GAS-S3-M5-T3: Control Diario de Insumos",
                "GAS-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Empaque y Delivery": [
                "GAS-S4-M1-T1: Elegir Envases Térmicos y Eco",
                "GAS-S4-M1-T2: Separar Fríos, Calientes y Salsas",
                "GAS-S4-M1-T3: Sellado de Seguridad y Branding",
                "GAS-S4-M1-T4: Tiempos y Rutas de Entrega"
            ],
            "Módulo 17: Finanzas de Cocina": [
                "GAS-S4-M2-T1: Registro de Ventas y Egresos",
                "GAS-S4-M2-T2: Control de Inventario de Cocina",
                "GAS-S4-M2-T3: Punto de Equilibrio del Menú",
                "GAS-S4-M2-T4: Separar Ganancia de Capital"
            ],
            "Módulo 18: Marketing Gastronómico": [
                "GAS-S4-M3-T1: Fotografía de Comida con Celular",
                "GAS-S4-M3-T2: Ofertas de Lanzamiento y Combos",
                "GAS-S4-M3-T3: Pedidos Rápidos por WhatsApp",
                "GAS-S4-M3-T4: Fidelizar Clientes Frecuentes"
            ],
            "Módulo 19: Normas y Permisos": [
                "GAS-S4-M4-T1: Requisitos Sanitarios Base (Ref.)",
                "GAS-S4-M4-T2: Carnet de Manipulador y Limpieza",
                "GAS-S4-M4-T3: Alergias e Información al Cliente",
                "GAS-S4-M4-T4: Control de Plagas y Ventilación"
            ],
            "Módulo 20: Negocio de Comida": [
                "GAS-S4-M5-T1: Dark Kitchen vs. Local o Puesto",
                "GAS-S4-M5-T2: Inversión Inicial y Equipos (Bs.)",
                "GAS-S4-M5-T3: Menú Piloto + Venta de Prueba",
                "GAS-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "12. [BEL] Belleza Integral, Barbería y Estética": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Bioseguridad y Ética": [
                "BEL-S1-M1-T1: Higiene Personal y de Estación",
                "BEL-S1-M1-T2: Limpieza y Esterilización Real",
                "BEL-S1-M1-T3: Manejo Seguro de Filos y Residuos",
                "BEL-S1-M1-T4: Atención Respetuosa y Confianza"
            ],
            "Módulo 2: Piel y Cabello Base": [
                "BEL-S1-M2-T1: Tipos de Piel y Cuidados Base",
                "BEL-S1-M2-T2: Estructura y Tipos de Cabello",
                "BEL-S1-M2-T3: Ficha de Diagnóstico del Cliente",
                "BEL-S1-M2-T4: Cuándo Derivar a un Médico"
            ],
            "Módulo 3: Lavado y Tratamientos": [
                "BEL-S1-M3-T1: Técnica Correcta de Lavado",
                "BEL-S1-M3-T2: Mascarillas y Nutrición Capilar",
                "BEL-S1-M3-T3: Masaje Craneal Relajante",
                "BEL-S1-M3-T4: Recomendación de Cuidado en Casa"
            ],
            "Módulo 4: Secado y Peinados": [
                "BEL-S1-M4-T1: Protector Térmico y Temperaturas",
                "BEL-S1-M4-T2: Brushing Liso y con Volumen",
                "BEL-S1-M4-T3: Ondas y Planchado Sin Dañar",
                "BEL-S1-M4-T4: Peinados Rápidos de Diario"
            ],
            "Módulo 5: Estación Integrada": [
                "BEL-S1-M5-T1: Preparación y Cierre de Estación",
                "BEL-S1-M5-T2: Checklist de Bioseguridad Diaria",
                "BEL-S1-M5-T3: Precios Base de Cuidado (Bs.)",
                "BEL-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Corte Femenino Base": [
                "BEL-S2-M1-T1: Herramientas: Tijeras y Peines",
                "BEL-S2-M1-T2: División por Cuadrantes y Ángulos",
                "BEL-S2-M1-T3: Corte Recto, Capas y Flequillo",
                "BEL-S2-M1-T4: Acabado y Revisión de Simetría"
            ],
            "Módulo 7: Barbería Clásica": [
                "BEL-S2-M2-T1: Cuidado y Calibración de Máquinas",
                "BEL-S2-M2-T2: Corte Clásico y Tijera sobre Peine",
                "BEL-S2-M2-T3: Perfilado de Contornos y Patillas",
                "BEL-S2-M2-T4: Limpieza Post-Servicio Segura"
            ],
            "Módulo 8: Degradados y Barba": [
                "BEL-S2-M3-T1: Estructura de Low, Mid y High Fade",
                "BEL-S2-M3-T2: Borrado de Líneas Paso a Paso",
                "BEL-S2-M3-T3: Perfilado de Barba con Toalla Tibia",
                "BEL-S2-M3-T4: Cuidado de Piel Post-Afeitado"
            ],
            "Módulo 9: Peinados y Recogidos": [
                "BEL-S2-M4-T1: Trenzas Base y Variaciones",
                "BEL-S2-M4-T2: Recogidos Elegantes Paso a Paso",
                "BEL-S2-M4-T3: Fijación Duradera Sin Rigidez",
                "BEL-S2-M4-T4: Accesorios para Novias y 15 Años"
            ],
            "Módulo 10: Portafolio de Corte": [
                "BEL-S2-M5-T1: Antes/Después con Buena Luz",
                "BEL-S2-M5-T2: Tiempos Reales por Servicio",
                "BEL-S2-M5-T3: Manejo de Clientes Exigentes",
                "BEL-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Manicura y Esmaltado": [
                "BEL-S3-M1-T1: Anatomía y Salud de la Uña",
                "BEL-S3-M1-T2: Manicura Estética Paso a Paso",
                "BEL-S3-M1-T3: Esmaltado Clásico y Semipermanente",
                "BEL-S3-M1-T4: Retiro Seguro Sin Debilitar Uñas"
            ],
            "Módulo 12: Pedicura Estética": [
                "BEL-S3-M2-T1: Bioseguridad en Pedicura (Clave)",
                "BEL-S3-M2-T2: Hidratación, Limado y Exfoliación",
                "BEL-S3-M2-T3: Masaje de Pies y Esmaltado",
                "BEL-S3-M2-T4: Límites: Cuándo Derivar a Podólogo"
            ],
            "Módulo 13: Cejas y Pestañas": [
                "BEL-S3-M3-T1: Mapeo y Diseño de Cejas",
                "BEL-S3-M3-T2: Depilación Segura y Prueba Alergia",
                "BEL-S3-M3-T3: Maquillaje y Fijación de Cejas",
                "BEL-S3-M3-T4: Higiene Estricta en Área de Ojos"
            ],
            "Módulo 14: Maquillaje Social": [
                "BEL-S3-M4-T1: Preparación de Piel y Brochas",
                "BEL-S3-M4-T2: Bases, Contornos y Sellado",
                "BEL-S3-M4-T3: Ojos y Labios Día vs. Noche",
                "BEL-S3-M4-T4: Maquillaje para Fotos y Eventos"
            ],
            "Módulo 15: Paquetes de Eventos": [
                "BEL-S3-M5-T1: Armar Combo Cabello + Maquillaje",
                "BEL-S3-M5-T2: Lista de Maletín a Domicilio",
                "BEL-S3-M5-T3: Protocolos de Higiene en Maletín",
                "BEL-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Colorimetría Base": [
                "BEL-S4-M1-T1: Carta de Color y Tonos Naturales",
                "BEL-S4-M1-T2: Oxidantes, Volúmenes y Mezclas",
                "BEL-S4-M1-T3: Cubrimiento de Canas Seguro",
                "BEL-S4-M1-T4: Prueba de Mechón y Alergia"
            ],
            "Módulo 17: Tintes y Mechas Base": [
                "BEL-S4-M2-T1: Aplicación en Raíz, Medios y Puntas",
                "BEL-S4-M2-T2: Cuidados para No Maltratar Fibra",
                "BEL-S4-M2-T3: Matizado y Brillo Post-Color",
                "BEL-S4-M2-T4: Ventilación y Uso de Guantes"
            ],
            "Módulo 18: Estética Facial Base": [
                "BEL-S4-M3-T1: Rutina de Limpieza Profesional",
                "BEL-S4-M3-T2: Exfoliación Suave e Hidratación",
                "BEL-S4-M3-T3: Masaje Facial y Protección Solar",
                "BEL-S4-M3-T4: Límites Frente a Dermatología"
            ],
            "Módulo 19: Gestión de Salón": [
                "BEL-S4-M4-T1: Costo Real por Servicio (Insumos)",
                "BEL-S4-M4-T2: Agenda, Turnos y Anticipos (QR)",
                "BEL-S4-M4-T3: Control de Stock y Vencimientos",
                "BEL-S4-M4-T4: Atención y Fidelización WhatsApp"
            ],
            "Módulo 20: Salón Propio y Egreso": [
                "BEL-S4-M5-T1: Domicilio vs. Silla vs. Local",
                "BEL-S4-M5-T2: Inversión Inicial y Mobiliario (Bs.)",
                "BEL-S4-M5-T3: Catálogo Digital y Redes Locales",
                "BEL-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "13. [MUS] Música, Sonido y Producción Digital": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Ritmo y Pulso": [
                "MUS-S1-M1-T1: Pulso, Tempo y Figuras Rítmicas",
                "MUS-S1-M1-T2: Compases 4/4, 3/4 y 2/4",
                "MUS-S1-M1-T3: Practicar Siempre con Metrónomo",
                "MUS-S1-M1-T4: Patrones Rítmicos Latinos"
            ],
            "Módulo 2: Notas y Escalas": [
                "MUS-S1-M2-T1: Las 12 Notas y Cifrado Americano",
                "MUS-S1-M2-T2: Tonos, Semitonos y Alteraciones",
                "MUS-S1-M2-T3: Escala Mayor y Menor Natural",
                "MUS-S1-M2-T4: Encontrar la Tonalidad de un Tema"
            ],
            "Módulo 3: Acordes Prácticos": [
                "MUS-S1-M3-T1: Acordes Mayores, Menores y 7ª",
                "MUS-S1-M3-T2: Inversiones para Tocar Suave",
                "MUS-S1-M3-T3: Progresiones Pop y Folclore",
                "MUS-S1-M3-T4: Acompañar Canciones Reales"
            ],
            "Módulo 4: Entrenamiento Auditivo": [
                "MUS-S1-M4-T1: Escuchar Alturas y Dirección",
                "MUS-S1-M4-T2: Intervalos Fáciles por Canciones",
                "MUS-S1-M4-T3: Identificar Acorde Mayor vs. Menor",
                "MUS-S1-M4-T4: Sacar una Canción de Oído"
            ],
            "Módulo 5: Composición Inicial": [
                "MUS-S1-M5-T1: Estructura: Verso, Coro y Puente",
                "MUS-S1-M5-T2: Escribir Letra y Ritmo Natural",
                "MUS-S1-M5-T3: Grabar Maqueta en el Celular",
                "MUS-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Guitarra desde Cero": [
                "MUS-S2-M1-T1: Partes, Afinación y Postura",
                "MUS-S2-M1-T2: Acordes Abiertos Fundamentales",
                "MUS-S2-M1-T3: Cambios Limpios y Rasgueos",
                "MUS-S2-M1-T4: Tocar 3 Canciones Completas"
            ],
            "Módulo 7: Teclado Práctico": [
                "MUS-S2-M2-T1: Postura y Digitación en Teclado",
                "MUS-S2-M2-T2: Acordes con Mano Izquierda",
                "MUS-S2-M2-T3: Melodía y Ritmo en Mano Derecha",
                "MUS-S2-M2-T4: Acompañar Baladas y Cumbia"
            ],
            "Módulo 8: Canto y Respiración": [
                "MUS-S2-M3-T1: Cuidado de la Voz y Calentamiento",
                "MUS-S2-M3-T2: Respiración Diafragmática",
                "MUS-S2-M3-T3: Afinación, Dicción y Proyección",
                "MUS-S2-M3-T4: Evitar Fatiga y Daño Vocal"
            ],
            "Módulo 9: Ensamble y Grupo": [
                "MUS-S2-M4-T1: Roles de Cada Instrumento",
                "MUS-S2-M4-T2: Dinámica: Volumen y Silencios",
                "MUS-S2-M4-T3: Ensayo Eficiente con Objetivos",
                "MUS-S2-M4-T4: Preparar Repertorio de 20 Min."
            ],
            "Módulo 10: Muestra Musical": [
                "MUS-S2-M5-T1: Lista de Repertorio y Transiciones",
                "MUS-S2-M5-T2: Vencer los Nervios en Escenario",
                "MUS-S2-M5-T3: Grabación de Demo en Vivo",
                "MUS-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Fundamentos de Audio": [
                "MUS-S3-M1-T1: Qué es el Sonido (Hz y dB)",
                "MUS-S3-M1-T2: Micrófonos Dinámicos vs. Condenser",
                "MUS-S3-M1-T3: Protección Auditiva y Límites",
                "MUS-S3-M1-T4: Problemas de Eco y Rebote"
            ],
            "Módulo 12: Cables y Conectores": [
                "MUS-S3-M2-T1: Tipos de Cables y Balanceado",
                "MUS-S3-M2-T2: Adaptadores y Cajas Directas (DI)",
                "MUS-S3-M2-T3: Enrollado y Etiquetado de Cables",
                "MUS-S3-M2-T4: Detectar Ruidos y Falsos Contactos"
            ],
            "Módulo 13: Consola y Mezcladora": [
                "MUS-S3-M3-T1: Estructura de Ganancia Sin Saturar",
                "MUS-S3-M3-T2: Ecualización Básica por Voz/Inst.",
                "MUS-S3-M3-T3: Monitores y Retorno en Escenario",
                "MUS-S3-M3-T4: Evitar Acoples (Feedback)"
            ],
            "Módulo 14: Parlantes y Potencia": [
                "MUS-S3-M4-T1: Parlantes Activos vs. Pasivos",
                "MUS-S3-M4-T2: Subwoofer y Ubicación Correcta",
                "MUS-S3-M4-T3: Seguridad Eléctrica en Eventos",
                "MUS-S3-M4-T4: Checklist de Prueba de Sonido"
            ],
            "Módulo 15: Evento en Vivo": [
                "MUS-S3-M5-T1: Plan de Sonido (Stage Plot)",
                "MUS-S3-M5-T2: Operación Durante un Evento Real",
                "MUS-S3-M5-T3: Desmontaje y Resguardo de Equipos",
                "MUS-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Home Studio Básico": [
                "MUS-S4-M1-T1: Elegir Equipos Sin Gastar de Más",
                "MUS-S4-M1-T2: Tratar Acústica de un Cuarto",
                "MUS-S4-M1-T3: Interfaz de Audio y Monitoreo",
                "MUS-S4-M1-T4: Instalar y Configurar un DAW"
            ],
            "Módulo 17: Grabación Multipista": [
                "MUS-S4-M2-T1: Grabar Voz Limpia con Pop Filter",
                "MUS-S4-M2-T2: Grabar Guitarra y Línea Directa",
                "MUS-S4-M2-T3: Bases con MIDI y Baterías Virtuales",
                "MUS-S4-M2-T4: Organizar Pistas y Respaldos"
            ],
            "Módulo 18: Mezcla y Master Base": [
                "MUS-S4-M3-T1: Balance de Volúmenes y Paneo",
                "MUS-S4-M3-T2: EQ Correctiva y Compresión Suave",
                "MUS-S4-M3-T3: Reverb, Delay y Espacio",
                "MUS-S4-M3-T4: Exportar en WAV y MP3 Pro"
            ],
            "Módulo 19: Audio para Contenido": [
                "MUS-S4-M4-T1: Voz en Off para Redes y Radio",
                "MUS-S4-M4-T2: Música Libre de Derechos (Claves)",
                "MUS-S4-M4-T3: Crear Jingles Cortos para Negocios",
                "MUS-S4-M4-T4: Sonido Limpio para Video"
            ],
            "Módulo 20: Carrera y Egreso": [
                "MUS-S4-M5-T1: Precios: Eventos, Clases y Beats (Bs.)",
                "MUS-S4-M5-T2: Registro y Respeto a Derechos",
                "MUS-S4-M5-T3: Portafolio Digital de Demos",
                "MUS-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "14. [FOT] Fotografía, Video y Edición Profesional": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Composición Visual": [
                "FOT-S1-M1-T1: Qué Hace Impactante una Foto",
                "FOT-S1-M1-T2: Regla de Tercios y Simetría",
                "FOT-S1-M1-T3: Ángulos y Planos Narrativos",
                "FOT-S1-M1-T4: Limpiar Fondos y Distracciones"
            ],
            "Módulo 2: Triángulo Exposición": [
                "FOT-S1-M2-T1: Modo Automático vs. Manual/Pro",
                "FOT-S1-M2-T2: Apertura y Fondo Desenfocado",
                "FOT-S1-M2-T3: Velocidad y Congelar Movimiento",
                "FOT-S1-M2-T4: ISO y Control del Ruido Digital"
            ],
            "Módulo 3: Luz Natural y Color": [
                "FOT-S1-M3-T1: Luz Dura vs. Luz Suave",
                "FOT-S1-M3-T2: Usar Ventanas y Rebote Casero",
                "FOT-S1-M3-T3: Balance de Blancos y Tonos Reales",
                "FOT-S1-M3-T4: Fotografía en Interiores"
            ],
            "Módulo 4: Foto con Celular Pro": [
                "FOT-S1-M4-T1: Limpiar Lente y Bloquear Enfoque",
                "FOT-S1-M4-T2: Uso de Cuadrícula y Modo Pro",
                "FOT-S1-M4-T3: Fotos de Día y de Noche",
                "FOT-S1-M4-T4: Accesorios Útiles Económicos"
            ],
            "Módulo 5: Serie Fotográfica": [
                "FOT-S1-M5-T1: Elegir Tema y Coherencia Visual",
                "FOT-S1-M5-T2: Selección y Descarte Inteligente",
                "FOT-S1-M5-T3: Respaldo y Orden de Carpetas",
                "FOT-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Foto de Producto": [
                "FOT-S2-M1-T1: Preparar el Producto y Limpieza",
                "FOT-S2-M1-T2: Armar Mini Set en Casa",
                "FOT-S2-M1-T3: Comida, Ropa y Cosméticos",
                "FOT-S2-M1-T4: Fotos para Catálogo y WhatsApp"
            ],
            "Módulo 7: Retrato y Dirección": [
                "FOT-S2-M2-T1: Hacer Sentir Cómoda a la Persona",
                "FOT-S2-M2-T2: Luz para Favorecer el Rostro",
                "FOT-S2-M2-T3: Poses Simples para Mujeres/Hombres",
                "FOT-S2-M2-T4: Sesiones Familiares y 15 Años"
            ],
            "Módulo 8: Cobertura de Eventos": [
                "FOT-S2-M3-T1: Reunión Previa y Lista de Fotos",
                "FOT-S2-M3-T2: Baterías, Tarjetas y Doble Copia",
                "FOT-S2-M3-T3: Fotos en Poca Luz con Cuidado",
                "FOT-S2-M3-T4: Entrega Rápida y Profesional"
            ],
            "Módulo 9: Retoque Fotográfico": [
                "FOT-S2-M4-T1: Flujo en Lightroom / Snapseed",
                "FOT-S2-M4-T2: Exposición, Contraste y Color",
                "FOT-S2-M4-T3: Retoque Sutil Sin Deformar",
                "FOT-S2-M4-T4: Presets y Consistencia de Serie"
            ],
            "Módulo 10: Portafolio Inicial": [
                "FOT-S2-M5-T1: Elegir tus 15 Mejores Fotos",
                "FOT-S2-M5-T2: Galería Web o PDF Limpio",
                "FOT-S2-M5-T3: Marca de Agua y Derechos",
                "FOT-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Guion y Tomas": [
                "FOT-S3-M1-T1: Estructura: Gancho, Valor y Cierre",
                "FOT-S3-M1-T2: Lista de Tomas (A-Roll / B-Roll)",
                "FOT-S3-M1-T3: Storyboard Simple en Papel",
                "FOT-S3-M1-T4: Evitar Improvisación Costosa"
            ],
            "Módulo 12: Grabación Estable": [
                "FOT-S3-M2-T1: 24, 30 y 60 FPS (Cuándo Usar)",
                "FOT-S3-M2-T2: Regla del Doble de Obturación",
                "FOT-S3-M2-T3: Movimientos Suaves a Mano/Trípode",
                "FOT-S3-M2-T4: Grabar en 9:16 y 16:9"
            ],
            "Módulo 13: Audio para Video": [
                "FOT-S3-M3-T1: El Audio es el 50% del Video",
                "FOT-S3-M3-T2: Corbatero, Direccional y Distancia",
                "FOT-S3-M3-T3: Reducir Viento y Eco al Grabar",
                "FOT-S3-M3-T4: Sincronizar Voz y Música"
            ],
            "Módulo 14: Iluminación de Video": [
                "FOT-S3-M4-T1: Luz Principal, Relleno y Contraluz",
                "FOT-S3-M4-T2: Aros, Paneles LED y Difusores",
                "FOT-S3-M4-T3: Evitar Parpadeo (Flicker)",
                "FOT-S3-M4-T4: Crear Ambientes Cálidos/Fríos"
            ],
            "Módulo 15: Rodaje Comercial": [
                "FOT-S3-M5-T1: Coordinar Locación y Tiempos",
                "FOT-S3-M5-T2: Checklist de Rodaje Completo",
                "FOT-S3-M5-T3: Respaldo Inmediato de Clips",
                "FOT-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Edición Narrativa": [
                "FOT-S4-M1-T1: Ordenar Clips y Proxy Rápido",
                "FOT-S4-M1-T2: Cortes en Movimiento (J y L)",
                "FOT-S4-M1-T3: Estructura Para Redes y YouTube",
                "FOT-S4-M1-T4: CapCut Pro vs. DaVinci Resolve"
            ],
            "Módulo 17: Color y Corrección": [
                "FOT-S4-M2-T1: Corrección Primaria (Luz y Blanco)",
                "FOT-S4-M2-T2: Igualar Dos Cámaras Distintas",
                "FOT-S4-M2-T3: LUTs y Etalonaje Con Gusto",
                "FOT-S4-M2-T4: Cuidar Tonos de Piel Naturales"
            ],
            "Módulo 18: Títulos y Mezcla": [
                "FOT-S4-M3-T1: Títulos Limpios y Zona Segura",
                "FOT-S4-M3-T2: Subtítulos que Retienen Atención",
                "FOT-S4-M3-T3: Efectos de Sonido y Volumen",
                "FOT-S4-M3-T4: Exportación Óptima Sin Perder Calidad"
            ],
            "Módulo 19: Gestión y Ética": [
                "FOT-S4-M4-T1: Regla 3-2-1 para Fotos y Videos",
                "FOT-S4-M4-T2: Permiso de Uso de Imagen",
                "FOT-S4-M4-T3: Música Con Licencia Segura",
                "FOT-S4-M4-T4: Entregas Puntuales al Cliente"
            ],
            "Módulo 20: Negocio y Egreso": [
                "FOT-S4-M5-T1: Tarifas de Foto, Video y Reels (Bs.)",
                "FOT-S4-M5-T2: Contratos y Anticipos Claros",
                "FOT-S4-M5-T3: Showreel / Portafolio Final",
                "FOT-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "15. [VET] Auxiliar Veterinario y Estética Canina": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Rol y Ética Animal": [
                "VET-S1-M1-T1: Alcance del Auxiliar vs. Médico",
                "VET-S1-M1-T2: Las 5 Libertades del Bienestar",
                "VET-S1-M1-T3: Trato Compasivo y Sin Maltrato",
                "VET-S1-M1-T4: Comunicación Clara con Tutores"
            ],
            "Módulo 2: Anatomía Básica": [
                "VET-S1-M2-T1: Órganos y Sistemas Principales",
                "VET-S1-M2-T2: Dientes, Piel, Pelaje y Uñas",
                "VET-S1-M2-T3: Signos Vitales Normales (Ref.)",
                "VET-S1-M2-T4: Lenguaje Corporal y Estrés"
            ],
            "Módulo 3: Manejo y Sujeción": [
                "VET-S1-M3-T1: Aproximación Segura y Calma",
                "VET-S1-M3-T2: Uso Responsable de Bozales",
                "VET-S1-M3-T3: Manejo Suave de Gatos",
                "VET-S1-M3-T4: Prevención de Mordeduras y Araños"
            ],
            "Módulo 4: Bioseguridad Clínica": [
                "VET-S1-M4-T1: Lavado y Desinfección de Mesas",
                "VET-S1-M4-T2: Limpieza de Jaulas y Herramientas",
                "VET-S1-M4-T3: Prevención de Zoonosis Comunes",
                "VET-S1-M4-T4: Manejo Seguro de Residuos"
            ],
            "Módulo 5: Atención Inicial": [
                "VET-S1-M5-T1: Tomar Datos de Mascota y Tutor",
                "VET-S1-M5-T2: Observación Visual Sin Diagnosticar",
                "VET-S1-M5-T3: Derivar Urgencias al Veterinario",
                "VET-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Cosmética e Higiene": [
                "VET-S2-M1-T1: Tipos de Pelaje y Frecuencia",
                "VET-S2-M1-T2: Elegir Shampoo Seguro por Piel",
                "VET-S2-M1-T3: Protección de Oídos y Ojos",
                "VET-S2-M1-T4: Detectar Pulgas o Irritaciones"
            ],
            "Módulo 7: Baño y Secado Pro": [
                "VET-S2-M2-T1: Cepillado Previo al Baño",
                "VET-S2-M2-T2: Baño en 2 Pasos y Enjuague Total",
                "VET-S2-M2-T3: Secado Seguro Sin Quemar",
                "VET-S2-M2-T4: Desenredo Sin Tirar ni Lastimar"
            ],
            "Módulo 8: Uñas, Oídos y Dientes": [
                "VET-S2-M3-T1: Corte Seguro de Uñas (Vena)",
                "VET-S2-M3-T2: Limpieza Externa de Oídos",
                "VET-S2-M3-T3: Higiene Bucal Preventiva",
                "VET-S2-M3-T4: Cuándo Detener y Derivar"
            ],
            "Módulo 9: Peluquería Canina": [
                "VET-S2-M4-T1: Herramientas y Cuidado de Cuchillas",
                "VET-S2-M4-T2: Cortes Higiénicos y de Verano",
                "VET-S2-M4-T3: Arreglo de Patas, Cara y Cola",
                "VET-S2-M4-T4: Acabados Suaves y Seguros"
            ],
            "Módulo 10: Estética Emprendida": [
                "VET-S2-M5-T1: Flujo Completo de Cita Canina",
                "VET-S2-M5-T2: Ambiente Tranquilo Sin Estrés",
                "VET-S2-M5-T3: Tarifas por Tamaño y Manto (Bs.)",
                "VET-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Nutrición Práctica": [
                "VET-S3-M1-T1: Necesidades: Cachorro a Senior",
                "VET-S3-M1-T2: Leer Etiquetas de Alimento",
                "VET-S3-M1-T3: Alimentos Prohibidos y Tóxicos",
                "VET-S3-M1-T4: Hidratación y Control de Peso"
            ],
            "Módulo 12: Prevención Sanitaria": [
                "VET-S3-M2-T1: Por Qué es Clave Vacunar (Ref.)",
                "VET-S3-M2-T2: Control de Parásitos Externos",
                "VET-S3-M2-T3: Importancia del Carnet Sanitario",
                "VET-S3-M2-T4: Nunca Automedicar Mascotas"
            ],
            "Módulo 13: Animales de Granja": [
                "VET-S3-M3-T1: Higiene y Agua en Aves y Cuyes",
                "VET-S3-M3-T2: Cuidados Básicos de Conejos",
                "VET-S3-M3-T3: Limpieza de Corrales y Bioseguridad",
                "VET-S3-M3-T4: Señales de Alerta para Llamar Vet."
            ],
            "Módulo 14: Cuidados en Casa": [
                "VET-S3-M4-T1: Acondicionar Casa para Cachorro",
                "VET-S3-M4-T2: Paseo Seguro y Enriquecimiento",
                "VET-S3-M4-T3: Cuidados del Perro/Gato Mayor",
                "VET-S3-M4-T4: Guía de Orientación al Tutor"
            ],
            "Módulo 15: Plan Preventivo": [
                "VET-S3-M5-T1: Ficha de Seguimiento Preventivo",
                "VET-S3-M5-T2: Taller Breve para Tutores",
                "VET-S3-M5-T3: Registro de Peluquería y Cuidados",
                "VET-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Primeros Auxilios Base": [
                "VET-S4-M1-T1: Botiquín Básico (Sin Fármacos)",
                "VET-S4-M1-T2: Controlar Sangrado y Golpe Calor",
                "VET-S4-M1-T3: Intoxicación: Qué NO Hacer",
                "VET-S4-M1-T4: Traslado Seguro de Emergencia"
            ],
            "Módulo 17: Apoyo en Veterinaria": [
                "VET-S4-M2-T1: Atención Empática en Recepción",
                "VET-S4-M2-T2: Agenda de Citas y Recordatorios",
                "VET-S4-M2-T3: Orden de Historias y Carnets",
                "VET-S4-M2-T4: Inventario de Alimentos/Accesorios"
            ],
            "Módulo 18: Hotel y Paseos": [
                "VET-S4-M3-T1: Protocolos de Paseo con Correa",
                "VET-S4-M3-T2: Guardería Diurna Segura",
                "VET-S4-M3-T3: Contratos y Ficha de Emergencia",
                "VET-S4-M3-T4: Fotos y Reporte Diario al Tutor"
            ],
            "Módulo 19: Gestión y Costos (Bs.)": [
                "VET-S4-M4-T1: Costo Real por Baño y Corte (Bs.)",
                "VET-S4-M4-T2: Bioseguridad en Local o Domicilio",
                "VET-S4-M4-T3: Marketing Responsable de Mascotas",
                "VET-S4-M4-T4: Fidelización y Citas Mensuales"
            ],
            "Módulo 20: Negocio y Egreso": [
                "VET-S4-M5-T1: Armar Salón o Servicio Móvil",
                "VET-S4-M5-T2: Portafolio de Bienestar y Estética",
                "VET-S4-M5-T3: Compromiso Ético y Legal",
                "VET-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    },
    "16. [FIS] Masoterapia y Asistente en Rehabilitación": {
        "Semestre 1 — Nivel Técnico Básico": {
            "Módulo 1: Rol y Límites Éticos": [
                "FIS-S1-M1-T1: Alcance de Masoterapia y Apoyo",
                "FIS-S1-M1-T2: Qué Solo Hace el Fisioterapeuta",
                "FIS-S1-M1-T3: Consentimiento y Trato Digno",
                "FIS-S1-M1-T4: Señales de Alerta (Derivar Médico)"
            ],
            "Módulo 2: Anatomía Funcional": [
                "FIS-S1-M2-T1: Planos y Movimientos del Cuerpo",
                "FIS-S1-M2-T2: Principales Grupos Musculares",
                "FIS-S1-M2-T3: Columna Vertebral y Postura",
                "FIS-S1-M2-T4: Puntos Sensibles a Evitar"
            ],
            "Módulo 3: Bioseguridad e Higiene": [
                "FIS-S1-M3-T1: Preparación Higiénica de Cabina",
                "FIS-S1-M3-T2: Desinfección de Camilla y Manos",
                "FIS-S1-M3-T3: Aceites Seguros y Prueba Alergia",
                "FIS-S1-M3-T4: Temperatura, Luz y Privacidad"
            ],
            "Módulo 4: Ergonomía del Terapeuta": [
                "FIS-S1-M4-T1: Postura Correcta Frente a Camilla",
                "FIS-S1-M4-T2: Usar el Peso del Cuerpo",
                "FIS-S1-M4-T3: Ejercicios para Cuidar tus Manos",
                "FIS-S1-M4-T4: Descansos y Prevención de Fatiga"
            ],
            "Módulo 5: Ficha de Bienestar": [
                "FIS-S1-M5-T1: Llenar Ficha de Usuario",
                "FIS-S1-M5-T2: Contraindicaciones Absolutas",
                "FIS-S1-M5-T3: Organizar Sesión Paso a Paso",
                "FIS-S1-M5-T4: Proyecto Integrador Básico (100 pts)"
            ]
        },
        "Semestre 2 — Nivel Técnico Auxiliar": {
            "Módulo 6: Maniobras Base": [
                "FIS-S2-M1-T1: Ritmo, Presión y Fluidez",
                "FIS-S2-M1-T2: Roce Superficial y Profundo",
                "FIS-S2-M1-T3: Amasamiento y Fricciones Seguras",
                "FIS-S2-M1-T4: Cierre y Relajación Final"
            ],
            "Módulo 7: Espalda y Cuello": [
                "FIS-S2-M2-T1: Tensión Común en Trapecios",
                "FIS-S2-M2-T2: Secuencia Segura de Espalda",
                "FIS-S2-M2-T3: Cuidado Extremo en Zona Cervical",
                "FIS-S2-M2-T4: Respiración Guiada del Usuario"
            ],
            "Módulo 8: Brazos y Piernas": [
                "FIS-S2-M3-T1: Masaje Suave en Extremidades",
                "FIS-S2-M3-T2: Alivio de Piernas Cansadas",
                "FIS-S2-M3-T3: Masaje de Manos y Pies",
                "FIS-S2-M3-T4: Contraindicaciones Vasculares"
            ],
            "Módulo 9: Masaje en Silla": [
                "FIS-S2-M4-T1: Ventajas del Masaje Exprés",
                "FIS-S2-M4-T2: Secuencia de 15 Min. en Silla",
                "FIS-S2-M4-T3: Protocolo de Higiene Rápido",
                "FIS-S2-M4-T4: Paquetes para Empresas Locales"
            ],
            "Módulo 10: Sesión Completa": [
                "FIS-S2-M5-T1: Integrar Cuerpo Completo",
                "FIS-S2-M5-T2: Comunicación Durante la Sesión",
                "FIS-S2-M5-T3: Recomendación de Hidratación",
                "FIS-S2-M5-T4: Proyecto Integrador Auxiliar (100 pts)"
            ]
        },
        "Semestre 3 — Nivel Técnico Medio I": {
            "Módulo 11: Deportivo Preventivo": [
                "FIS-S3-M1-T1: Diferencia Pre vs. Post Ejercicio",
                "FIS-S3-M1-T2: Preparación Muscular Suave",
                "FIS-S3-M1-T3: Descarga Post-Entreno (Sano)",
                "FIS-S3-M1-T4: No Tratar Desgarros ni Fracturas"
            ],
            "Módulo 12: Estiramientos Suaves": [
                "FIS-S3-M2-T1: Principios de Estiramiento Seguro",
                "FIS-S3-M2-T2: Estiramientos de Cuello y Hombros",
                "FIS-S3-M2-T3: Cadera, Espalda y Piernas",
                "FIS-S3-M2-T4: Respetar Siempre el Límite de Dolor"
            ],
            "Módulo 13: Ergonomía Laboral": [
                "FIS-S3-M3-T1: Postura en Computadora y Celular",
                "FIS-S3-M3-T2: Higiene de Columna al Cargar Peso",
                "FIS-S3-M3-T3: Rutina de Pausas Activas (5 Min.)",
                "FIS-S3-M3-T4: Talleres para Oficinas y Negocios"
            ],
            "Módulo 14: Adulto Mayor": [
                "FIS-S3-M4-T1: Cambios Físicos en la Edad Mayor",
                "FIS-S3-M4-T2: Prevención de Caídas en el Hogar",
                "FIS-S3-M4-T3: Movilidad Suave Supervisada",
                "FIS-S3-M4-T4: Empatía, Paciencia y Seguridad"
            ],
            "Módulo 15: Programa de Bienestar": [
                "FIS-S3-M5-T1: Evaluación de Hábitos Posturales",
                "FIS-S3-M5-T2: Armar Plan de Bienestar Semanal",
                "FIS-S3-M5-T3: Registro de Sensación y Avances",
                "FIS-S3-M5-T4: Proyecto Integrador Medio I (100 pts)"
            ]
        },
        "Semestre 4 — Nivel Técnico Medio II": {
            "Módulo 16: Apoyo en Consultorio": [
                "FIS-S4-M1-T1: Rol de Asistente Bajo Dirección",
                "FIS-S4-M1-T2: Agenda, Cobros y Sala Ordenada",
                "FIS-S4-M1-T3: Registro de Asistencia y Fichas",
                "FIS-S4-M1-T4: Ética y Confidencialidad Clínica"
            ],
            "Módulo 17: Agentes Físicos (Ref.)": [
                "FIS-S4-M2-T1: Nociones de Frío vs. Calor",
                "FIS-S4-M2-T2: Prevención de Quemaduras",
                "FIS-S4-M2-T3: Cuándo NO Aplicar Calor/Frío",
                "FIS-S4-M2-T4: Solo Bajo Indicación Profesional"
            ],
            "Módulo 18: Gestión y Costos (Bs.)": [
                "FIS-S4-M3-T1: Costo de Aceites, Toallas y Tiempo",
                "FIS-S4-M3-T2: Tarifas de Sesiones y Bonos (Bs.)",
                "FIS-S4-M3-T3: Agenda y Confirmación WhatsApp",
                "FIS-S4-M3-T4: Control de Inventario e Higiene"
            ],
            "Módulo 19: Marketing Responsable": [
                "FIS-S4-M4-T1: Explicar Beneficios Reales",
                "FIS-S4-M4-T2: Nunca Prometer «Curar Enfermedad»",
                "FIS-S4-M4-T3: Contenido Educativo de Postura",
                "FIS-S4-M4-T4: Reseñas Reales y Confianza"
            ],
            "Módulo 20: Centro de Bienestar": [
                "FIS-S4-M5-T1: Cabina en Casa vs. Domicilio",
                "FIS-S4-M5-T2: Equipamiento Inicial (Bs.)",
                "FIS-S4-M5-T3: Demostración Práctica Completa",
                "FIS-S4-M5-T4: Proyecto Final y Defensa (100 pts)"
            ]
        }
    }
};

const PROMPT_AUDIO = `Actúen como presentadores expertos en tecnología y generen un análisis de audio extenso, profundo y muy completo. Identifiquen y extraigan automáticamente el tema principal del documento cargado. La conversación debe estar dirigida a todos los estudiantes y al público en general de la Academia Educativa EduConnectRuben.
Directrices estrictas de locución y lenguaje:
1. Secuencia de Apertura Obligatoria:
•	Voz Masculina Primero: Es absolutamente obligatorio que el presentador MASCULINO sea el primero en hablar dando la bienvenida.
•	Tema y Puntos Clave: Inmediatamente después de la bienvenida, anuncien con entusiasmo de qué van a hablar (el tema principal extraído del documento) y hagan un resumen rápido, claro y atractivo de los puntos más importantes que se analizarán.
•	Identidad y Autoridad: Preséntense con total naturalidad como los locutores o presentadores expertos de este espacio. Aclaren al principio y al finalizar el audio que están analizando y desglosando una clase magistral íntegramente creada, diseñada y estructurada por el Profesor Rubén Condori, docente y fundador de la academia. Denle absolutamente todo el crédito inicial como el autor intelectual y guía de este material educativo.
2. Estructura Pedagógica Obligatoria (Los 4 Momentos): A lo largo de la conversación, deben dividir, estructurar y mencionar explícitamente los cuatro momentos metodológicos en este orden: TEORÍA, PRÁCTICA, VALORACIÓN y PRODUCCIÓN. Asegúrense de guiar a los estudiantes a través de cada uno de estos momentos, anunciando claramente de forma hablada cuando pasan de un momento a otro para que el estudiante no se confunda.
3. Regla CRÍTICA de Lectura (Cero palabras de acción): Tienen ESTRICTAMENTE PROHIBIDO decir, escribir o incluir la palabra "pausa", "silencio", "respira" o usar corchetes con indicaciones. Si lo hacen, el motor de audio lo leerá en voz alta. Para generar silencios naturales, disminuir la velocidad o simular respiraciones, utilicen EXCLUSIVAMENTE puntos suspensivos (...) y comas.
4. Restricción de idioma: Tienen terminantemente prohibido usar español de España. Cero uso de 'vosotros', 'os', 'sois', 'estáis', 'habéis', 'tenéis', 'podéis', 'vais', 'queréis', 'mirad', 'fijaos', 'haced', 'poned', 'escuchad', 'recordad', 'imaginad', 'pulsad', 'clicad', 'coged', 'chavales', 'hostia', 'guay', 'mola', 'flipa', 'curro', 'currar', 'ordenador', 'fichero', 'a por ello', 'vale'.
5. Acento y Tono: Utilicen un español latino neutro, profesional y cálido, con un trato de 'ustedes' o 'tú'. El ritmo debe ser notoriamente pausado, tranquilo y reflexivo.
6. Profundidad: Desglosen cada concepto paso a paso con analogías aplicadas al contexto de Santa Cruz, Bolivia.
7. LÍMITE DE EXTENSIÓN (¡CRÍTICO!): Desarrollen la conversación de forma extremadamente exhaustiva, detallada y profunda para garantizar que el audio final generado alcance una duración obligatoria de 25 MINUTOS. Tienen estrictamente prohibido resumir, omitir detalles o hacer un audio corto. Explayen al máximo cada concepto.
8. Cierre y Despedida: Al despedirse, es VITAL que vuelvan a mencionar al Profesor Rubén Condori, recordando a los estudiantes que esta sesión de audio fue posible gracias a su diseño curricular.`;


const PROMPT_VIDEO = `¡REGLA DE MÁXIMA PRIORIDAD!: Todo el audio, la voz del narrador y los textos en pantalla deben generarse estrictamente en idioma español latino. Tienes terminantemente prohibido el inglés.
Actúa como mi guionista técnico audiovisual experto. Identifica automáticamente el tema central del documento adjunto y convierte la teoría en un guion largo, completo y exhaustivo para una clase magistral en video dirigida a todos los estudiantes de la Academia Educativa EduConnectRuben, sin importar su nivel de conocimientos.
Reglas de oro del guion:
1.	Perfil del Presentador (Obligatorio): El narrador y presentador debe ser un HOMBRE (voz masculina adulta) de principio a fin.
2.	Idioma y Tono: Español latinoamericano (Bolivia). Prohibido el español de España. Ritmo pausado y reflexivo.
3.	Estructura Pedagógica Obligatoria (Los 4 Momentos): Es obligatorio que el guion se divida y mencione explícitamente los cuatro momentos metodológicos bolivianos en este orden: TEORÍA, PRÁCTICA, VALORACIÓN y PRODUCCIÓN.
4.	Secuencia de Apertura (Obligatoria):
Paso 1: Anuncia el tema central y resume los puntos clave.
Paso 2: Preséntate con naturalidad como el locutor experto encargado de la narración.
Paso 3: Otorga el crédito absoluto: Menciona que esta clase ha sido íntegramente diseñada y estructurada por su autor intelectual, el Prof. Rubén Condori, docente y fundador de la academia. (Prohibido decir "no soy el profesor", simplemente asumir el rol de locutor).
5.	LÍMITE DE EXTENSIÓN (¡CRÍTICO!): Debes generar EXACTAMENTE 25 escenas exhaustivas y detalladas. Tienes estrictamente prohibido generar menos de 25 escenas. El objetivo obligatorio es garantizar que el guion alcance una duración mínima de 25 MINUTOS de locución fluida. Explaya y profundiza cada concepto para no quedarte corto.
Estructura requerida por cada escena:
Para cada escena detallada, debes incluir obligatoriamente:
•	[INDICACIÓN VISUAL]: Fondo del video siempre azul cielo. El título del tema y los nombres de los 4 momentos metodológicos (TEORÍA, PRÁCTICA, VALORACIÓN y PRODUCCIÓN) deben aparecer siempre en color ROJO y en tamaño grande al centro para evitar confusiones. Incluye detalles sobre código, diagramas y esquemas.
•	[LOCUCIÓN DEL PRESENTADOR - VOZ MASCULINA]: Las palabras exactas que el narrador dirá en español. El narrador debe anunciar cada momento metodológico antes de explicarlo (Ej: "Pasemos ahora al momento de la TEORÍA...").
•	[MARCAS DE RITMO Y TONO]: Indicaciones de dirección (no se leen en voz alta) como [Hablar lento] o [Acento cruceño/boliviano]. EXTREMA MODERACIÓN: Prohibido usar o repetir la palabra "pausa". Usa puntos suspensivos (...) para los silencios naturales dentro de la locución.
Cierre del Video: Finaliza reforzando que todo el contenido técnico y curricular es autoría del Profesor Rubén Condori y despídete con calidez boliviana.`;

const PROMPT_MAPA = `Actúa como mi asistente pedagógico. Identifica el tema principal de los documentos y genera un esquema conceptual en texto estrictamente vertical (de arriba hacia abajo).

Aplica las siguientes reglas:

Jerarquía visual: Usa sangrías, viñetas y saltos de línea para simular un mapa mental vertical. El tema principal debe ser el nodo superior.

Conceptos integrados: Debajo de cada título o subtítulo, incluye una explicación breve (máximo 1 o 2 líneas).

Exclusividad de fuente: Limítate a usar la información de los documentos cargados.`;

const PROMPT_TARJETAS = `Actúa como mi asistente pedagógico experto. Identifica automáticamente el tema principal y los conceptos clave de cualquier documento cargado. Basado exclusivamente en esa información, genera EXACTAMENTE 15 TARJETAS DIDÁCTICAS para mis estudiantes de la Academia Educativa EduConnectRuben. Tienes prohibido generar una cantidad menor.

REGLAS DE FORMATO ESTRICTAS:

Idioma: Español latino (Bolivia). Terminantemente prohibido usar modismos de España.

Parte delantera (Anverso - TIPO PREGUNTA OBLIGATORIO): Tienes prohibido poner solo títulos o fragmentos de código. El anverso debe formularse EXCLUSIVAMENTE como una pregunta de evaluación, corta y muy directa (ejemplo: "¿Para qué sirve exactamente esta herramienta/concepto?" o "¿Qué función cumple esta estructura en el sistema?").

Parte trasera (Reverso): Tienes PROHIBIDO dar definiciones de diccionario aburridas. Responde a la pregunta con una explicación directa acompañada de una analogía práctica de la vida real que cualquier persona o estudiante en Santa Cruz entendería al instante.

Longitud (CRÍTICO): El reverso debe tener como MÁXIMO 2 o 3 oraciones cortas. Debe ser rápido de leer y fácil de memorizar.`;

const PROMPT_CUESTIONARIO = `Actúa como mi asistente de evaluación técnica. Identifica automáticamente el tema principal del documento adjunto y diseña un cuestionario de EXACTAMENTE 15 PREGUNTAS para mis estudiantes de la Academia Educativa EduConnectRuben.

REGLAS ESTRICTAS DE EVALUACIÓN:

Idioma y tono: Español latino (Bolivia). Dirígete a los estudiantes como 'ustedes'. Terminantemente prohibido usar modismos de España.

Enfoque Práctico (Cero memorización): Tienes prohibido hacer preguntas teóricas de diccionario (Ej: "¿Qué es...?"). Diseña preguntas basadas en casos de estudio, depuración de errores lógicos o escenarios de la vida real que cualquier persona en Santa Cruz enfrentaría en su día a día.

Variedad Obligatoria (5 de cada tipo): Debes generar exactamente 5 preguntas de Verdadero/Falso, 5 preguntas de Opción Múltiple (una sola respuesta correcta) y 5 preguntas de Selección Múltiple (varias respuestas correctas). Mezcla todos los tipos de forma aleatoria a lo largo de la evaluación.

Trampas Técnicas (Distractores): Crea opciones incorrectas que no sean evidentes; deben representar errores comunes, de lógica o de sintaxis que suelen cometer los estudiantes y profesionales principiantes.

Retroalimentación: Al final de cada pregunta, incluye una justificación técnica clara detallando por qué esa es la respuesta correcta y por qué los distractores fallan.

Formato Limpio: Entrega el cuestionario estructurado en texto normal de lectura. Marca claramente la opción correcta. NO utilices formatos de código para exportar a plataformas virtuales (como Aiken o GIFT).`;


function formatText(text) {
    return text.replace(/_/g, ' ');
}

function generateSlidePrompt(carrera, nivel, modulo, tema = "") {
    let trato = "Técnico";
    if (nivel.toLowerCase().includes("básico")) trato = "Técnico Básico";
    else if (nivel.toLowerCase().includes("auxiliar")) trato = "Técnico Auxiliar";
    else if (nivel.toLowerCase().includes("medio ii")) trato = "Técnico Medio II";
    else if (nivel.toLowerCase().includes("medio i")) trato = "Técnico Medio I";

    const gestion = new Date().getFullYear();
    const temaLimpio = tema ? tema.replace(/^[A-Z]{2,4}-S\d+-M\d+-T\d+:\s*/i, "") : "";
    const introTema = tema
        ? `Desarrolla una presentación de diapositivas extensa, profesional, visualmente espectacular y de altísimo impacto enfocada específicamente en el tema "${temaLimpio}" (${tema}), basándote en los documentos cargados.`
        : `Identifica automáticamente el tema central de los documentos cargados para estructurar una presentación de diapositivas extensa, profesional, visualmente espectacular y de altísimo impacto.`;
    const lineaTemaDatos = tema ? `\n- Tema: ${tema}` : "";
    const tituloCaratula = tema
        ? `1. Título del Tema (Arriba y al Centro): Usa exactamente "${temaLimpio}" en tamaño EXTRAGRANDE, negrita, color BLANCO brillante (#FFFFFF) con sutil resplandor o línea de acento en CELESTE neón (#38BDF8) para máximo contraste sobre el fondo azul oscuro.`
        : `1. Título del Tema (Arriba y al Centro): En tamaño EXTRAGRANDE, negrita, color BLANCO brillante (#FFFFFF) con sutil resplandor o línea de acento en CELESTE neón (#38BDF8) para máximo contraste sobre el fondo azul oscuro.`;

    return `Actúa como mi asistente experto en diseño curricular técnico-tecnológico y director de arte visual. ${introTema}

DATOS DEL MÓDULO:
- Carrera: ${carrera}
- Nivel: ${trato}
- ${modulo}${lineaTemaDatos}
- Academia: EduConnectRuben
- Profesor: Rubén Condori
- Gestión: ${gestion}

REGLAS ESTRICTAS DE REDACCIÓN Y FORMATO:
• Restricción de idioma: Todo en español latino (Bolivia). Terminantemente prohibido el español de España.
• Extensión Obligatoria (ANTI-RESUMEN): LÍMITE ESTRICTO: Debes generar EXACTAMENTE 15 DIAPOSITIVAS en total, ni una más, ni una menos. Tienes prohibido sobrepasar o no alcanzar este número exacto. Divide estas 15 diapositivas proporcionalmente entre los momentos metodológicos, asegurando que el momento de TEORÍA sea el más extenso y profundo.
• Momentos Metodológicos: Estructura la clase estrictamente en este orden: TEORÍA, PRÁCTICA, VALORACIÓN y PRODUCCIÓN. Los títulos de estos momentos deben ir en MAYÚSCULAS, CENTRADOS y en color ROJO CORAL luminoso (#F87171) para que resalten con fuerza y elegancia sobre el fondo oscuro.
• Dirección Visual ESPECTACULAR (Tema Oscuro Tecnológico):
  - Fondo obligatorio en TODAS las diapositivas (incluida la carátula): degradado elegante en AZUL OSCURO profundo (azul medianoche #0B132B hacia azul pizarra #162447), con sutiles acentos de luz azul/celeste difuminados en las esquinas y estilo moderno tipo "glassmorphism" (tarjetas translúcidas oscuras con borde fino iluminado). Prohibidos fondos blancos, claros o grises planos.
  - Contraste garantizado: texto principal siempre en BLANCO suave (#F8FAFC), títulos de sección en CELESTE neón (#38BDF8), detalles clave en AMARILLO dorado (#FACC15) y acentos positivos en VERDE esmeralda (#34D399).
  - Tipografía moderna sans-serif (estilo Inter, Montserrat o Poppins), limpia, jerarquizada y con amplio espacio respirable. Evita saturar la pantalla con párrafos largos.
• Adaptación Curricular: Si el documento es teórico, propón actividades prácticas y de producción acordes al contexto real de cualquier estudiante o profesional en Santa Cruz, Bolivia y Latinoamérica.

FORMATO OBLIGATORIO DE LA CARÁTULA (DIAPOSITIVA 1):
La carátula debe verse cinematográfica e impactante, ocupando el 90% de la diapositiva, con la información centrada dentro de un diseño equilibrado y organizado de forma vertical (en filas):
${tituloCaratula}
2. Módulo (Fila destacada en una cápsula o banda translúcida): La palabra "Módulo:" en color ROJO CORAL (#F87171) y el nombre "${modulo.replace(/^Módulo\s*\d+:\s*/i, '')}" en color CELESTE brillante (#38BDF8) (en tamaño más grande que los siguientes datos).
3. Datos Informativos (En filas separadas, una debajo de otra, con excelente legibilidad):
   • Academia: (Etiqueta en ROJO CORAL #F87171) EduConnectRuben (Respuesta en CELESTE neón #38BDF8)
   • Carrera: (Etiqueta en ROJO CORAL #F87171) ${carrera} (Respuesta en VERDE esmeralda #34D399)
   • Nivel: (Etiqueta en ROJO CORAL #F87171) ${trato} (Respuesta en BLANCO azulado #E0F2FE)
   • Profesor: (Etiqueta en ROJO CORAL #F87171) Rubén Condori (Respuesta en AMARILLO dorado #FACC15)
   • Gestión: (Etiqueta en ROJO CORAL #F87171) ${gestion} (Respuesta en VERDE esmeralda #34D399)
4. Apoyo Visual: Describe la inclusión de dos imágenes o ilustraciones tecnológicas modernas y medianas (estilo 3D/neón sobre fondo oscuro) situadas simétricamente a los lados del bloque de texto.

ESTRUCTURA DE LAS SIGUIENTES DIAPOSITIVAS (2 a 15):
Organizadas estrictamente por los Momentos Metodológicos (TEORÍA → PRÁCTICA → VALORACIÓN → PRODUCCIÓN), cada una debe incluir:
🖥️ 1. Texto Visual (Para la pantalla): Exactamente de 4 a 5 viñetas técnicas, precisas y de alto impacto (texto en blanco suave #F8FAFC sobre tarjetas translúcidas oscuras). Títulos en color CELESTE neón (#38BDF8) y una sugerencia breve de gráfico, diagrama, icono o esquema moderno.
🎤 2. Notas del Orador (Para el Prof. Rubén Condori): Redacta el guion de apoyo en primera persona. Usa un lenguaje técnico pero cercano, profesional y muy comprensible, manteniendo la calidez característica de Bolivia. Explica con profundidad el contenido para que el estudiante no solo lea la pantalla, sino que comprenda la lógica técnica.`;
}

function copyTextWithFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
}

function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
        try {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.top = "-9999px";
            document.body.appendChild(textarea);
            textarea.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(textarea);
            if (ok) resolve();
            else reject(new Error("execCommand failed"));
        } catch (err) {
            reject(err);
        }
    });
}

// Inicialización y eventos DOM
document.addEventListener("DOMContentLoaded", () => {
    const selCarrera = document.getElementById("carrera-select");
    const selNivel = document.getElementById("nivel-select");
    const selModulo = document.getElementById("modulo-select");
    const selTema = document.getElementById("tema-select");

    // Poblar prompts estáticos
    document.getElementById("text-audio").innerText = PROMPT_AUDIO;
    document.getElementById("text-video").innerText = PROMPT_VIDEO;
    document.getElementById("text-mapa").innerText = PROMPT_MAPA;
    document.getElementById("text-tarjetas").innerText = PROMPT_TARJETAS;
    document.getElementById("text-cuestionario").innerText = PROMPT_CUESTIONARIO;

    // Poblar carreras
    for (const carrera in currData) {
        const option = document.createElement("option");
        option.value = carrera;
        option.text = formatText(carrera);
        selCarrera.add(option);
    }

    // Al cambiar carrera
    selCarrera.addEventListener("change", function() {
        selNivel.innerHTML = '<option value="">Selecciona un nivel...</option>';
        selModulo.innerHTML = '<option value="">Selecciona un módulo...</option>';
        selTema.innerHTML = '<option value="">Todo el módulo...</option>';
        selModulo.disabled = true;
        selTema.disabled = true;

        if (this.value) {
            selNivel.disabled = false;
            for (const nivel in currData[this.value]) {
                const option = document.createElement("option");
                option.value = nivel;
                option.text = formatText(nivel);
                selNivel.add(option);
            }
        } else {
            selNivel.disabled = true;
        }
        updateDynamicPrompt();
    });

    // Al cambiar nivel
    selNivel.addEventListener("change", function() {
        selModulo.innerHTML = '<option value="">Selecciona un módulo...</option>';
        selTema.innerHTML = '<option value="">Todo el módulo...</option>';
        selTema.disabled = true;

        if (this.value) {
            selModulo.disabled = false;
            const modulos = currData[selCarrera.value][this.value];
            for (const modulo in modulos) {
                const option = document.createElement("option");
                option.value = modulo;
                option.text = formatText(modulo);
                selModulo.add(option);
            }
        } else {
            selModulo.disabled = true;
        }
        updateDynamicPrompt();
    });

    // Al cambiar módulo
    selModulo.addEventListener("change", function() {
        selTema.innerHTML = '<option value="">Todo el módulo...</option>';

        if (this.value) {
            selTema.disabled = false;
            const temas = currData[selCarrera.value][selNivel.value][this.value];
            temas.forEach((tema) => {
                const option = document.createElement("option");
                option.value = tema;
                option.text = formatText(tema);
                selTema.add(option);
            });
        } else {
            selTema.disabled = true;
        }
        updateDynamicPrompt();
    });

    // Al cambiar tema (opcional)
    selTema.addEventListener("change", function() {
        updateDynamicPrompt();
    });

    function updateDynamicPrompt() {
        const carrera = selCarrera.value;
        const nivel = selNivel.value;
        const modulo = selModulo.value;
        const tema = selTema.value;

        // Update Diapositivas
        const elDiapos = document.getElementById("text-diapositivas");
        if (carrera && nivel && modulo) {
            elDiapos.innerText = generateSlidePrompt(carrera, nivel, modulo, tema);
            elDiapos.style.color = "#f8fafc";
        } else {
            elDiapos.innerText = "Selecciona una Carrera, Nivel y Módulo (y opcionalmente un Tema) para generar el prompt dinámico de Diapositivas.";
            elDiapos.style.color = "#94a3b8";
        }
    }

    // Tabs logic
    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            document.getElementById(tab.getAttribute("data-target")).classList.add("active");
        });
    });

    // Copy logic
    const copyBtns = document.querySelectorAll(".copy-btn");
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message, isError = false) {
        toast.textContent = message;
        toast.style.background = isError ? "#ef4444" : "#10b981";
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    }

    copyBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const textToCopy = document.getElementById(targetId).innerText;

            if (targetId === "text-diapositivas" && (!selCarrera.value || !selNivel.value || !selModulo.value)) {
                showToast("Selecciona Carrera, Nivel y Módulo primero.", true);
                return;
            }

            copyTextWithFallback(textToCopy)
                .then(() => showToast("¡Copiado al portapapeles!"))
                .catch(() => showToast("No se pudo copiar automáticamente.", true));
        });
    });
});
