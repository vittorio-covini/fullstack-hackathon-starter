"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { itemsApi, type Item } from "@/lib/items-api";
import { Icon } from "@/components/icon";

export type ItemAction =
  { mode: "create" } | { mode: "edit" | "delete" | "view"; item: Item };

export function ItemDialog({
  action,
  onClose,
  onSaved,
}: {
  action: ItemAction;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const item = action.mode === "create" ? undefined : action.item;
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const title = {
    create: "Nuovo item",
    edit: "Modifica item",
    delete: "Elimina item",
    view: "Dettaglio item",
  }[action.mode];

  useEffect(() => {
    const element = dialog.current;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    element?.showModal();
    element?.querySelector<HTMLInputElement>("input")?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previous;
      requestAnimationFrame(() => {
        if (trigger?.isConnected) trigger.focus();
        else document.getElementById("main-content")?.focus();
      });
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || action.mode === "view") return;
    if (action.mode !== "delete" && !name.trim()) {
      setError("Inserisci un nome: non può contenere solo spazi.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (action.mode === "delete") await itemsApi.remove(action.item.id);
      else if (action.mode === "edit")
        await itemsApi.update(action.item.id, {
          name: name.trim(),
          description: description.trim(),
        });
      else
        await itemsApi.create({
          name: name.trim(),
          description: description.trim(),
        });
      onSaved(
        {
          create: "Item creato correttamente.",
          edit: "Modifiche salvate.",
          delete: "Item eliminato.",
        }[action.mode],
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Si è verificato un errore. Riprova.",
      );
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={
        action.mode === "delete" ? `${id}-description` : undefined
      }
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={submit} aria-busy={busy}>
        <div className="flex items-start justify-between border-b border-slate-100 p-6">
          <div>
            <p className="mb-1 text-xs font-semibold tracking-widest text-teal-700 uppercase">
              Gestione items
            </p>
            <h2 id={`${id}-title`} className="text-xl font-semibold">
              {title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            disabled={busy}
            aria-label="Chiudi finestra"
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="space-y-5 p-6">
          {action.mode === "delete" ? (
            <p
              id={`${id}-description`}
              className="break-words text-sm leading-6 text-slate-600"
            >
              Vuoi eliminare{" "}
              <strong className="text-slate-900">{item?.name}</strong>?
              L’operazione è definitiva.
            </p>
          ) : action.mode === "view" ? (
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-slate-500">ID</dt>
                <dd className="mt-1 font-mono">#{item?.id}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Nome</dt>
                <dd className="mt-1 break-words font-medium">{name}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Descrizione</dt>
                <dd className="mt-1 break-words whitespace-pre-wrap">
                  {description || "Nessuna descrizione"}
                </dd>
              </div>
            </dl>
          ) : (
            <>
              <div>
                <label htmlFor={`${id}-name`} className="field-label">
                  Nome <span className="text-teal-700">*</span>
                </label>
                <input
                  id={`${id}-name`}
                  className="field-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  maxLength={100}
                  disabled={busy}
                  autoComplete="off"
                  placeholder="Es. Kit di benvenuto"
                  aria-describedby={`${id}-name-help`}
                />
                <p
                  id={`${id}-name-help`}
                  className="mt-2 text-xs text-slate-500"
                >
                  Obbligatorio · massimo 100 caratteri
                </p>
              </div>
              <div>
                <label
                  htmlFor={`${id}-description-field`}
                  className="field-label"
                >
                  Descrizione{" "}
                  <span className="font-normal text-slate-400">
                    (facoltativa)
                  </span>
                </label>
                <textarea
                  id={`${id}-description-field`}
                  className="field-input min-h-32 resize-y"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={1000}
                  disabled={busy}
                  placeholder="Aggiungi qualche dettaglio…"
                  aria-describedby={`${id}-count`}
                />
                <p
                  id={`${id}-count`}
                  className="mt-2 text-right text-xs text-slate-500"
                >
                  {description.length}/1000
                </p>
              </div>
            </>
          )}
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}
        </div>
        <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
          <button
            type="button"
            className="button-secondary"
            disabled={busy}
            onClick={onClose}
          >
            {action.mode === "view" ? "Chiudi" : "Annulla"}
          </button>
          {action.mode !== "view" && (
            <button
              type="submit"
              className={
                action.mode === "delete" ? "button-danger" : "button-primary"
              }
              disabled={busy}
            >
              {busy
                ? "Operazione in corso…"
                : action.mode === "delete"
                  ? "Elimina item"
                  : action.mode === "create"
                    ? "Crea item"
                    : "Salva modifiche"}
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
