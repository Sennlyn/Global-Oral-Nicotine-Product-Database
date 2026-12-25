"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  meta?: string;
}

/**
 * Apple-style custom dropdown popover replacing native OS <select> menus.
 * Supports hidden form `name` submission, full keyboard nav (ArrowUp/Down, Enter, Escape),
 * click-outside dismissal, and accessible listbox semantics.
 */
export function CustomSelect({
  value,
  onChange,
  options,
  ariaLabel,
  placeholder = "Select…",
  name,
  className = "",
  prefix,
  compact = false,
  align = "left",
}: {
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  ariaLabel: string;
  placeholder?: string;
  name?: string;
  className?: string;
  prefix?: ReactNode;
  compact?: boolean;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, options.findIndex((o) => o.value === value)),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listboxId = useId();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setActiveIndex(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const commit = (val: string) => {
    onChange(val);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleOpen();
      }
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(options.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + Math.max(options.length, 1)) % Math.max(options.length, 1));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const target = options[activeIndex];
      if (target) commit(target.value);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(options.length - 1, 0));
    }
  };

  return (
    <div
      ref={rootRef}
      className={`apple-select${compact ? " is-compact" : ""}${open ? " is-open" : ""}${className ? ` ${className}` : ""}`}
    >
      {name && <input type="hidden" name={name} value={value} />}
      <button
        type="button"
        className="apple-select-trigger"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
      >
        {prefix && <span className="apple-select-prefix">{prefix}</span>}
        <span className="apple-select-value">{selected?.label ?? placeholder}</span>
        <ChevronDown size={14} aria-hidden="true" className="apple-select-chevron" />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`apple-select-menu${align === "right" ? " is-right" : ""}`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === activeIndex;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`apple-select-option${isSelected ? " is-selected" : ""}${isHighlighted ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => commit(opt.value)}
                >
                  <span className="apple-select-opt-text">
                    <span>{opt.label}</span>
                    {opt.meta && <small>{opt.meta}</small>}
                  </span>
                  {isSelected && <Check size={14} aria-hidden="true" className="apple-select-check" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
