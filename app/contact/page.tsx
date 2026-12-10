import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hendra Siswanto for developer opportunities, internships, or collaborations.",
};

const contacts = [
  {
    title: "Email",
    subtitle: "Let’s talk directly",
    label: "etik.hendra@gmail.com",
    href: "mailto:etik.hendra@gmail.com",
    external: false,
  },
  {
    title: "GitHub",
    subtitle: "See my projects & code",
    label: "https://github.com",
    href: "https://github.com",
    external: true,
  },
  {
    title: "LinkedIn",
    subtitle: "Let’s connect professionally",
    label: "https://linkedin.com",
    href: "https://linkedin.com",
    external: true,
  },
  {
    title: "Vercel",
    subtitle: "Deployed live applications",
    label: "https://vercel.com",
    href: "https://vercel.com",
    external: true,
  },
  {
    title: "Instagram",
    subtitle: "Personal & creative side",
    label: "https://instagram.com__",
    href: "https://instagram.com__",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <div className="mb-14 text-center max-w-xl mx-auto">
        <p className="text-sm font-medium text-indigo-400 mb-2">Get in Touch</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-50 mb-4">
          Contact
        </h1>
        <p className="text-slate-400 leading-relaxed">
          Interested in working together or have an opportunity? Feel free to
          reach out through any of the platforms below.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className="group rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-slate-800"
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">
                {item.title}
              </h2>
              <span className="text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all">
                ↗
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-4">{item.subtitle}</p>
            <p className="text-sm font-medium text-indigo-400 truncate">
              {item.label}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
