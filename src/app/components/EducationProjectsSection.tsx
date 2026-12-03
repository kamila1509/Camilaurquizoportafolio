import { GraduationCap, FolderKanban, ExternalLink, Github, Download, Sprout } from "lucide-react";
import mealPlannerIcon from "../../imports/mealplanner-icon.png";

const MEALPLANNER_APK_URL = "https://github.com/kamila1509/MealPlanner/releases/latest/download/MealPlanner.apk";
const MEALPLANNER_REPO_URL = "https://github.com/kamila1509/MealPlanner";
const MEALPLANNER_TAGS = ["Kotlin", "Jetpack Compose", "Clean Architecture", "Room", "Firestore", "Hilt", "Firebase AI Logic", "Gemini", "GitHub Actions"];
import { motion } from "motion/react";

interface EducationProjectsSectionProps {
  language: "en" | "es";
}

export function EducationProjectsSection({ language }: EducationProjectsSectionProps) {
  const content = {
    en: {
      title: "Education & projects",
      subtitle: "Academic path and product experience aligned with my CV",
      educationSectionTitle: "Education",
      education: {
        master: {
          degree: "Master’s Degree in Web Application and Services Development",
          school: "Universitat Internacional Valenciana (VIU)",
          detail: "Valencia, Spain · 2024",
        },
        bachelor: {
          degree: "Bachelor’s Degree in Computer Engineering",
          school: "National University Federico Villarreal (UNFV)",
          detail: "Lima, Peru",
        },
      },
      personalTitle: "Personal project",
      personalProject: {
        name: "MealPlanner: AI-powered meal planner (Android)",
        description:
          "An Android app I built for my everyday life: it plans the week's meals, builds the shopping list grouped by supermarket aisle and estimates its cost using Mercadona's catalog. It suggests recipes with AI (Gemini) from what's in your fridge, imports recipes from text, photos or Excel and syncs your data across devices. Clean Architecture with Kotlin and Jetpack Compose, Room + Firestore, Hilt, Firebase AI Logic with App Check and automated releases with GitHub Actions.",
        footer: "Personal project · Android 7.0+",
        download: "Download APK",
        code: "View code",
        note: "Requires allowing installs from unknown sources",
        iconAlt: "MealPlanner app icon",
      },
      projectsTitle: "Key product contexts",
      projects: [
        {
          name: "Field-service app for home-assistance technicians (Android)",
          description:
            "Android work-tool app for technicians and independent home-assistance providers, for an insurance-sector client. Multi-module MVVM / Clean Architecture in Kotlin and Jetpack Compose (Coroutines & Flow, Koin, Retrofit, Room, Auth0, Firebase), a REST backend (~100 endpoints) on SQL Server, and Azure DevOps pipelines with SonarQube and Checkmarx. Built with an AI-assisted Spec-Driven Development workflow.",
          tags: ["Kotlin", "Jetpack Compose", "Clean Architecture", "SQL Server", "Azure DevOps", "GitHub Copilot"],
          impact: "K-LAGAN",
        },
        {
          name: "Insurance management platform",
          description:
            "Frontend for insurance operations: quote generation, product configuration, complex workflows. React, TypeScript, Redux, Redux-Saga, Sass, REST, Jest, and Azure DevOps in an international team.",
          tags: ["React", "TypeScript", "Redux", "Azure DevOps", "Jest"],
          impact: "K-LAGAN",
        },
        {
          name: "Mining instrumentation monitoring (SPA)",
          description:
            "Scalable SPA for monitoring mining instrumentation and operational data: React Query, Context, role-based access, AWS Amplify, JWT, Chart.js, Google Maps, AWS (S3, CloudFront, CodePipeline), Jest/RTL.",
          tags: ["React", "TypeScript", "Vite", "Tailwind", "AWS", "React Query"],
          impact: "Start Cloud Peru",
        },
        {
          name: "Nu Skin Vera (skincare & ecommerce app)",
          description:
            "Hybrid mobile work with React Native and related web stack (Vue, Vuetify, Vuex) for a personalized skincare and ecommerce experience for US-based clients, with QA and agile delivery.",
          tags: ["React Native", "Vue", "JavaScript", "Ecommerce"],
          impact: "Globant / Nu Skin",
        },
      ],
    },
    es: {
      title: "Formación y proyectos",
      subtitle: "Trayectoria académica y productos alineados con mi CV",
      educationSectionTitle: "Formación",
      education: {
        master: {
          degree: "Máster en Desarrollo de Aplicaciones y Servicios Web",
          school: "Universitat Internacional Valenciana (VIU)",
          detail: "Valencia, España · 2024",
        },
        bachelor: {
          degree: "Grado en Ingeniería de Computación",
          school: "Universidad Nacional Federico Villarreal (UNFV)",
          detail: "Lima, Perú",
        },
      },
      personalTitle: "Proyecto personal",
      personalProject: {
        name: "MealPlanner: planificador de comidas con IA (Android)",
        description:
          "App Android que hice para mi día a día: organiza el menú de la semana, genera la lista de la compra por secciones del súper y estima su precio con el catálogo de Mercadona. Sugiere recetas con IA (Gemini) a partir de lo que tienes en la nevera, importa recetas desde texto, foto o Excel y sincroniza tus datos entre dispositivos. Clean Architecture con Kotlin y Jetpack Compose, Room + Firestore, Hilt, Firebase AI Logic con App Check y releases automáticas con GitHub Actions.",
        footer: "Proyecto personal · Android 7.0+",
        download: "Descargar APK",
        code: "Ver código",
        note: "Requiere permitir instalar apps de origen desconocido",
        iconAlt: "Icono de la app MealPlanner",
      },
      projectsTitle: "Contextos de producto",
      projects: [
        {
          name: "App de servicio en campo para técnicos de asistencia en el hogar (Android)",
          description:
            "App Android de herramientas de trabajo para técnicos y proveedores autónomos de asistencia en el hogar, para un cliente del sector seguros. Arquitectura MVVM / Clean Architecture multimódulo en Kotlin y Jetpack Compose (corrutinas y Flow, Koin, Retrofit, Room, Auth0, Firebase), backend REST (~100 endpoints) sobre SQL Server y pipelines en Azure DevOps con SonarQube y Checkmarx. Desarrollada con un flujo de Spec-Driven Development asistido por IA.",
          tags: ["Kotlin", "Jetpack Compose", "Clean Architecture", "SQL Server", "Azure DevOps", "GitHub Copilot"],
          impact: "K-LAGAN",
        },
        {
          name: "Plataforma de gestión de seguros",
          description:
            "Frontends para operaciones de seguros: cotización, configuración de productos y flujos complejos. React, TypeScript, Redux, Redux-Saga, Sass, REST, Jest y Azure DevOps, en equipo internacional.",
          tags: ["React", "TypeScript", "Redux", "Azure DevOps", "Jest"],
          impact: "K-LAGAN",
        },
        {
          name: "Monitoreo de instrumentación minera (SPA)",
          description:
            "SPA escalable para datos de instrumentación y operación minera: React Query, Context, acceso por roles, AWS Amplify, JWT, Chart.js, Google Maps, AWS (S3, CloudFront, CodePipeline), Jest/RTL.",
          tags: ["React", "TypeScript", "Vite", "Tailwind", "AWS", "React Query"],
          impact: "Start Cloud Perú",
        },
        {
          name: "Nu Skin Vera (app skincare y ecommerce)",
          description:
            "Trabajo en app móvil híbrida con React Native y stack web (Vue, Vuetify, Vuex) para experiencia de skincare y ecommerce hacia clientes en EE. UU., con QA y entrega ágil.",
          tags: ["React Native", "Vue", "JavaScript", "Ecommerce"],
          impact: "Globant / Nu Skin",
        },
      ],
    },
  };

  const t = content[language];

  return (
    <section className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-lg text-foreground/70">{t.subtitle}</p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Education Card - Spans 1 column */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, boxShadow: "var(--shadow-kawaii)" }}
            className="lg:col-span-1 bg-gradient-to-br from-card via-primary/5 to-accent/5 rounded-3xl p-8 shadow-lg border border-border transition-all"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">{t.educationSectionTitle}</h3>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-bold text-primary mb-1">{t.education.master.degree}</h4>
                <p className="text-foreground/70 font-semibold">{t.education.master.school}</p>
                <p className="text-muted-foreground text-sm">{t.education.master.detail}</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-primary mb-1">{t.education.bachelor.degree}</h4>
                <p className="text-foreground/70 font-semibold">{t.education.bachelor.school}</p>
                <p className="text-muted-foreground text-sm">{t.education.bachelor.detail}</p>
              </div>

              {/* Decorative elements */}
              <div className="flex gap-2 pt-4">
                {["🎓", "📚", "💻", "🌟"].map((emoji, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    className="text-3xl"
                  >
                    {emoji}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects - Spans 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <FolderKanban className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">{t.projectsTitle}</h3>
            </div>

            <div className="grid md:grid-cols-1 gap-6">
              {t.projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 4, boxShadow: "var(--shadow-kawaii)" }}
                  className="bg-card rounded-3xl p-6 shadow-lg border border-border transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h4>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-secondary/50 hover:bg-secondary rounded-xl transition-colors"
                        aria-label="View on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors"
                        aria-label="View live"
                      >
                        <ExternalLink className="w-4 h-4 text-primary" />
                      </motion.button>
                    </div>
                  </div>

                  <p className="text-foreground/70 mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <span className="text-xl" aria-hidden>
                      🏢
                    </span>
                    <span>{project.impact}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Personal project */}
            <div className="flex items-center gap-3 mt-10 mb-4">
              <Sprout className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">{t.personalTitle}</h3>
            </div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ x: 4, boxShadow: "var(--shadow-kawaii)" }}
              className="bg-gradient-to-br from-card via-primary/5 to-accent/10 rounded-3xl p-6 shadow-lg border-2 border-primary/30 transition-all group"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={mealPlannerIcon}
                  alt={t.personalProject.iconAlt}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="w-16 h-16 rounded-2xl shadow-md shrink-0"
                />
                <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors self-center">
                  {t.personalProject.name}
                </h4>
              </div>

              <p className="text-foreground/70 mb-4 leading-relaxed">{t.personalProject.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {MEALPLANNER_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-3">
                <motion.a
                  href={MEALPLANNER_APK_URL}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  {t.personalProject.download}
                </motion.a>
                <motion.a
                  href={MEALPLANNER_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary/50 hover:bg-secondary rounded-full font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  {t.personalProject.code}
                </motion.a>
              </div>
              <p className="text-xs text-muted-foreground mb-4">{t.personalProject.note}</p>

              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                <span className="text-xl" aria-hidden>
                  🌱
                </span>
                <span>{t.personalProject.footer}</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Additional certifications */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 bg-card rounded-3xl p-8 shadow-lg border border-border"
        >
          <h3 className="text-xl font-bold text-foreground mb-6 text-center">
            {language === "en" ? "Other strengths (from CV)" : "Otras fortalezas (del CV)"}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "☁️",
                text:
                  language === "en"
                    ? "Backend: REST services and SQL Server stored procedures; AWS Lambda with DynamoDB"
                    : "Backend: servicios REST y stored procedures en SQL Server; AWS Lambda con DynamoDB",
              },
              { icon: "🌐", text: language === "en" ? "Internationalization (e.g. react-intl)" : "Internacionalización (p. ej. react-intl)" },
              {
                icon: "🤖",
                text:
                  language === "en"
                    ? "QA automation (Selenium) & observability (Datadog, Google Analytics)"
                    : "Automatización QA (Selenium) y observabilidad (Datadog, Google Analytics)",
              },
              {
                icon: "🧠",
                text:
                  language === "en"
                    ? "AI applied to development: Spec-Driven Development, Copilot agents, reusable prompts & skills, Claude for diagnosis and docs"
                    : "IA aplicada al desarrollo: Spec-Driven Development, agentes de Copilot, prompts y skills reutilizables, Claude para diagnóstico y documentación",
              },
            ].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="flex items-center gap-3 p-4 bg-secondary/30 rounded-2xl"
              >
                <span className="text-3xl">{cert.icon}</span>
                <span className="font-semibold">{cert.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
