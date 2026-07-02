"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LANGS } from "@/lib/i18n/dictionaries";

const NAV_KEYS = [
  { key: "nav.vehicles", href: "/vehicles" },
  { key: "nav.service", href: "/#service" },
  { key: "nav.parts", href: "/#parts" },
  { key: "nav.about", href: "/#about" },
  { key: "nav.contact", href: "/#contact" },
] as const;

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/95 backdrop-blur border-b border-line" : "bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 flex items-center justify-center border border-gold text-gold font-display font-semibold text-sm">
            LM
          </span>
          <span className="font-display text-lg tracking-wide uppercase">
            Lion <span className="text-gold">Motors</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_KEYS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-paper-dim hover:text-gold transition-colors focus-ring"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/compare"
            className="text-sm font-medium text-paper-dim hover:text-gold transition-colors focus-ring"
          >
            Сравнить
          </Link>
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5 text-sm text-paper-dim hover:text-paper transition-colors focus-ring"
            >
              <span>{LANGS.find((l) => l.code === lang)?.flag}</span>
              {lang}
              <span className="text-xs">▾</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-32 spec-plate py-1 shadow-xl">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setLangOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-paper-dim hover:text-gold hover:bg-steel-2 transition-colors"
                  >
                    <span>{l.flag}</span>
                    {l.code}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link href="/#contact" className="btn-gold text-sm">
            {t("nav.getInTouch")}
          </Link>
        </div>

        <button
          className="lg:hidden text-paper focus-ring"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-0.5 bg-paper transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-0.5 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 bg-paper transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ink border-t border-line px-5 py-6 flex flex-col gap-5">
          {NAV_KEYS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-paper-dim hover:text-gold transition-colors"
            >
              {t(item.key)}
            </Link>
          ))}
          <Link
            href="/compare"
            onClick={() => setOpen(false)}
            className="text-base font-medium text-paper-dim hover:text-gold transition-colors"
          >
            Сравнить
          </Link>
          <div className="flex items-center gap-3 pt-2">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`text-sm px-2 py-1 border ${
                  lang === l.code ? "border-gold text-gold" : "border-line text-paper-dim"
                }`}
              >
                {l.flag} {l.code}
              </button>
            ))}
          </div>
          <Link href="/#contact" className="btn-gold text-sm justify-center" onClick={() => setOpen(false)}>
            {t("nav.getInTouch")}
          </Link>
        </div>
      )}
    </header>
  );
}
