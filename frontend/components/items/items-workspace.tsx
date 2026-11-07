"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { ItemDialog, type ItemAction } from "./item-dialog";
import { itemsApi, type ItemPage } from "@/lib/items-api";

const PAGE_SIZE = 10;

export function ItemsWorkspace() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState<ItemPage | null>(null);
  const [offset, setOffset] = useState(0);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [action, setAction] = useState<ItemAction | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([
      controller.signal,
      AbortSignal.timeout(15000),
    ]);
    itemsApi
      .list(offset, PAGE_SIZE, signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        // Deleting the last record on a page (or an external deletion) may move its boundary.
        if (offset > 0 && offset >= result.total) {
          setOffset(
            Math.max(0, Math.ceil(result.total / PAGE_SIZE) - 1) * PAGE_SIZE,
          );
          return;
        }
        setPage(result);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          signal.aborted
            ? "Il server impiega troppo tempo a rispondere. Riprova."
            : err instanceof Error
              ? err.message
              : "Impossibile caricare gli items.",
        );
        setLoading(false);
      });
    return () => controller.abort();
  }, [offset, revision]);

  function reload(nextOffset = offset) {
    setLoading(true);
    setError("");
    setOffset(nextOffset);
    setRevision((value) => value + 1);
  }

  function openAction(next: ItemAction) {
    setNotice("");
    setAction(next);
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-white p-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Vai al contenuto
      </a>
      <aside className="flex flex-col bg-[#102b2b] text-white lg:sticky lg:top-0 lg:h-dvh">
        <div className="flex items-center justify-between p-5 lg:p-7">
          <Link
            href="/"
            aria-label="Triulza, pagina Items"
            className="flex items-center gap-3"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-teal-300 text-teal-950">
              <Icon name="box" width="23" height="23" />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              triulza<span className="text-teal-300">.</span>
            </span>
          </Link>
          <button
            className="rounded-lg p-2 text-teal-100 hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={menuOpen}
            aria-controls="workspace-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
        <div
          id="workspace-menu"
          className={`${menuOpen ? "flex" : "hidden"} flex-1 flex-col px-4 pb-5 lg:flex lg:px-5`}
        >
          <p className="px-3 pt-5 pb-3 text-[10px] font-semibold tracking-[0.18em] text-teal-100/50 uppercase">
            Workspace
          </p>
          <nav aria-label="Menu principale">
            <a
              href="#main-content"
              aria-current="page"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-3 py-3 text-sm font-medium"
            >
              <Icon name="box" className="text-teal-300" />
              Items
              <Icon name="arrow" className="ml-auto size-4 text-teal-300" />
            </a>
          </nav>
          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4 lg:mt-auto">
            <p className="text-sm font-medium text-teal-50">
              Un posto per le tue idee.
            </p>
            <p className="mt-2 text-xs leading-5 text-teal-100/60">
              Organizza gli items del progetto, un dettaglio alla volta.
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-white/10 px-2 pt-5">
            <span className="flex size-8 items-center justify-center rounded-full bg-teal-200/15 text-xs font-semibold text-teal-100">
              TH
            </span>
            <div>
              <p className="text-xs font-medium">Triulza Hackathon</p>
              <p className="mt-0.5 text-[11px] text-teal-100/50">
                Workspace del team
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-slate-200/80 bg-white px-5 text-sm sm:px-10">
          <div className="flex items-center gap-3 text-slate-400">
            <span>Workspace</span>
            <Icon name="arrow" className="size-3" />
            <span className="font-medium text-slate-700">Items</span>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-500">
            Hackathon workspace
          </span>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto max-w-7xl px-5 py-8 outline-none sm:px-10 sm:py-12"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.15em] text-teal-700 uppercase">
                Il tuo catalogo
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Items
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Tutti gli elementi del progetto, in un unico posto.
              </p>
            </div>
            <button
              className="button-primary"
              onClick={() => openAction({ mode: "create" })}
            >
              <Icon name="plus" className="size-4" />
              Nuovo item
            </button>
          </div>

          <div
            role="status"
            aria-live="polite"
            className={
              notice
                ? "mb-5 flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-800"
                : "sr-only"
            }
          >
            {notice && <Icon name="check" />}
            {notice}
          </div>

          <section
            aria-labelledby="items-heading"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/30"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="flex items-center gap-3">
                <h2
                  id="items-heading"
                  className="text-sm font-semibold text-slate-800"
                >
                  Tutti gli items
                </h2>
                <span className="rounded-md bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                  {loading || error ? "—" : (page?.total ?? 0)}
                </span>
              </div>
              <button
                className="button-secondary !px-3 !py-2 !text-xs"
                onClick={() => reload()}
                disabled={loading}
              >
                <Icon
                  name="refresh"
                  className={`size-3.5 ${loading ? "motion-safe:animate-spin" : ""}`}
                />
                Aggiorna
              </button>
            </div>

            <div aria-busy={loading}>
              {loading ? (
                <div
                  className="px-6 py-16 text-center text-sm text-slate-500"
                  role="status"
                >
                  Caricamento degli items…
                </div>
              ) : error ? (
                <div className="flex flex-col items-center gap-4 px-6 py-14 text-center">
                  <span className="rounded-full bg-red-50 p-3 text-red-600">
                    <Icon name="info" />
                  </span>
                  <div role="alert">
                    <h3 className="font-semibold text-slate-900">
                      Non riusciamo a caricare gli items
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                      {error}
                    </p>
                  </div>
                  <button className="button-secondary" onClick={() => reload()}>
                    Riprova
                  </button>
                </div>
              ) : !page?.items.length ? (
                <div className="flex flex-col items-center px-6 py-16 text-center">
                  <span className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Icon name="box" width="28" height="28" />
                  </span>
                  <h3 className="text-lg font-semibold">
                    Il prossimo item inizia qui
                  </h3>
                  <p className="mt-2 mb-6 max-w-sm text-sm leading-6 text-slate-500">
                    Il catalogo è ancora vuoto. Aggiungi il primo elemento del
                    tuo progetto.
                  </p>
                  <button
                    className="button-primary"
                    onClick={() => openAction({ mode: "create" })}
                  >
                    <Icon name="plus" className="size-4" />
                    Crea il primo item
                  </button>
                </div>
              ) : (
                <ul
                  aria-label="Elenco items"
                  className="divide-y divide-slate-100"
                >
                  <li
                    aria-hidden="true"
                    className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_100px] gap-6 bg-slate-50/80 px-6 py-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase md:grid"
                  >
                    <span>Nome / ID</span>
                    <span>Descrizione</span>
                    <span className="text-right">Azioni</span>
                  </li>
                  {page.items.map((item) => (
                    <li
                      key={item.id}
                      className="group grid items-center gap-3 px-5 py-5 hover:bg-slate-50/60 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_100px] md:gap-6"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-teal-700">
                          <Icon name="box" className="size-5" />
                        </span>
                        <div className="min-w-0">
                          <button
                            className="max-w-full truncate text-left text-sm font-semibold text-slate-800 hover:text-teal-700 hover:underline"
                            onClick={() => openAction({ mode: "view", item })}
                          >
                            {item.name}
                          </button>
                          <p className="mt-1 font-mono text-[11px] text-slate-400">
                            #{String(item.id).padStart(3, "0")}
                          </p>
                        </div>
                      </div>
                      <p className="line-clamp-2 break-words text-sm leading-6 text-slate-500">
                        {item.description || (
                          <span className="italic text-slate-400">
                            Nessuna descrizione
                          </span>
                        )}
                      </p>
                      <div className="flex justify-end gap-1">
                        <button
                          className="icon-button"
                          aria-label={`Modifica ${item.name}`}
                          title="Modifica item"
                          onClick={() => openAction({ mode: "edit", item })}
                        >
                          <Icon name="edit" className="size-4" />
                        </button>
                        <button
                          className="icon-button hover:!bg-red-50 hover:!text-red-700"
                          aria-label={`Elimina ${item.name}`}
                          title="Elimina item"
                          onClick={() => openAction({ mode: "delete", item })}
                        >
                          <Icon name="trash" className="size-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/40 px-5 py-4 text-xs text-slate-500 sm:px-6">
              <p>
                {!loading && !error && page
                  ? page.total
                    ? `${page.offset + 1}–${Math.min(page.offset + page.items.length, page.total)} di ${page.total} items`
                    : "0 items"
                  : "10 items per pagina"}
              </p>
              <div className="flex items-center gap-2">
                <button
                  className="button-secondary !px-3 !py-2 !text-xs"
                  disabled={loading || !!error || offset === 0}
                  onClick={() => reload(Math.max(0, offset - PAGE_SIZE))}
                >
                  Precedente
                </button>
                <button
                  className="button-secondary !px-3 !py-2 !text-xs"
                  disabled={
                    loading ||
                    !!error ||
                    !page ||
                    offset + PAGE_SIZE >= page.total
                  }
                  onClick={() => reload(offset + PAGE_SIZE)}
                >
                  Successiva
                </button>
              </div>
            </div>
          </section>
          <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-400">
            <Icon name="info" className="mt-0.5 size-3.5 shrink-0" />
            <span>
              Ambiente demo: gli items sono salvati in memoria e si ripristinano
              al riavvio del backend.
            </span>
          </p>
          <footer className="mt-16 flex items-center justify-between border-t border-slate-200/70 pt-5 text-[11px] text-slate-400">
            <span>Triulza Hackathon</span>
            <span>Uno spazio per costruire insieme.</span>
          </footer>
        </main>
      </div>
      {action && (
        <ItemDialog
          action={action}
          onClose={() => setAction(null)}
          onSaved={(message) => {
            setAction(null);
            setNotice(message);
            reload();
          }}
        />
      )}
    </div>
  );
}
