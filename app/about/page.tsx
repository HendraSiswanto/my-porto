import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Hendra Siswanto, a developer building clean and user-friendly web applications.",
};

export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <div className="mb-14 text-center">
        <p className="text-sm font-medium text-indigo-400 mb-2">Background</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-50">
          About Me
        </h1>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 md:p-8 transition-all duration-300 hover:border-indigo-500/40">
          <p className="text-lg text-slate-300 leading-relaxed">
            Hi, I’m <span className="font-semibold text-white">Hendra</span>, a
            developer who enjoys building clean, responsive, and user-friendly
            web applications. I focus on combining intuitive interfaces with
            reliable backend architecture.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 md:p-7 transition-all duration-300 hover:border-indigo-500/40">
            <h2 className="text-lg font-semibold text-slate-100 mb-3">
              What I Do
            </h2>
            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              I work with modern frontend tools like{" "}
              <span className="font-medium text-slate-200">React</span>,{" "}
              <span className="font-medium text-slate-200">Next.js</span>, and{" "}
              <span className="font-medium text-slate-200">TypeScript</span>,
              focusing on reusable components, clear UI structure, and
              maintainable code.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 md:p-7 transition-all duration-300 hover:border-indigo-500/40">
            <h2 className="text-lg font-semibold text-slate-100 mb-3">
              Currently Building & Learning
            </h2>
            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              Recently, I’ve expanded into full-stack development with projects
              like <span className="font-medium text-slate-200">StockFlow</span>{" "}
              and{" "}
              <span className="font-medium text-slate-200">Money Tracker</span>,
              working with Java Spring Boot, REST APIs, and PostgreSQL.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/30 p-6 md:p-8">
          <h2 className="text-lg font-semibold text-indigo-300 mb-2">
            What I’m Looking For
          </h2>
          <p className="text-slate-300 leading-relaxed text-sm md:text-base">
            I’m currently looking for an{" "}
            <span className="font-medium text-white">
              junior backend or frontend developer role
            </span>{" "}
            where I can grow, learn from experienced engineers, and contribute
            to real-world products.
          </p>
        </div>
      </div>
    </section>
  );
}
