import type { Registration, TierId } from "./rules";

export type Draft = {
  tierId: TierId;
  registration: Registration;
};

export type Order = {
  code: string;
  tierId: TierId;
  name: string;
  nikMasked: string;
  email: string;
  method: string;
  total: number;
  createdAt: string;
};

const DRAFT_KEY = "sb.draft";
const ORDER_KEY = "sb.order";

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

function read<T>(key: string, guard: (value: unknown) => value is T): T | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return guard(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function saveDraft(draft: Draft): void {
  storage()?.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function readDraft(): Draft | null {
  return read(
    DRAFT_KEY,
    (value): value is Draft =>
      isRecord(value) &&
      typeof value.tierId === "string" &&
      isRecord(value.registration) &&
      typeof value.registration.fullName === "string",
  );
}

export function clearDraft(): void {
  storage()?.removeItem(DRAFT_KEY);
}

export function saveOrder(order: Order): void {
  storage()?.setItem(ORDER_KEY, JSON.stringify(order));
}

export function readOrder(): Order | null {
  return read(
    ORDER_KEY,
    (value): value is Order =>
      isRecord(value) && typeof value.code === "string" && typeof value.name === "string",
  );
}

const ALPHABET = "ACDEFGHJKLMNPQRTUVWXY34679";

export function makeOrderCode(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const body = Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("");
  return `SB-${body}`;
}
