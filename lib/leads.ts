import fs from "fs";
import path from "path";

export type Lead = {
  id: string;
  type: "contact" | "test-drive";
  name: string;
  phone: string;
  email?: string;
  interest?: string;
  vehicle?: string;
  date?: string;
  time?: string;
  message?: string;
  createdAt: string;
};

const DATA_FILE = path.join(process.cwd(), "data", "leads.json");

function readFile(): Lead[] {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

function writeFile(leads: Lead[]) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2) + "\n", "utf-8");
}

export function addLead(lead: Omit<Lead, "id" | "createdAt">): Lead {
  const leads = readFile();
  const newLead: Lead = {
    ...lead,
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };
  leads.push(newLead);
  writeFile(leads);
  return newLead;
}

export function getLeads(): Lead[] {
  return readFile().sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function deleteLead(id: string): void {
  const leads = readFile();
  const next = leads.filter((l) => l.id !== id);
  writeFile(next);
}

/** Export leads as CSV (opens in Excel with UTF-8 BOM) */
export function exportLeadsCsv(leads: Lead[]): string {
  const headers = [
    "ID",
    "Type",
    "Name",
    "Phone",
    "Email",
    "Interest",
    "Vehicle",
    "Date",
    "Time",
    "Message",
    "Created At",
  ];

  const escapeCsv = (val: string | undefined) => {
    if (!val) return "";
    // Escape quotes and wrap in quotes
    return `"${val.replace(/"/g, '""')}"`;
  };

  const rows = leads.map((l) =>
    [
      escapeCsv(l.id),
      escapeCsv(l.type),
      escapeCsv(l.name),
      escapeCsv(l.phone),
      escapeCsv(l.email),
      escapeCsv(l.interest),
      escapeCsv(l.vehicle),
      escapeCsv(l.date),
      escapeCsv(l.time),
      escapeCsv(l.message),
      escapeCsv(new Date(l.createdAt).toLocaleString("en-GB", { timeZone: "Asia/Tashkent" })),
    ].join(",")
  );

  // UTF-8 BOM for Excel compatibility
  return "\uFEFF" + [headers.join(","), ...rows].join("\n");
}
