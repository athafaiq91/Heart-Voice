import React, { useEffect, useState } from "react";
import { Activity, HeartPulse, Menu, Moon, Sun, X } from "lucide-react";
import { ThemeMode } from "./Home";

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "#simulasi", label: "Simulasi EKG" },
  { href: "#kemampuan", label: "Kemampuan" },
  { href: "#alur", label: "Alur Kerja" },
  { href: "#cek-risiko", label: "Cek Risiko" },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 dark:focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Menutup menu mobile dengan tombol Escape sesuai standar aksesibilitas keyboard.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/40 bg-surface/95 backdrop-blur-sm print:hidden">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5 gap-3">
        <a
          href="#top"
          className={`flex items-center gap-3 rounded-lg py-1 pr-2 ${FOCUS_RING}`}
        >
          <span className="bg-brand p-2 rounded-xl flex items-center justify-center shrink-0">
            <HeartPulse size={22} className="text-white" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-lg sm:text-xl font-bold leading-tight tracking-tight text-ink">
              Heart<span className="text-ink-muted font-medium">Voice</span>
            </span>
            <span className="text-xs text-ink-muted">
              Simulasi &amp; Skrining Jantung
            </span>
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-2 py-2 rounded-lg hover:text-ink transition ${FOCUS_RING}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? "Aktifkan mode terang"
                : "Aktifkan mode gelap"
            }
            className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-line bg-surface-alt text-ink hover:border-ink transition ${FOCUS_RING}`}
          >
            {theme === "dark" ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <a
            href="#cek-risiko"
            className={`hidden sm:inline-flex items-center gap-2 min-h-[44px] bg-brand hover:bg-brand-hover text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition ${FOCUS_RING}`}
          >
            <Activity size={16} aria-hidden="true" />
            Mulai Skrining
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className={`lg:hidden min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-alt text-ink text-sm font-medium ${FOCUS_RING}`}
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="lg:hidden border-t border-line/40 bg-surface px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-ink hover:bg-surface-alt transition ${FOCUS_RING}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cek-risiko"
            onClick={() => setMenuOpen(false)}
            className={`sm:hidden flex items-center justify-center gap-2 min-h-[44px] mt-2 bg-brand hover:bg-brand-hover text-white px-4 rounded-lg text-sm font-semibold transition ${FOCUS_RING}`}
          >
            <Activity size={16} aria-hidden="true" />
            Mulai Skrining
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
