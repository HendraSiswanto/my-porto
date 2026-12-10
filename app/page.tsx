import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hendra Siswanto - Full-Stack & Frontend Developer",
  description:
    "Portfolio of Hendra Siswanto, featuring projects built with React, Next.js, and Spring Boot.",
};

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      <section className="min-h-[calc(100vh-80px)] flex items-center py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <p className="text-sm font-medium text-indigo-400 mb-2">
              Hi, I’m Hendra
            </p>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-50 mb-4">
              Frontend & Full-Stack Developer
            </h1>

            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
              I build clean, responsive, and user-focused web applications using
              React, Next.js, and Java Spring Boot.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="px-6 py-3 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-400 transition shadow-lg shadow-indigo-500/20"
              >
                View Projects
              </Link>

              <a
                href="/HendraSiswanto-Resume.pdf"
                className="px-6 py-3 border border-slate-700 bg-slate-800/50 text-slate-200 font-medium rounded-lg hover:bg-slate-800 hover:border-slate-600 transition"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative w-52 h-64 md:w-64 md:h-76">
              <div
                className="absolute inset-0 -z-10 rounded-3xl 
                bg-linear-to-tr from-indigo-500/25 via-slate-700/20 to-sky-500/20 
                blur-2xl scale-105"
              ></div>

              <Image
                src="/images/profile.png"
                alt="Hendra profile photo"
                fill
                className="object-cover rounded-2xl border border-slate-700/80 shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
