import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { PublicLeadInput } from "@/lib/validation";

export type LeadRecord = PublicLeadInput & {
  id: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const leadsFile = path.join(dataDir, "leads.json");

async function readJsonLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await readFile(leadsFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LeadRecord[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function saveJsonLead(lead: PublicLeadInput): Promise<LeadRecord> {
  await mkdir(dataDir, { recursive: true });
  const record: LeadRecord = {
    ...lead,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };

  const leads = await readJsonLeads();
  leads.unshift(record);

  await writeFile(leadsFile, JSON.stringify(leads, null, 2), "utf8");
  return record;
}

export async function saveLead(lead: PublicLeadInput): Promise<LeadRecord> {
  const storage = process.env.LEADS_STORAGE || "json";

  if (storage !== "json") {
    console.warn(`LEADS_STORAGE=${storage} пока не настроен, используется JSON-хранилище.`);
  }

  return saveJsonLead(lead);
}
