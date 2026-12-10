import { developer } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink text-cream border-t border-cream/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 md:flex-row md:items-center md:justify-between md:px-10 text-sm">
        <div>
          <span className="font-semibold text-cream">Email </span>
          <a
            href={`mailto:${developer.email}`}
            className="text-cream/75 hover:text-ochre transition-colors"
          >
            {developer.email}
          </a>
        </div>

        <div>
          <span className="font-semibold text-cream">Location </span>
          <span className="text-cream/75">{developer.location}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-semibold text-cream">Socials</span>
          <a
            href={developer.github}
            target="_blank"
            rel="noreferrer"
            className="text-cream/75 hover:text-ochre transition-colors"
          >
            GitHub
          </a>
          <a
            href={developer.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-cream/75 hover:text-ochre transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
