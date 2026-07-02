"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import type { Lead } from "@/lib/leads";

function LeadsContent() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch leads from API
    fetch("/api/admin/leads", {
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Leads loaded:", data);
        setLeads(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load leads:", err);
        setLoading(false);
      });
  }, []);

  async function handleExport() {
    window.open("/api/admin/leads/export", "_blank");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-ink text-paper flex items-center justify-center">
        <p className="text-mute">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink text-paper">
      <div className="border-b border-line bg-steel">
        <div className="container-x py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-sm text-mute hover:text-gold">
              ← Dashboard
            </Link>
            <h1 className="font-display uppercase text-xl">Заявки (Leads)</h1>
          </div>
          <button onClick={handleExport} className="btn-gold text-sm">
            📥 Экспорт в Excel
          </button>
        </div>
      </div>

      <div className="container-x py-8">
        {leads.length === 0 ? (
          <p className="text-mute text-center py-12">Заявок пока нет</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left">
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">ID</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Тип</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Имя</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Телефон</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Интерес</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Авто</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Дата/Время</th>
                  <th className="p-3 text-mute uppercase tracking-wider text-xs">Создано</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-line/50 hover:bg-steel/50">
                    <td className="p-3 font-mono text-xs text-mute">{lead.id.slice(-6)}</td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-1 rounded ${
                        lead.type === "test-drive" ? "bg-gold/20 text-gold" : "bg-steel-2 text-mute"
                      }`}>
                        {lead.type === "test-drive" ? "Тест-драйв" : "Контакт"}
                      </span>
                    </td>
                    <td className="p-3">{lead.name}</td>
                    <td className="p-3 font-mono text-xs">{lead.phone}</td>
                    <td className="p-3 text-mute">{lead.interest || "—"}</td>
                    <td className="p-3 text-mute">{lead.vehicle || "—"}</td>
                    <td className="p-3 text-sm">
                      {lead.date && lead.time ? (
                        <span>{lead.date} {lead.time}</span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="p-3 text-mute font-mono text-xs">
                      {new Date(lead.createdAt).toLocaleString("ru-RU", {
                        day: "2-digit",
                        month: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "Asia/Tashkent",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminLeads() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ink text-paper flex items-center justify-center">
        <p className="text-mute">Loading...</p>
      </div>
    }>
      <LeadsContent />
    </Suspense>
  );
}
