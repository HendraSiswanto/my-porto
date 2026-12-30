import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Hendra Siswanto - Full-Stack & Frontend Developer",
  description:
    "Portfolio of Hendra Siswanto, featuring projects built with React, Next.js, TypeScript, and Java Spring Boot.",
};

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "PostgreSQL",
];

const featuredProjects = [
 {
    title: "StockFlow – Inventory & Stock Management",
    description:
      "A full-stack inventory management system for tracking stock mutations, asset valuation, categories, and audit history in real time.",
    tech: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
    live: "https://stockflow-project-ten.vercel.app/",
    github: "https://github.com/HendraSiswanto/stockflow-project",
    image: "/images/stockflow.png",
    featured: true,
  },
  {
    title: "Money Tracker – Full-Stack Finance App",
    description:
      "A full-stack web application for tracking income, expenses, categories, and balances with authentication.",
    tech: ["Next.js", "TypeScript", "Chakra UI", "Supabase", "Prisma"],
    live: "https://moneytracker-project.vercel.app/",
    github: "https://github.com/HendraSiswanto/Money-tracker",
    image: "/images/moneyTracker.png",
    featured: true,
  },
  {
    title: "To Do List App",
    description:
      "A task management application for organizing daily tasks, tracking completion statuses, and adding detailed notes.",
    tech: ["Next.js", "React", "Tailwind", "TypeScript", "Responsive UI"],
    live: "https://hendra-todolist-personal.vercel.app/",
    github: "https://github.com/HendraSiswanto/hendra-todolist",
    image: "/images/toDoList.jpeg",
  },
  {
    title: "Random Workout Generator",
    description:
      "An interactive workout generator featuring randomized routines, countdown timers, and workout session history.",
    tech: ["Firebase", "React", "Chakra UI", "TypeScript", "Responsive UI"],
    live: "https://random-workout-steel.vercel.app/",
    github: "https://github.com/HendraSiswanto/random-workout",
    image: "/images/workoutGen.png",
  },
  {
    title: "Game Launcher – Learning Project",
    description:
      "A game discovery interface powered by a public REST API with sorting by genre, release date, platform, and rating.",
    tech: ["REST API", "React", "Chakra UI", "TypeScript", "Responsive UI"],
    live: "https://my-game-woad.vercel.app/",
    github: "https://github.com/HendraSiswanto/my-game",
    image: "/images/gameList.jpeg",
  }
];

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      {/* Hero Section (Langsung muncul saat page load) */}
      <section className="min-h-[calc(100vh-140px)] flex items-center py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center w-full">
          {/* Kolom Kiri: Intro & CTA */}
          <div className="md:col-span-7 order-2 md:order-1 text-center md:text-left">
            {/* 1. Badge Status */}
            <div className="animate-fade-in-up delay-100 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open for Internship & Developer Opportunities
            </div>

            {/* 2. Nama & Judul */}
            <p className="animate-fade-in-up delay-200 text-sm font-medium text-slate-400 mb-2">
              Hi, I’m Hendra Siswanto
            </p>

            <h1 className="animate-fade-in-up delay-200 text-4xl md:text-5xl font-bold tracking-tight text-slate-50 mb-4 leading-tight">
              Full-Stack & Frontend{" "}
              <span className="text-indigo-400">Developer</span>
            </h1>

            {/* 3. Deskripsi */}
            <p className="animate-fade-in-up delay-300 text-slate-400 max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
              I build clean, responsive, and user-focused web applications—combining
              modern frontend interfaces with reliable backend systems.
            </p>

            {/* 4. Tombol CTA */}
            <div className="animate-fade-in-up delay-400 flex flex-wrap justify-center md:justify-start gap-4 mb-10">
              <Link
                href="/projects"
                className="px-6 py-3 bg-indigo-500 text-white font-medium rounded-xl hover:bg-indigo-400 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-indigo-500/20"
              >
                Explore Projects
              </Link>

              <a
                href="/HendraSiswanto-Resume.pdf"
                className="px-6 py-3 border border-slate-700 bg-slate-800/50 text-slate-200 font-medium rounded-xl hover:bg-slate-800 hover:border-slate-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                Download CV
              </a>
            </div>

            {/* 5. Core Tech Stack */}
            <div className="animate-fade-in-up delay-500">
              <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">
                Core Technologies
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 hover:border-indigo-500/50 hover:text-indigo-200 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Foto Profil Bulat */}
          <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="animate-scale-in delay-200 group relative w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64">
              <div
                className="absolute -inset-2 rounded-full 
                bg-linear-to-tr from-indigo-500/30 via-sky-500/20 to-slate-700/20 
                blur-xl transition-all duration-500 group-hover:from-indigo-500/45 group-hover:blur-2xl"
              ></div>

              <div className="relative w-full h-full rounded-full p-1.5 bg-linear-to-b from-indigo-400/50 to-slate-700/50 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-800">
                  <Image
                    src="/images/profile.png"
                    alt="Hendra profile photo"
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview Section (Muncul saat di-scroll) */}
      <section className="py-16 border-t border-slate-800/80">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-sm font-medium text-indigo-400 mb-1">
                Highlighted Work
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-50">
                Featured Projects
              </h2>
            </div>

            <Link
              href="/projects"
              className="group text-sm font-medium text-indigo-400 hover:text-indigo-300 transition inline-flex items-center gap-1"
            >
              Or view in project section{" "}
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <RevealOnScroll key={project.title} delay={index * 150}>
              <ProjectCard {...project} />
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </main>
  );
}
