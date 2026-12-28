import { getJson } from "./r2";

export interface HistoryEntry {
  id: string;
  timestamp: string;
  type: "resource" | "article";
  title: string;
  summary: string;
  agentThoughts: string;
  diff: DiffEntry[];
}

export interface DiffEntry {
  path: string;
  action: "create" | "update" | "delete";
  before: string | null;
  after: string | null;
}

export async function getHistory(
  limit = 50,
  offset = 0
): Promise<{ entries: HistoryEntry[]; total: number }> {
  const history = (await getJson<HistoryEntry[]>("meta/history.json")) ?? [];
  return {
    entries: history.slice(offset, offset + limit),
    total: history.length,
  };
}
