import { useEffect, useRef, useState } from "react";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  multiline?: boolean;
}

export function EditableText({
  value,
  onChange,
  className = "",
  placeholder = "Clic para editar",
  multiline = false,
}: EditableTextProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!editing) setDraft(value);
  }, [value, editing]);

  useEffect(() => {
    if (!editing) return;
    const el = multiline ? areaRef.current : inputRef.current;
    if (el) {
      el.focus();
      el.select();
    }
  }, [editing, multiline]);

  const commit = () => {
    setEditing(false);
    const trimmed = draft.trim();
    if (trimmed !== value) onChange(trimmed || value);
  };

  if (editing) {
    const sharedClass = `w-full rounded border border-[var(--accent)] bg-white px-2 py-1 text-sm outline-none ${className}`;
    const onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !multiline) commit();
      if (e.key === "Escape") {
        setDraft(value);
        setEditing(false);
      }
    };

    return multiline ? (
      <textarea
        ref={areaRef}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={onKeyDown}
        rows={2}
        className={sharedClass}
      />
    ) : (
      <input
        ref={inputRef}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={onKeyDown}
        className={sharedClass}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      title="Clic para editar"
      className={`group w-full text-left transition hover:text-[var(--accent)] ${className}`}
    >
      <span className={value ? "" : "text-slate-400 italic"}>
        {value || placeholder}
      </span>
      <span className="ml-1 hidden text-xs text-slate-400 group-hover:inline">
        (editar)
      </span>
    </button>
  );
}
