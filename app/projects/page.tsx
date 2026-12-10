import ProjectCard from "@/components/ProjectCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A selection of frontend and full-stack projects built with Next.js, React, Spring Boot, and modern web technologies.",
};

const projects = [
  {
    title: "StockFlow – Inventory & Stock Management",
    description:
      "A full-stack inventory management system for tracking stock mutations, asset valuation, categories, and audit history in real time.",
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Swagger UI",
    ],
    live: "https://stockflow-project-ten.vercel.app/",
    github: "https://github.com/HendraSiswanto/stockflow-project",
    image: "/images/stockflow.png",
    featured: true,
  },
  {
    title: "Money Tracker – Full-Stack Finance App",
    description:
      "A full-stack web application for tracking income, expenses, categories, and balances with authentication.",
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Chakra UI",
      "Supabase",
      "Prisma",
      "PostgreSQL",
    ],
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
  },
];

export default function ProjectsPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-14 text-center max-w-2xl mx-auto">
        <p className="text-sm font-medium text-indigo-400 mb-2">Portfolio</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-50 mb-4">
          Selected Projects
        </h1>
        <p className="text-slate-400 leading-relaxed">
          A collection of frontend and full-stack applications demonstrating
          clean UI architecture, REST APIs, and database integration.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
