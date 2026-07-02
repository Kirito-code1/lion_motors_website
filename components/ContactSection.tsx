"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteConfig } from "@/lib/siteConfig";

export default function ContactSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  const INTERESTS = [
    t("contact.i1"),
    t("contact.i2"),
    t("contact.i3"),
    t("contact.i4"),
    t("contact.i5"),
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, interest, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 border-t border-line">
      <div className="container-x">
        <p className="eyebrow mb-3">{t("contact.eyebrow")}</p>
        <h2 className="font-display uppercase text-4xl lg:text-5xl max-w-xl">
          {t("contact.title")}
        </h2>
        <p className="mt-5 text-paper-dim leading-relaxed max-w-lg">
          {t("contact.subtitle")}
        </p>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div className="flex flex-col gap-6">
            <div className="relative h-64 lg:h-72 border border-line overflow-hidden">
              <iframe
                title="Lion Motors location"
                className="absolute inset-0 w-full h-full grayscale contrast-125"
                loading="lazy"
                src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed`}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4 font-mono text-sm">
              <div className="spec-plate px-5 py-4">
                <div className="text-mute text-[10px] uppercase tracking-widest mb-1">{t("contact.phone")}</div>
                <a href={`tel:${siteConfig.phoneRaw}`} className="text-paper hover:text-gold">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="spec-plate px-5 py-4">
                <div className="text-mute text-[10px] uppercase tracking-widest mb-1">{t("contact.email")}</div>
                <a href={`mailto:${siteConfig.email}`} className="text-paper hover:text-gold">
                  {siteConfig.email}
                </a>
              </div>
              <div className="spec-plate px-5 py-4">
                <div className="text-mute text-[10px] uppercase tracking-widest mb-1">{t("contact.address")}</div>
                <span className="text-paper">{siteConfig.address}</span>
              </div>
              <div className="spec-plate px-5 py-4">
                <div className="text-mute text-[10px] uppercase tracking-widest mb-1">{t("contact.hours")}</div>
                <span className="text-paper">{siteConfig.hours}</span>
              </div>
            </div>
          </div>

          <div className="border border-line bg-steel p-7 lg:p-8">
            <h3 className="font-display uppercase text-xl mb-1">{t("contact.formTitle")}</h3>
            <p className="text-sm text-paper-dim mb-6">
              {t("contact.formSubtitle")}
            </p>

            {submitted ? (
              <div className="border border-gold/40 bg-gold/5 px-5 py-6 text-center">
                <p className="font-display uppercase text-lg text-gold">{t("contact.sent")}</p>
                <p className="text-sm text-paper-dim mt-2">
                  {t("contact.sentBody")}
                </p>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {error && (
                  <div className="border border-rust bg-rust/10 text-rust text-sm px-4 py-3">
                    {error}
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("contact.fullName")}
                    className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("contact.phonePlaceholder")}
                    className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none"
                  />
                </div>
                <select
                  required
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none text-paper-dim"
                >
                  <option value="" disabled>
                    {t("contact.interestedIn")}
                  </option>
                  {INTERESTS.map((i) => (
                    <option key={i} value={i} className="bg-steel-2">
                      {i}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("contact.message")}
                  className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold justify-center mt-2 disabled:opacity-50"
                >
                  {loading ? "…" : t("contact.submit")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
