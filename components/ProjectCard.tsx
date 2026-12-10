import Link from "next/link";
import Image from "next/image";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  live?: string;
  github: string;
  featured?: boolean;
};

export default function ProjectCard({
  title,
  description,
  tech,
  image,
  live,
  github,
  featured = false,
}: ProjectCardProps) {
  return (
    <div
      className={`
        group relative overflow-hidden rounded-2xl border bg-slate-800/60
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30
        ${
          featured
            ? "border-indigo-500/50 shadow-lg shadow-indigo-950/30"
            : "border-slate-700/80 hover:border-slate-600"
        }
      `}
    >
      {featured && (
        <span
          className="
            absolute top-4 left-4 z-10
            rounded-full bg-indigo-500 px-3 py-1
            text-xs font-semibold text-white shadow-md
          "
        >
          Featured Project
        </span>
      )}

      <div className="relative h-48 w-full overflow-hidden bg-slate-900">
        <Image
          src={image}
          alt={title}
          fill
          className="
            object-cover transition-transform duration-500
            group-hover:scale-105
          "
          priority={featured}
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-100 mb-2 group-hover:text-indigo-300 transition-colors">
          {title}
        </h3>

        <p className="text-slate-400 text-sm mb-4 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((item) => (
            <span
              key={item}
              className="text-xs font-medium rounded-full bg-slate-900/90 border border-slate-700/70 px-3 py-1 text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-5 pt-2 border-t border-slate-700/50">
          {live && (
            <Link
              href={live}
              target="_blank"
              className="text-sm font-medium text-indigo-400 hover:text-indigo-300 hover:underline"
            >
              Live Demo ↗
            </Link>
          )}
          <Link
            href={github}
            target="_blank"
            className="text-sm font-medium text-slate-300 hover:text-white hover:underline"
          >
            GitHub
          </Link>
        </div>
      </div>
    </div>
  );
}
