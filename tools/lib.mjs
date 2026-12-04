// Funções comuns das ferramentas da Biblioteca de Arton.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SRC = path.join(ROOT, "src", "packs");
export const PACKS = path.join(ROOT, "packs");
export const MODULE_ID = "biblioteca-de-arton";

/** Lê o module.json. */
export function readModule() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));
}

/** Nomes dos packs do module.json, ou só os pedidos na linha de comando. */
export function packNames(args = []) {
  const all = readModule().packs.map(p => p.name);
  const wanted = args.filter(a => !a.startsWith("-"));
  if (!wanted.length) return all;
  const unknown = wanted.filter(w => !all.includes(w));
  if (unknown.length) {
    console.error(`Pack desconhecido: ${unknown.join(", ")}\nPacks do module.json: ${all.join(", ")}`);
    process.exit(1);
  }
  return wanted;
}

/** Nome de arquivo/pasta seguro no Windows, mantendo acentos. */
export function safeName(name, max = 60) {
  let s = String(name ?? "").normalize("NFC")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_")
    .replace(/\s+/g, " ").trim();
  if (s.length > max) s = s.slice(0, max).trim();
  s = s.replace(/[. ]+$/, "");
  return s || "_";
}

/** Lista todos os .json de uma pasta (recursivo). */
export function listJson(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listJson(p));
    else if (e.isFile() && e.name.endsWith(".json")) out.push(p);
  }
  return out.sort();
}

/**
 * Garante o campo _key (que o Foundry CLI exige) num documento e nos efeitos embutidos.
 * Devolve true se mudou algo.
 */
export function fillKeys(doc) {
  let changed = false;
  const isFolder = doc._key?.startsWith("!folders!") || (doc.type === "Item" && "sorting" in doc && !("system" in doc));
  if (!doc._key && doc._id) {
    doc._key = isFolder ? `!folders!${doc._id}` : `!items!${doc._id}`;
    changed = true;
  }
  if (doc._key?.startsWith("!items!") && Array.isArray(doc.effects)) {
    for (const ef of doc.effects) {
      if (ef && typeof ef === "object" && ef._id && !ef._key) {
        ef._key = `!items.effects!${doc._id}.${ef._id}`;
        changed = true;
      }
    }
  }
  return changed;
}
