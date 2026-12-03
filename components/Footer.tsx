import { Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-background border-t border-stone-800 px-6 sm:px-10 py-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        <p className="text-sm text-stone-500">
          &copy; 2026 Amy Gout. Alle rechten voorbehouden.
        </p>
        <a
          href="https://www.linkedin.com/in/amy-gout"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-400 hover:text-background transition-colors duration-200"
          aria-label="LinkedIn"
        >
          <Linkedin size={18} />
        </a>
      </div>
    </footer>
  );
}
