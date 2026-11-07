import { publicConfig } from "./config";

export type ItemInput = { name: string; description: string };
export type Item = ItemInput & { id: number };
export type ItemPage = {
  items: Item[];
  total: number;
  offset: number;
  limit: number;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(
      `${publicConfig.apiBaseUrl.replace(/\/$/, "")}/api/items${path}`,
      {
        ...options,
        headers: {
          ...(options.body ? { "Content-Type": "application/json" } : {}),
          ...options.headers,
        },
        cache: "no-store",
        signal: options.signal ?? AbortSignal.timeout(15000),
      },
    );
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new Error(
      "Il server non risponde. Verifica la connessione e riprova.",
    );
  }

  if (!response.ok) {
    if (response.status === 404)
      throw new Error("Questo item non esiste più. Aggiorna l’elenco.");
    if (response.status === 422)
      throw new Error(
        "Controlla i dati: nome da 1 a 100 caratteri e descrizione fino a 1000.",
      );
    throw new Error(
      "Non è stato possibile completare l’operazione. Riprova tra poco.",
    );
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const itemsApi = {
  list: (offset: number, limit: number, signal?: AbortSignal) =>
    request<ItemPage>(`?offset=${offset}&limit=${limit}`, { signal }),
  create: (item: ItemInput) =>
    request<Item>("", { method: "POST", body: JSON.stringify(item) }),
  update: (id: number, item: ItemInput) =>
    request<Item>(`/${id}`, { method: "PUT", body: JSON.stringify(item) }),
  remove: (id: number) => request<void>(`/${id}`, { method: "DELETE" }),
};
