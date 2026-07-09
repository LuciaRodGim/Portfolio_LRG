import React, { useState, useEffect } from "react";

const content = {
  es: {
    meta: { role: "Junior Software Developer & Data Engineer" },
    nav: {
      pipeline: "Pipeline",
      skills: "Herramientas",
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
      location: "Orihuela · Disponibilidad inmediata",
      cta: "Ver proyectos",
      ctaSecondary: "Contactar",
      stages: {
        bronze: { label: "Bronze", desc: "Datos crudos" },
        silver: { label: "Silver", desc: "Limpieza y validación" },
        gold: { label: "Gold", desc: "Listo para producción" },
      },
    },
    skills: {
      title: "Herramientas",
      subtitle: "Mi inventario organizado por capas para el pipeline de datos.",
      groups: [
        {
          name: "🌱 Datos & Big Data",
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
          name: "☁️ Cloud & DevOps",
          items: [
            "Microsoft Azure (Data Factory, Blob)",
            "AWS (S3, EC2, Lambda, Bedrock)",
            "Git / GitHub",
          ],
        },
        {
          name: "✨ IA & ML",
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
          name: "🗄️ Backend & BD",
          items: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "Hibernate",
            "PHP",
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "PL/SQL",
          ],
        },
        {
          name: "🎨 Frontend & Otros",
          items: [
            "JavaScript",
            "React",
            "Kotlin (Android)",
            "C# (Unity)",
            "Postman",
            "Jupyter",
          ],
        },
      ],
    },
    experience: {
      title: "Experiencia Profesional",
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
            "Atención a clientes angloparlantes y gestión/dialización de documentación administrativa.",
          ],
        },
      ],
    },
    projects: {
      title: "Proyectos Destacados",
      subtitle:
        "Mi cosecha principal. Cada uno con su propio repositorio o enlace de interés.",
      linkLabel: "Enlace",
      repoLabel: "Repositorio",
      demoLabel: "Demo",
      items: [
        {
          name: "Gestión de Citas Hospitalarias",
          stack: ["Spring Boot", "Spring Security", "MySQL", "REST API"],
          desc: "TFG DAM: aplicación web CRUD para gestión médica con autenticación segura, cifrado de contraseñas en BD y API REST. Énfasis en integridad y seguridad del dato.",
          repo: "https://github.com/LuciaRodGim/TFG-Back",
          demo: "#",
        },
        {
          name: "PowerBI: Copa del Mundo FIFA 2026",
          stack: ["Power BI", "DAX", "Data Modeling"],
          desc: "Dashboard interactivo analizando datos y proyecciones para la Copa del Mundo 2026 mediante el uso avanzado de DAX y modelado.",
          link: "https://app.powerbi.com/view?r=eyJrIjoiNzE1MjgxNzgtNGYwZC00NTdjLWE5ZWItYWVjZWY4YTU3YzY5IiwidCI6IjczZGQxMTE0LWVmN2QtNDBjNy04NjY5LTU2OWQzMmU3ZTI5YiIsImMiOjl9",
        },
        {
          name: "LARA — Asistente IA",
          stack: ["Python", "Agentes IA", "Hugging Face", "AWS", "RAGs"],
          desc: "Agente conversacional con IA generativa para ayudar a personas con dificultades del habla a ganar autonomía comunicativa.",
          link: "https://piafplara.es/",
        },
        {
          name: "Monitorización de Hidrógeno Verde",
          stack: ["Python", "Spark", "AWS", "Grafana", "ML"],
          desc: "Sistema predictivo de diagnóstico y detección de anomalías en planta de hidrógeno verde; análisis de series temporales. 🍃",
          link: "https://portal.edu.gva.es/03013224/2026/03/02/ies-severo-ochoa-colabora-jornadas-transferencia-conocimiento-piiafp-hidrogeno-verde/",
        },
      ],
    },
    education: {
      title: "Formación Académica",
      items: [
        {
          name: "Especialización IA y Big Data",
          place: "IES Severo Ochoa, Elx",
          period: "2025 – 2026",
          extra:
            "Python · Pandas · Polars · Spark · AWS · Agentes IA · RAGs · Hugging Face · Smolagents · Node-RED · InfluxDB · Grafana · EDA · Power BI",
        },
        {
          name: "Técnico Sup. Desarrollo de Aplicaciones Multiplataforma",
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
      subtitle: "Disponibilidad inmediata. Mándame un mensaje.",
      email: "luciarodriguezgimenez03@gmail.com",
      phone: "+34 684 34 56 64",
      linkedin: "linkedin.com/in/lucia-rod-gim",
      github: "https://github.com/LuciaRodGim",
      languages:
        "Español (nativo) · Inglés (B1 intermedio) · Valenciano (básico)",
      extra: "Permiso de conducir B · Vehículo propio · Alicante",
      funFact:
        "Cuando no estoy limpiando datos, los limpio en mi granja de Stardew Valley 🌱 — misma lógica: limpiar terreno, regar el código y esperar la cosecha gigante.",
    },
    footer: {
      built: "Cultivado con React + Tailwind, mucha paciencia y café ☕",
    },
  },
  en: {
    meta: { role: "Junior Software Developer & Data Engineer" },
    nav: {
      pipeline: "Pipeline",
      skills: "Tools",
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
      title: "Tools",
      subtitle: "My inventory organized as data pipeline layers.",
      groups: [
        {
          name: "🌱 Data & Big Data",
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
          name: "☁️ Cloud & DevOps",
          items: [
            "Microsoft Azure (Data Factory, Blob)",
            "AWS (S3, EC2, Lambda, Bedrock)",
            "Git / GitHub",
          ],
        },
        {
          name: "✨ AI & ML",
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
          name: "🗄️ Backend & DB",
          items: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "Hibernate",
            "PHP",
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "PL/SQL",
          ],
        },
        {
          name: "🎨 Frontend & Other",
          items: [
            "JavaScript",
            "React",
            "Kotlin (Android)",
            "C# (Unity)",
            "Postman",
            "Jupyter",
          ],
        },
      ],
    },
    experience: {
      title: "Professional Experience",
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
      title: "Featured Projects",
      subtitle: "Each one has its own repository or relevant link.",
      linkLabel: "Link",
      repoLabel: "Repository",
      demoLabel: "Demo",
      items: [
        {
          name: "Hospital Appointment Management",
          stack: ["Spring Boot", "Spring Security", "MySQL", "REST API"],
          desc: "Final degree project: CRUD web app for medical appointment management with secure authentication, encrypted DB passwords and a REST API. Strong focus on data integrity and security.",
          repo: "https://github.com/LuciaRodGim/TFG-Back",
          demo: "#",
        },
        {
          name: "PowerBI: FIFA World Cup 2026",
          stack: ["Power BI", "DAX", "Data Modeling"],
          desc: "Interactive dashboard analyzing projections and data for the 2026 World Cup using advanced DAX measures and modeling.",
          link: "https://app.powerbi.com/view?r=eyJrIjoiNzE1MjgxNzgtNGYwZC00NTdjLWE5ZWItYWVjZWY4YTU3YzY5IiwidCI6IjczZGQxMTE0LWVmN2QtNDBjNy04NjY5LTU2OWQzMmU3ZTI5YiIsImMiOjl9",
        },
        {
          name: "LARA — AI Assistant",
          stack: ["Python", "AI Agents", "Hugging Face", "AWS", "RAGs"],
          desc: "Conversational agent powered by generative AI to help people with speech difficulties gain communicative autonomy.",
          link: "https://piafplara.es/",
        },
        {
          name: "Green Hydrogen Monitoring",
          stack: ["Python", "Spark", "AWS", "Grafana", "ML"],
          desc: "Predictive diagnostics and anomaly detection system for a green hydrogen plant; time-series analysis. 🍃",
          link: "https://portal.edu.gva.es/03013224/2026/03/02/ies-severo-ochoa-colabora-jornadas-transferencia-conocimiento-piiafp-hidrogeno-verde/",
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
          name: "Higher Tech. Multiplatform App Development",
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
      linkedin: "linkedin.com/in/lucia-rod-gim",
      github: "github.com/lucia-rod03",
      languages:
        "Spanish (native) · English (B1 intermediate) · Valencian (basic)",
      extra: "Driving license B · Own vehicle · Alicante, Spain",
      funFact:
        "When I'm not cleaning data, I'm cleaning up my farm in Stardew Valley 🌱 — same logic: clear the field, water the code, and wait for a giant crop.",
    },
    footer: {
      built: "Grown with React + Tailwind, lots of patience and coffee ☕",
    },
  },
};

const cssStyles = `
html { scroll-behavior: smooth; }
body {
  background-color: #0B0A10;
  color: #e2e8f0;
}
::selection { background-color: #10b981; color: #020617; }
::-webkit-scrollbar { width: 10px; }
::-webkit-scrollbar-track { background: #0B0A10; }
::-webkit-scrollbar-thumb { background-color: #064e3b; border-radius: 6px; border: 2px solid #0B0A10; }
::-webkit-scrollbar-thumb:hover { background-color: #10b981; }

.bg-stardew-night {
  background: linear-gradient(to bottom right, #0B0A10 0%, #151122 50%, #061813 100%);
}

.star-bg {
  background-image:
    radial-gradient(1px 1px at 20px 30px, #a78bfa, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 40px 70px, #ffffff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 50px 160px, #34d399, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 90px 40px, #ffffff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 130px 80px, #a78bfa, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 160px 120px, #ffffff, rgba(0,0,0,0));
  background-repeat: repeat;
  background-size: 200px 200px;
  opacity: 0.4;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
.animate-float {
  animation: float 4s ease-in-out infinite;
}
.animate-float-delayed {
  animation: float 4.5s ease-in-out 1.5s infinite;
}

@keyframes flowRight {
  0% { stroke-dashoffset: 24; }
  100% { stroke-dashoffset: 0; }
}
.magic-flow {
  stroke-dasharray: 6 6;
  animation: flowRight 1.5s linear infinite;
}
`;

function LangSwitch({ lang, setLang }) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-700/50 bg-slate-900/50 p-1 font-mono text-xs backdrop-blur-md">
      {["es", "en"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 transition-all ${
            lang === l
              ? "bg-emerald-500/20 text-emerald-400 font-bold"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function NavBar({ t, lang, setLang }) {
  const links = [
    ["#pipeline", t.nav.pipeline],
    ["#skills", t.nav.skills],
    ["#experience", t.nav.experience],
    ["#projects", t.nav.projects],
    ["#education", t.nav.education],
    ["#contact", t.nav.contact],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/50 bg-[#0B0A10]/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-sans text-lg font-bold tracking-tight text-slate-100 group"
        >
          Lucía
          <span className="text-emerald-400 transition-colors group-hover:text-purple-400">
            .
          </span>
        </a>
        <ul className="hidden gap-7 font-mono text-xs uppercase tracking-wide text-slate-400 md:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                className="transition-colors hover:text-emerald-400 hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <LangSwitch lang={lang} setLang={setLang} />
      </nav>
    </header>
  );
}

function StageIcon({ stage, color }) {
  if (stage === "bronze") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="7" cy="8" rx="4" ry="5" fill={color} />
      </svg>
    );
  }
  if (stage === "silver") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 13V6"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M7 7C7 7 4 6.5 3.5 4C6 4 7 6 7 6Z" fill={color} />
        <path d="M7 6.5C7 6.5 10 6 10.5 3.5C8 3.5 7 5.5 7 6.5Z" fill={color} />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 13V6.5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M7 7C7 7 3.5 6.5 3 3.5C6.5 3.5 7.5 6 7.5 6Z" fill={color} />
      <path d="M7 6.5C7 6.5 10.5 6 11 3C7.5 3 6.5 5.5 6.5 6.5Z" fill={color} />
      <circle cx="7" cy="4" r="2.4" fill={color} />
    </svg>
  );
}

function PipelineHero({ t }) {
  const stages = [
    { key: "bronze", color: "#C17A4A", glow: "rgba(193, 122, 74, 0.4)" },
    { key: "silver", color: "#94a3b8", glow: "rgba(148, 163, 184, 0.4)" },
    { key: "gold", color: "#fbbf24", glow: "rgba(251, 191, 36, 0.4)" },
  ];

  return (
    <section
      id="pipeline"
      className="relative overflow-hidden border-b border-slate-800/50"
    >
      <div className="absolute inset-0 star-bg" />
      <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-emerald-900/30 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-purple-900/30 blur-[100px]" />

      <div
        id="top"
        className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24"
      >
        <div className="animate-float inline-block mb-6 rounded-full border border-purple-500/30 bg-purple-900/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-purple-300">
          ✨ {t.hero.eyebrow}
        </div>

        <h1 className="font-sans text-5xl font-bold leading-tight tracking-tight text-slate-50 md:text-7xl">
          {t.hero.name}
        </h1>
        <p className="mt-3 font-mono text-lg text-emerald-400 md:text-xl">
          {">"} {t.hero.role}
        </p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
          {t.hero.tagline}
        </p>

        <p className="mt-4 font-mono text-xs text-slate-500">
          📍 {t.hero.location}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-6 py-3 font-mono text-sm font-medium text-white transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            {t.hero.cta}
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-700 bg-slate-800/50 px-6 py-3 font-mono text-sm font-medium text-slate-200 transition-all hover:border-purple-500 hover:text-purple-300 hover:bg-purple-900/20"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stages.map((s, i) => (
            <div
              key={s.key}
              className={`relative ${i % 2 !== 0 ? "animate-float-delayed" : "animate-float"}`}
            >
              <div
                className="rounded-xl border border-slate-700/50 bg-slate-900/60 p-6 backdrop-blur-sm transition-transform hover:scale-105"
                style={{
                  boxShadow: `0 8px 32px -12px ${s.glow}`,
                  borderColor: i === 2 ? "#a855f755" : "",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: `${s.color}15`,
                      boxShadow: `0 0 15px ${s.glow}`,
                    }}
                  >
                    <StageIcon stage={s.key} color={s.color} />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    LVL {i + 1}
                  </span>
                </div>
                <p
                  className="mt-4 font-sans text-xl font-bold"
                  style={{ color: s.color }}
                >
                  {t.hero.stages[s.key].label}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  {t.hero.stages[s.key].desc}
                </p>
              </div>

              {i < stages.length - 1 && (
                <svg
                  className="absolute -right-6 top-1/2 hidden h-6 w-12 -translate-y-1/2 md:block opacity-60"
                  viewBox="0 0 48 20"
                  fill="none"
                >
                  <path
                    d="M2 10C14 10 12 3 24 3C36 3 34 17 46 17"
                    stroke="#10b981"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    className="magic-flow"
                  />
                  <path d="M24 3 Q 28 -2, 30 3 Q 28 6, 24 3" fill="#34d399" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-slate-100 md:text-4xl flex items-center gap-3">
        <span className="text-emerald-500">/</span> {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}

function Skills({ t }) {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/50 py-24 bg-slate-900/20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t.skills.title} subtitle={t.skills.subtitle} />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.skills.groups.map((g) => (
            <div
              key={g.name}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.05)] hover:-translate-y-1"
            >
              <h3 className="font-mono text-sm font-semibold tracking-wide text-emerald-400">
                {g.name}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs text-slate-300 shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ period, title, subtitle, content, isPurple }) {
  return (
    <div className="relative pl-8 md:pl-0">
      <div className="md:grid md:grid-cols-[200px_1fr] md:gap-8">
        <div className="mb-2 md:mb-0 md:text-right">
          <p className="font-mono text-xs font-semibold uppercase text-slate-400 md:mt-1">
            {period}
          </p>
        </div>
        <div className="relative pb-12">
          <span
            className={`absolute -left-10 md:-left-5 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${isPurple ? "border-purple-500 bg-slate-900" : "border-emerald-500 bg-slate-900"} ring-4 ring-[#0B0A10]`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isPurple ? "bg-purple-500" : "bg-emerald-500"}`}
            />
          </span>
          <span className="absolute -left-8 md:-left-3 top-5 -bottom-2 w-px bg-slate-800" />
          <h3 className="font-sans text-xl font-bold text-slate-100">
            {title}
          </h3>
          <p
            className={`mt-1 font-mono text-sm ${isPurple ? "text-purple-400" : "text-emerald-400"}`}
          >
            {subtitle}
          </p>
          <div className="mt-4 text-sm leading-relaxed text-slate-400">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}

function Experience({ t }) {
  return (
    <section id="experience" className="border-b border-slate-800/50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t.experience.title} />
        <div className="mt-10">
          {t.experience.jobs.map((job, i) => (
            <TimelineItem
              key={job.role}
              period={job.period}
              title={job.role}
              subtitle={job.company}
              isPurple={i === 0}
              content={
                <ul className="space-y-3">
                  {job.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-1.5 text-emerald-500 text-[10px]">
                        ✦
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ t }) {
  return (
    <section
      id="projects"
      className="border-b border-slate-800/50 py-24 bg-slate-900/20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {t.projects.items.map((p) => (
            <div
              key={p.name}
              className="group relative rounded-2xl border border-slate-800 bg-slate-900/60 p-8 transition-all hover:border-purple-500/50 hover:bg-slate-800/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
            >
              <h3 className="font-sans text-2xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                {p.name}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-emerald-900/50 bg-emerald-900/20 px-2 py-1 font-mono text-[10px] text-emerald-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                {p.desc}
              </p>
              <div className="mt-8 flex gap-6 font-mono text-sm font-semibold">
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 transition-colors hover:text-emerald-400"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                    {t.projects.linkLabel}
                  </a>
                ) : (
                  <>
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-300 transition-colors hover:text-emerald-400"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                        {t.projects.repoLabel}
                      </a>
                    )}
                    {p.demo && p.demo !== "#" && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-500 transition-colors hover:text-emerald-400"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                        {t.projects.demoLabel}
                      </a>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education({ t }) {
  return (
    <section id="education" className="border-b border-slate-800/50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title={t.education.title} />
        <div className="mt-10">
          {t.education.items.map((ed) => (
            <TimelineItem
              key={ed.name}
              period={ed.period}
              title={ed.name}
              subtitle={ed.place}
              isPurple={false}
              content={
                ed.extra && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 bg-slate-900/50 p-3 rounded-md border border-slate-800 inline-block">
                    {ed.extra}
                  </p>
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-[100%] bg-emerald-900/20 blur-[120px] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />
        <div className="grid grid-cols-1 gap-12 rounded-2xl border border-slate-800 bg-slate-900/80 p-8 md:p-12 md:grid-cols-2 backdrop-blur-md">
          <div className="space-y-6 font-mono text-sm">
            <a
              href={`mailto:${t.contact.email}`}
              className="flex items-center gap-4 text-slate-300 transition-colors hover:text-emerald-400 group"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg group-hover:bg-emerald-900/30 group-hover:text-emerald-400">
                ✉
              </span>
              {t.contact.email}
            </a>
            <a
              href={`tel:${t.contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 text-slate-300 transition-colors hover:text-emerald-400 group"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg group-hover:bg-emerald-900/30 group-hover:text-emerald-400">
                📱
              </span>
              {t.contact.phone}
            </a>
            <a
              href={`https://${t.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-slate-300 transition-colors hover:text-purple-400 group"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg group-hover:bg-purple-900/30 group-hover:text-purple-400">
                IN
              </span>
              {t.contact.linkedin}
            </a>
            <a
              href={`https://${t.contact.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-slate-300 transition-colors hover:text-purple-400 group"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg group-hover:bg-purple-900/30 group-hover:text-purple-400">
                GH
              </span>
              {t.contact.github}
            </a>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
              <p className="font-mono text-sm text-slate-300">
                {t.contact.languages}
              </p>
              <p className="mt-2 font-mono text-sm text-slate-400">
                {t.contact.extra}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-900/30 bg-emerald-900/10 p-6">
              <p className="text-sm italic text-slate-400">
                "{t.contact.funFact}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="border-t border-slate-800/50 py-8 text-center bg-[#0B0A10]">
      <p className="font-mono text-xs text-slate-500">{t.footer.built}</p>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState("es");
  const t = content[lang];

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = cssStyles;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="bg-stardew-night min-h-screen">
      <NavBar t={t} lang={lang} setLang={setLang} />
      <main>
        <PipelineHero t={t} />
        <Skills t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Education t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
