"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { brandDirectoryEntries, currentOralNicotineBrands } from "@/lib/brands";
import { useLanguage } from "@/components/layout/language-provider";
import { tr } from "@/lib/i18n";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pressedOutsideRef = useRef(false);
  const router = useRouter();
  const { locale } = useLanguage();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const matchedBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return currentOralNicotineBrands.slice(0, 6);
    return brandDirectoryEntries
      .filter((entry) => {
        const text = [
          entry.brand.name,
          entry.brand.parentCompany,
          entry.country.name.en,
          entry.country.name.zh,
          ...entry.formats.flatMap((f) => [f.name.en, f.name.zh]),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return text.includes(q);
      })
      .slice(0, 6);
  }, [query]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(`/products${trimmed ? `?query=${encodeURIComponent(trimmed)}` : ""}`);
    setOpen(false);
  }

  function isOutsideDialog(event: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) {
    const r = dialog.getBoundingClientRect();
    return (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    );
  }

  return (
    <>
      <button
        type="button"
        className="nav-search"
        onClick={() => setOpen(true)}
        aria-label={tr(locale, "Open global search")}
      >
        <Search size={15} aria-hidden="true" />
        <span>{tr(locale, "Search")}</span>
        <kbd>⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="search-dialog"
        aria-label={tr(locale, "Global search")}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setOpen(false)}
        onPointerDown={(event) => {
          if (!("closedBy" in HTMLDialogElement.prototype) && dialogRef.current) {
            pressedOutsideRef.current = isOutsideDialog(event, dialogRef.current);
          }
        }}
        onPointerUp={(event) => {
          if (
            !("closedBy" in HTMLDialogElement.prototype) &&
            dialogRef.current &&
            pressedOutsideRef.current &&
            isOutsideDialog(event, dialogRef.current)
          ) {
            setOpen(false);
          }
          pressedOutsideRef.current = false;
        }}
      >
        <form className="search-dialog-form" onSubmit={submit}>
          <Search size={19} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr(locale, "Search brands, products, or mg...")}
            aria-label={tr(locale, "Search catalog")}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={tr(locale, "Close search")}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </form>

        {matchedBrands.length > 0 && (
          <div className="search-dialog-brands">
            <p className="search-dialog-label">
              {query.trim()
                ? tr(locale, "Matching brands")
                : tr(locale, "Oral nicotine brands")}
            </p>
            <div className="search-dialog-brand-list">
              {matchedBrands.map((entry) => (
                <Link
                  key={entry.brand.id}
                  href={`/brands/${entry.brand.slug}`}
                  className="search-dialog-brand-item"
                  onClick={() => setOpen(false)}
                >
                  <div>
                    <strong>{entry.brand.name}</strong>
                    <span>
                      {entry.formats.map((f) => f.name[locale]).join(" · ")} ·{" "}
                      {entry.products.length}{" "}
                      {locale === "zh" ? "款规格" : "variants"}
                    </span>
                  </div>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="search-dialog-footer">
          <button
            type="button"
            className="search-submit"
            onClick={() => {
              const trimmed = query.trim();
              router.push(`/products${trimmed ? `?query=${encodeURIComponent(trimmed)}` : ""}`);
              setOpen(false);
            }}
          >
            <span>{tr(locale, "Search products")}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
