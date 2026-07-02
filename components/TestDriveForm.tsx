"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteConfig } from "@/lib/siteConfig";

interface TestDriveFormProps {
  vehicleName?: string;
}

export default function TestDriveForm({ vehicleName }: TestDriveFormProps) {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          date,
          time,
          vehicle: vehicleName,
          message,
        }),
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

  // Generate time slots
  const timeSlots = [
    "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  // Get min date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  if (submitted) {
    return (
      <div className="border border-gold/40 bg-gold/5 px-6 py-8 text-center">
        <p className="font-display uppercase text-xl text-gold mb-2">
          {t("testdrive.submitted")}
        </p>
        <p className="text-sm text-paper-dim">
          {t("testdrive.submittedBody")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="border border-rust bg-rust/10 text-rust text-sm px-4 py-3">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-xs text-mute uppercase tracking-wider">{t("testdrive.name")}</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("contact.fullName")}
            className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs text-mute uppercase tracking-wider">{t("testdrive.phone")}</span>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t("contact.phonePlaceholder")}
            className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none"
          />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-xs text-mute uppercase tracking-wider">{t("testdrive.date")}</span>
          <input
            required
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={minDate}
            className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none text-paper"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs text-mute uppercase tracking-wider">{t("testdrive.time")}</span>
          <select
            required
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none text-paper"
          >
            <option value="">{t("testdrive.selectTime")}</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-steel-2">
                {slot}
              </option>
            ))}
          </select>
        </label>
      </div>

      {vehicleName && (
        <input type="hidden" value={vehicleName} />
      )}

      <label className="flex flex-col gap-2">
        <span className="text-xs text-mute uppercase tracking-wider">{t("testdrive.message")}</span>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t("contact.message")}
          className="bg-steel-2 border border-line px-4 py-3 text-sm focus-ring focus:border-gold outline-none resize-none"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold justify-center mt-2 disabled:opacity-50"
      >
        {loading ? "…" : t("testdrive.submit")}
      </button>
    </form>
  );
}
