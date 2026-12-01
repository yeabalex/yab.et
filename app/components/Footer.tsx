import { DEVELOPER } from "../data/projects";

export default function Footer() {
  return (
    <footer className="px-5 sm:px-12 py-10 sm:py-12 max-w-6xl w-full mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5 sm:gap-6 text-[#F2ECE1]/50">
      <div className="flex flex-wrap gap-x-5 sm:gap-x-6 gap-y-2 text-xs font-mono tracking-widest uppercase">
        {DEVELOPER.socials.map((s) => (
          <a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 hover:text-[#F2ECE1] transition-colors"
          >
            {s.name}
          </a>
        ))}
      </div>

      <div className="text-[11px] sm:text-xs font-mono tracking-widest uppercase">
        © {new Date().getFullYear()} {DEVELOPER.name} · {DEVELOPER.brand}
      </div>
    </footer>
  );
}
