export const content = {
  es: {
    meta: {
      role: "Junior Software Developer & Data Engineer",
    },
    nav: {
      pipeline: "Pipeline",
      skills: "Habilidades",
      experience: "Experiencia",
      projects: "Proyectos",
      education: "Formación",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "bronze → silver → gold",
      name: "Lucía Rodríguez Giménez",
      role: "Junior Software Developer & Data Engineer",
      tagline:
        "Técnica en DAM especializada en IA & Big Data. Transformo datos crudos en pipelines fiables y en decisiones, con T-SQL, Python y Azure.",
      location: "Alicante · Disponibilidad inmediata",
      cta: "Ver proyectos",
      ctaSecondary: "Contactar",
      stages: {
        bronze: { label: "Bronze", desc: "Datos crudos" },
        silver: { label: "Silver", desc: "Limpieza y validación" },
        gold: { label: "Gold", desc: "Listo para producción" },
      },
    },
    skills: {
      title: "Habilidades técnicas",
      subtitle: "Stack organizado como capas de un pipeline de datos.",
      groups: [
        {
          name: "Datos & Big Data",
          items: [
            "T-SQL",
            "Power BI (DAX)",
            "Python (Pandas, Polars)",
            "ETL",
            "Apache Spark",
            "InfluxDB",
            "Node-RED",
            "Grafana",
          ],
        },
        {
          name: "Cloud & DevOps",
          items: [
            "Microsoft Azure (Data Factory, Blob)",
            "AWS (S3, EC2, Lambda, CloudWatch, Bedrock)",
            "Git / GitHub",
          ],
        },
        {
          name: "IA & ML",
          items: [
            "TensorFlow",
            "Hugging Face",
            "Smolagents",
            "RAGs",
            "Agentes IA",
            "EDA",
            "Matplotlib",
            "Seaborn",
          ],
        },
        {
          name: "Backend & BD",
          items: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "Hibernate",
            "PHP",
            "MySQL",
            "PostgreSQL",
            "MariaDB",
            "MongoDB",
            "PL/SQL",
          ],
        },
        {
          name: "Frontend & Otros",
          items: [
            "JavaScript",
            "React",
            "Kotlin (Android Studio)",
            "C# (Unity)",
            "Postman",
            "Jupyter",
          ],
        },
      ],
    },
    experience: {
      title: "Experiencia profesional",
      jobs: [
        {
          role: "Programadora Junior — Gobierno del Dato",
          company: "Accenture",
          period: "Feb 2024 – Jun 2024",
          bullets: [
            "Saneamiento y transformación multicapa (bronze→silver→gold) con T-SQL sobre grandes volúmenes de datos.",
            "Calidad e integridad del dato para consumo limpio en dashboards de Power BI.",
            "Orquestación de pipelines ETL con Microsoft Azure (Data Factory, Blob Storage).",
          ],
        },
        {
          role: "Recepcionista",
          company: "TuBaño",
          period: "Mar 2025 – Sep 2025",
          bullets: [
            "Atención a clientes angloparlantes y gestión/digitalización de documentación administrativa.",
          ],
        },
      ],
    },
    projects: {
      title: "Proyectos destacados",
      subtitle:
        "Cada uno con su propio repositorio. Sustituye los enlaces de ejemplo por los reales.",
      items: [
        {
          name: "Gestión de Citas Hospitalarias",
          stack: ["Spring Boot", "Spring Security", "MySQL", "REST API"],
          desc: "TFG DAM: aplicación web CRUD para gestión médica con autenticación segura, cifrado de contraseñas en BD y API REST. Énfasis en integridad y seguridad del dato.",
          repo: "https://github.com/lucia-rod03/gestion-citas-hospitalarias",
          demo: "#",
        },
        {
          name: "Predicción y Monitorización de Colmenas",
          stack: ["Python", "ML", "InfluxDB", "Grafana", "AWS"],
          desc: "Pipeline de datos en tiempo real con modelo predictivo del estado de colmenas y sistema de alertas automatizadas.",
          repo: "https://github.com/lucia-rod03/monitorizacion-colmenas",
          demo: "#",
        },
        {
          name: "LARA — Asistente IA para Comunicación",
          stack: ["Python", "Agentes IA", "Hugging Face", "AWS", "RAGs"],
          desc: "Agente conversacional con IA generativa para ayudar a personas con dificultades del habla a ganar autonomía comunicativa.",
          repo: "https://github.com/lucia-rod03/lara-asistente-ia",
          demo: "#",
        },
        {
          name: "Monitorización de Hidrógeno Verde",
          stack: ["Python", "Spark", "AWS", "Grafana", "ML"],
          desc: "Sistema predictivo de diagnóstico y detección de anomalías en planta de hidrógeno verde; análisis de series temporales.",
          repo: "https://github.com/lucia-rod03/hidrogeno-verde",
          demo: "#",
        },
      ],
    },
    education: {
      title: "Formación académica",
      items: [
        {
          name: "Especialización IA y Big Data",
          place: "IES Severo Ochoa, Elx",
          period: "2025 – 2026",
          extra:
            "Python · Pandas · Polars · Spark · AWS · Agentes IA · RAGs · Hugging Face · Smolagents · Node-RED · InfluxDB · Grafana · EDA · Power BI",
        },
        {
          name: "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma",
          place: "FEMPA / IES San Vicente",
          period: "2022 – 2025",
          extra:
            "Java · Spring Boot · Spring Security · Hibernate · Kotlin · PHP · React · SQL/NoSQL · Power BI · T-SQL · PL/SQL",
        },
        {
          name: "Bachillerato",
          place: "IES Thader",
          period: "2020 – 2022",
          extra: "",
        },
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "Disponibilidad inmediata. Hablemos.",
      email: "luciarodriguezgimenez03@gmail.com",
      phone: "+34 684 34 56 64",
      linkedin: "linkedin.com/in/lucía-rod",
      github: "github.com/lucia-rod03",
      languages:
        "Español (nativo) · Inglés (B1 intermedio) · Valenciano (básico)",
      extra: "Permiso de conducir B · Vehículo propio · Alicante",
      funFact:
        "Cuando no estoy limpiando datos, los limpio en Stardew Valley 🌱 — misma lógica: bronze, silver, gold... y a veces una calabaza gigante.",
    },
    footer: {
      built:
        "Construido con React + Tailwind · cultivado con café ☕ y alguna que otra partida a Stardew Valley",
    },
  },

  en: {
    meta: {
      role: "Junior Software Developer & Data Engineer",
    },
    nav: {
      pipeline: "Pipeline",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      eyebrow: "bronze → silver → gold",
      name: "Lucía Rodríguez Giménez",
      role: "Junior Software Developer & Data Engineer",
      tagline:
        "DAM technician specialized in AI & Big Data. I turn raw data into reliable pipelines and decisions, using T-SQL, Python and Azure.",
      location: "Alicante, Spain · Available immediately",
      cta: "View projects",
      ctaSecondary: "Get in touch",
      stages: {
        bronze: { label: "Bronze", desc: "Raw data" },
        silver: { label: "Silver", desc: "Cleaning & validation" },
        gold: { label: "Gold", desc: "Production ready" },
      },
    },
    skills: {
      title: "Technical skills",
      subtitle: "Stack organized as the layers of a data pipeline.",
      groups: [
        {
          name: "Data & Big Data",
          items: [
            "T-SQL",
            "Power BI (DAX)",
            "Python (Pandas, Polars)",
            "ETL",
            "Apache Spark",
            "InfluxDB",
            "Node-RED",
            "Grafana",
          ],
        },
        {
          name: "Cloud & DevOps",
          items: [
            "Microsoft Azure (Data Factory, Blob)",
            "AWS (S3, EC2, Lambda, CloudWatch, Bedrock)",
            "Git / GitHub",
          ],
        },
        {
          name: "AI & ML",
          items: [
            "TensorFlow",
            "Hugging Face",
            "Smolagents",
            "RAGs",
            "AI Agents",
            "EDA",
            "Matplotlib",
            "Seaborn",
          ],
        },
        {
          name: "Backend & DB",
          items: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "Hibernate",
            "PHP",
            "MySQL",
            "PostgreSQL",
            "MariaDB",
            "MongoDB",
            "PL/SQL",
          ],
        },
        {
          name: "Frontend & Other",
          items: [
            "JavaScript",
            "React",
            "Kotlin (Android Studio)",
            "C# (Unity)",
            "Postman",
            "Jupyter",
          ],
        },
      ],
    },
    experience: {
      title: "Professional experience",
      jobs: [
        {
          role: "Junior Developer — Data Governance",
          company: "Accenture",
          period: "Feb 2024 – Jun 2024",
          bullets: [
            "Multi-layer data cleansing and transformation (bronze→silver→gold) with T-SQL over large volumes of data.",
            "Data quality and integrity for clean consumption in Power BI dashboards.",
            "ETL pipeline orchestration with Microsoft Azure (Data Factory, Blob Storage).",
          ],
        },
        {
          role: "Receptionist",
          company: "TuBaño",
          period: "Mar 2025 – Sep 2025",
          bullets: [
            "Customer support for English-speaking clients and management/digitization of administrative documentation.",
          ],
        },
      ],
    },
    projects: {
      title: "Featured projects",
      subtitle:
        "Each one has its own repository. Replace the sample links with the real ones.",
      items: [
        {
          name: "Hospital Appointment Management",
          stack: ["Spring Boot", "Spring Security", "MySQL", "REST API"],
          desc: "Final degree project: CRUD web app for medical appointment management with secure authentication, encrypted DB passwords and a REST API. Strong focus on data integrity and security.",
          repo: "https://github.com/lucia-rod03/gestion-citas-hospitalarias",
          demo: "#",
        },
        {
          name: "Beehive Prediction & Monitoring",
          stack: ["Python", "ML", "InfluxDB", "Grafana", "AWS"],
          desc: "Real-time data pipeline with a predictive model for beehive health and an automated alert system.",
          repo: "https://github.com/lucia-rod03/monitorizacion-colmenas",
          demo: "#",
        },
        {
          name: "LARA — AI Communication Assistant",
          stack: ["Python", "AI Agents", "Hugging Face", "AWS", "RAGs"],
          desc: "Conversational agent powered by generative AI to help people with speech difficulties gain communicative autonomy.",
          repo: "https://github.com/lucia-rod03/lara-asistente-ia",
          demo: "#",
        },
        {
          name: "Green Hydrogen Monitoring",
          stack: ["Python", "Spark", "AWS", "Grafana", "ML"],
          desc: "Predictive diagnostics and anomaly detection system for a green hydrogen plant; time-series analysis.",
          repo: "https://github.com/lucia-rod03/hidrogeno-verde",
          demo: "#",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          name: "AI & Big Data Specialization",
          place: "IES Severo Ochoa, Elche",
          period: "2025 – 2026",
          extra:
            "Python · Pandas · Polars · Spark · AWS · AI Agents · RAGs · Hugging Face · Smolagents · Node-RED · InfluxDB · Grafana · EDA · Power BI",
        },
        {
          name: "Higher Technician in Multiplatform Application Development",
          place: "FEMPA / IES San Vicente",
          period: "2022 – 2025",
          extra:
            "Java · Spring Boot · Spring Security · Hibernate · Kotlin · PHP · React · SQL/NoSQL · Power BI · T-SQL · PL/SQL",
        },
        {
          name: "High School Diploma",
          place: "IES Thader",
          period: "2020 – 2022",
          extra: "",
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "Available immediately. Let's talk.",
      email: "luciarodriguezgimenez03@gmail.com",
      phone: "+34 684 34 56 64",
      linkedin: "linkedin.com/in/lucía-rod",
      github: "github.com/lucia-rod03",
      languages:
        "Spanish (native) · English (B1 intermediate) · Valencian (basic)",
      extra: "Driving license B · Own vehicle · Alicante, Spain",
      funFact:
        "When I'm not cleaning data, I'm cleaning up my farm in Stardew Valley 🌱 — same logic: bronze, silver, gold... and the occasional giant pumpkin.",
    },
    footer: {
      built:
        "Built with React + Tailwind · grown with coffee ☕ and one too many Stardew Valley sessions",
    },
  },
};
