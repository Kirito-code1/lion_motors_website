"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteConfig, socialLinks } from "@/lib/siteConfig";

export default function Footer() {
  const { t } = useLanguage();

  const COLUMNS = [
    {
      title: t("footer.vehicles"),
      links: [t("footer.v1"), t("footer.v2"), t("footer.v3"), t("footer.v4")],
    },
    {
      title: t("footer.services"),
      links: [t("footer.s1"), t("footer.s2"), t("footer.s3"), t("footer.s4")],
    },
    {
      title: t("footer.company"),
      links: [t("footer.c1"), t("footer.c2"), t("footer.c3"), t("footer.contact")],
    },
  ];

  return (
    <footer id="about" className="border-t border-line bg-steel/40">
      <div className="container-x py-16 grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-9 h-9 flex items-center justify-center border border-gold text-gold font-display font-semibold text-sm">
              LM
            </span>
            <span className="font-display text-lg tracking-wide uppercase">
              Lion <span className="text-gold">Motors</span>
            </span>
          </div>
          <p className="text-sm text-paper-dim leading-relaxed max-w-xs">
            {t("footer.about")}
          </p>
          <div className="flex gap-3 mt-6">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-line text-[10px] font-mono text-mute hover:text-gold hover:border-gold transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="font-mono text-xs uppercase tracking-widest text-mute mb-4">
              {col.title}
            </h4>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l}>
                  <Link href="#" className="text-sm text-paper-dim hover:text-gold transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-mute mb-4">{t("footer.contact")}</h4>
          <ul className="flex flex-col gap-3 text-sm text-paper-dim">
            <li>
              <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-gold transition-colors">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold transition-colors">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.address}</li>
            <li>{siteConfig.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-mute">
          <span>{t("footer.rights")}</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="#" className="hover:text-gold transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
