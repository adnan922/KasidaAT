import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-walnut text-ivory/60 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p className="font-display italic text-lg text-ivory">
          Kasida AT
        </p>
        <p className="font-light text-center">
          © {new Date().getFullYear()} Kasida AT. Original designs by
          Ansuya Thakur. Fan-made concept site, unaffiliated with Instagram.
        </p>
        <a
          href="https://www.instagram.com/kasida.at"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-saffronLight transition-colors"
        >
          <Instagram size={16} /> @kasida.at
        </a>
      </div>
    </footer>
  );
}
