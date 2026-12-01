import type {Language} from './contact-validation.ts';

interface Item {heading:string; body:string}
interface SoftwareContent {
  home:string; breadcrumb:string; eyebrow:string; heading:string; intro:string[]; primary:string; secondary:string;
  solutions:{heading:string; items:(Item & {scope:string})[]};
  examples:{heading:string; intro:string; items:string[]; action:string};
  deliverables:{heading:string; intro:string; items:Item[]};
  approach:{heading:string; items:Item[]};
  about:{heading:string; body:string[]; link:string};
  faq:{heading:string; items:Item[]};
  contact:{heading:string; body:string; prompt:string; related:string};
  homeLink:string;
}

export const softwareContent={
  "es": {
    "home": "Inicio",
    "breadcrumb": "Desarrollo de software",
    "eyebrow": "Desarrollo de software a medida",
    "heading": "Software que se adapta a tu negocio.",
    "intro": [
      "Creamos herramientas para empresas, integramos sistemas y mejoramos aplicaciones existentes. Empezamos por entender cómo trabajas, qué necesitas resolver y cuál es el siguiente paso que tiene sentido para tu negocio.",
      "Somos MAC Tecnología, una pequeña empresa 100% chiapaneca. Trabajamos contigo por etapas, con prioridades claras y una visión práctica de la tecnología."
    ],
    "primary": "Hablemos de tu proyecto",
    "secondary": "Qué podemos desarrollar",
    "solutions": {
      "heading": "Qué podemos desarrollar",
      "items": [
        {
          "heading": "Herramientas internas para tu operación",
          "body": "Centraliza información, organiza tareas y simplifica procesos que hoy dependen de hojas de cálculo o actividades manuales. Podemos empezar con un flujo de trabajo concreto y ampliarlo conforme a tus necesidades.",
          "scope": "Posibles alcances: gestión de solicitudes, seguimiento de operaciones, paneles de información y reportes."
        },
        {
          "heading": "Integración entre sistemas",
          "body": "Conecta las aplicaciones que ya utilizas para reducir la captura repetida de datos y facilitar el intercambio de información. Revisamos primero qué sistemas existen y qué opciones de integración ofrecen.",
          "scope": "Posibles alcances: conexión mediante APIs, sincronización de registros y automatización de flujos de información."
        },
        {
          "heading": "Mejoras a aplicaciones existentes",
          "body": "No siempre necesitas empezar desde cero. Podemos revisar tu aplicación, identificar oportunidades de mejora y priorizar cambios que ayuden a resolver problemas de uso, rendimiento o mantenimiento.",
          "scope": "Posibles alcances: nuevas funcionalidades, mejora de interfaces y modernización gradual de componentes."
        },
        {
          "heading": "Sistemas de negocio a gran escala",
          "body": "Diseñamos bases de datos y aplicaciones para operaciones con grandes volúmenes de transacciones y reglas de negocio complejas. Trabajamos contigo para que el sistema refleje cómo fijas precios, reservas inventario o autorizas excepciones.",
          "scope": "Por ejemplo, podemos diseñar cómo se confirma un pedido cuando dos sucursales intentan reservar la última unidad al mismo tiempo."
        },
        {
          "heading": "Flujos de trabajo y agentes de IA para empresas",
          "body": "Diseñamos procesos que incorporan inteligencia artificial desde el inicio. Podemos crear un agente que lea una solicitud, consulte las políticas internas y prepare una respuesta para que tu equipo la revise. Tú defines a qué información puede acceder y qué acciones requieren aprobación.",
          "scope": "Ofrecemos capacitación práctica con tareas de tu equipo para que aprenda a usar los agentes, evaluar sus respuestas y reconocer cuándo intervenir."
        }
      ]
    },
    "examples": {
      "heading": "¿Qué problema quieres resolver?",
      "intro": "Estos son ejemplos de necesidades que podemos explorar contigo; no son proyectos realizados ni casos de éxito.",
      "items": [
        "Una empresa que necesita reunir las solicitudes de distintas áreas en un solo lugar y conocer su estado.",
        "Un negocio que captura la misma información en dos sistemas y busca reducir el trabajo manual.",
        "Un equipo que utiliza una aplicación existente, pero necesita incorporar nuevas funciones sin reemplazar todo el sistema."
      ],
      "action": "Cuéntanos tu necesidad"
    },
    "deliverables": {
      "heading": "Qué puedes esperar de un proyecto",
      "intro": "Cada proyecto tiene necesidades distintas. Acordamos contigo qué se entregará, cómo revisaremos el avance y qué quedará fuera del alcance inicial.",
      "items": [
        {
          "heading": "Un alcance claro.",
          "body": "El problema que vamos a resolver, las prioridades y los criterios para revisar el resultado."
        },
        {
          "heading": "Una solución que puedas revisar.",
          "body": "Una primera versión funcional o mejoras concretas, según el alcance acordado."
        },
        {
          "heading": "Pruebas y puesta en marcha.",
          "body": "Validación de las funciones acordadas y un plan de entrega adecuado al entorno del proyecto."
        },
        {
          "heading": "Documentación y continuidad.",
          "body": "Instrucciones y documentación técnica acordadas para facilitar el uso y mantenimiento. El soporte posterior, si se requiere, se define por separado."
        }
      ]
    },
    "approach": {
      "heading": "Un primer paso claro. Después, el siguiente.",
      "items": [
        {
          "heading": "Entender tu situación.",
          "body": "Conversamos sobre cómo trabajas, qué herramientas utilizas y qué te está frenando."
        },
        {
          "heading": "Acordar el primer paso.",
          "body": "Definimos contigo un alcance inicial, prioridades y una propuesta de trabajo. Revisamos las dependencias antes de comprometernos con tiempos y costos."
        },
        {
          "heading": "Construir, aprender y ajustar.",
          "body": "Trabajamos por etapas, compartimos avances y revisamos juntos el resultado. Ajustamos el rumbo cuando sea necesario y acordamos los siguientes pasos."
        }
      ]
    },
    "about": {
      "heading": "Raíces chiapanecas. Tecnología útil.",
      "body": [
        "Somos una pequeña empresa 100% chiapaneca apasionada por crear tecnología útil. Combinamos nuestra experiencia en proyectos de distintas escalas y con equipos internacionales con una forma de trabajar cercana, clara y práctica.",
        "Desde Chiapas, podemos conversar sobre proyectos en el sur de México, la Ciudad de México y otras ubicaciones, según las necesidades y el alcance del proyecto."
      ],
      "link": "Conoce más de MAC Tecnología"
    },
    "faq": {
      "heading": "Preguntas frecuentes",
      "items": [
        {
          "heading": "¿Necesito tener todos los requisitos definidos?",
          "body": "No. Podemos comenzar con una conversación sobre tu problema, tus herramientas actuales y el resultado que buscas. A partir de ahí definimos juntos un primer alcance."
        },
        {
          "heading": "¿Pueden trabajar con un sistema que ya tenemos?",
          "body": "Sí, podemos evaluar una aplicación existente antes de proponer cambios. La viabilidad depende de su tecnología, el acceso disponible y las condiciones de integración."
        },
        {
          "heading": "¿Cuánto cuesta y cuánto tiempo toma un proyecto?",
          "body": "Depende del alcance, la complejidad y las dependencias. Revisamos estas condiciones antes de preparar una propuesta; no necesitas comprometerte con un desarrollo completo para iniciar la conversación."
        },
        {
          "heading": "¿Ofrecen mantenimiento después de la entrega?",
          "body": "Podemos conversar sobre necesidades de soporte y evolución. Su alcance y condiciones se acuerdan por separado."
        }
      ]
    },
    "contact": {
      "heading": "Cuéntanos qué tienes en mente.",
      "body": "¿Qué proceso te gustaría simplificar? ¿Qué sistema necesitas crear o mejorar? Unas líneas bastan para comenzar. No necesitas tenerlo todo definido.",
      "prompt": "Por ejemplo: queremos organizar las solicitudes de nuestro equipo en una sola herramienta…",
      "related": "Explora nuestros servicios de consultoría"
    },
    "homeLink": "Conoce nuestro servicio de desarrollo de software"
  },
  "en": {
    "home": "Home",
    "breadcrumb": "Software development",
    "eyebrow": "Custom software development",
    "heading": "Software that fits your business.",
    "intro": [
      "We build tools for businesses, connect systems, and improve existing applications. We start by understanding how you work, what you need to solve, and what the next useful step looks like for your business.",
      "We are MAC Tecnología, a small company proudly rooted in Chiapas, Mexico. We work with you in manageable stages, with clear priorities and a practical approach to technology."
    ],
    "primary": "Let's talk about your project",
    "secondary": "What we can build",
    "solutions": {
      "heading": "What we can build",
      "items": [
        {
          "heading": "Internal tools for your operations",
          "body": "Bring information together, organize tasks, and simplify processes that currently rely on spreadsheets or manual work. We can start with a specific workflow and expand it as your needs evolve.",
          "scope": "Possible scope: request management, operational tracking, dashboards, and reporting."
        },
        {
          "heading": "System integrations",
          "body": "Connect the applications you already use to reduce repetitive data entry and make information easier to exchange. We first review your existing systems and the integration options they offer.",
          "scope": "Possible scope: API integrations, record synchronization, and automated information flows."
        },
        {
          "heading": "Improvements to existing applications",
          "body": "You do not always need to start from scratch. We can review your application, identify opportunities for improvement, and prioritize changes that address usability, performance, or maintenance issues.",
          "scope": "Possible scope: new features, interface improvements, and gradual modernization of components."
        },
        {
          "heading": "Large-scale business systems",
          "body": "We design databases and applications for operations with high transaction volumes and complex business rules. We work with you to model how you set prices, reserve inventory, or approve exceptions.",
          "scope": "For example, we can design the ordering logic that determines which order to confirm when two branches try to reserve the last item at the same time."
        },
        {
          "heading": "Enterprise AI workflows and agents",
          "body": "We design workflows around AI from the start. We can build an agent that reads a request, looks up the relevant internal policy, and drafts a response for your team to review. You decide what information it can access and which actions require approval.",
          "scope": "We offer hands-on training using your team’s own tasks so people can use the agents, evaluate their responses, and recognize when to step in."
        }
      ]
    },
    "examples": {
      "heading": "What problem would you like to solve?",
      "intro": "These are illustrative needs we can explore with you, not completed client projects or case studies.",
      "items": [
        "A business needs to bring requests from different departments into one place and track their status.",
        "A company enters the same information into two systems and wants to reduce manual work.",
        "A team relies on an existing application but needs new features without replacing the entire system."
      ],
      "action": "Tell us what you need"
    },
    "deliverables": {
      "heading": "What to expect from a project",
      "intro": "Every project is different. We agree with you on what will be delivered, how we will review progress, and what is outside the initial scope.",
      "items": [
        {
          "heading": "A clear scope.",
          "body": "The problem to solve, the priorities, and the criteria for reviewing the result."
        },
        {
          "heading": "A solution you can review.",
          "body": "An initial working version or specific improvements, depending on the agreed scope."
        },
        {
          "heading": "Testing and rollout.",
          "body": "Validation of the agreed features and a delivery plan suited to the project environment."
        },
        {
          "heading": "Documentation and continuity.",
          "body": "Agreed instructions and technical documentation to support use and maintenance. Ongoing support, if needed, is scoped separately."
        }
      ]
    },
    "approach": {
      "heading": "A clear first step. Then the next one.",
      "items": [
        {
          "heading": "Understand your situation.",
          "body": "We discuss how you work, the tools you use, and what is getting in the way."
        },
        {
          "heading": "Agree on a first step.",
          "body": "Together we define an initial scope, priorities, and a proposal. We review dependencies before committing to timelines and costs."
        },
        {
          "heading": "Build, learn, adjust.",
          "body": "We work in stages, share progress, and review the result together. We adjust as needed and agree on the next steps."
        }
      ]
    },
    "about": {
      "heading": "Roots in Chiapas. Useful technology.",
      "body": [
        "We're a small company, proudly from Chiapas, with a passion for building useful technology. We bring experience from projects of different sizes and international teams to a way of working that is collaborative, clear, and practical.",
        "From Chiapas, we can discuss projects in southern Mexico, Mexico City, and other locations, depending on project needs and scope."
      ],
      "link": "Learn more about MAC Tecnología"
    },
    "faq": {
      "heading": "Frequently asked questions",
      "items": [
        {
          "heading": "Do I need to have all the requirements defined?",
          "body": "No. We can start with a conversation about your problem, current tools, and the outcome you are looking for. Together, we can define an initial scope from there."
        },
        {
          "heading": "Can you work with a system we already have?",
          "body": "Yes, we can evaluate an existing application before proposing changes. Feasibility depends on its technology, available access, and integration constraints."
        },
        {
          "heading": "How much does a project cost, and how long does it take?",
          "body": "It depends on scope, complexity, and dependencies. We review these conditions before preparing a proposal; you do not need to commit to a complete development project to start a conversation."
        },
        {
          "heading": "Do you offer maintenance after delivery?",
          "body": "We can discuss ongoing support and further development. The scope and terms are agreed separately."
        }
      ]
    },
    "contact": {
      "heading": "Tell us what you have in mind.",
      "body": "What process would you like to simplify? What system do you need to build or improve? A few lines are enough to get started. You don't need to have everything figured out.",
      "prompt": "For example: we want to manage our team's requests in a single tool…",
      "related": "Explore our consulting services"
    },
    "homeLink": "Explore our software development service"
  }
} satisfies Record<Language, SoftwareContent>;
