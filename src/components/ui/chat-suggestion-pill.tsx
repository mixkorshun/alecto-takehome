import type { ReactNode } from "react";

export interface ChatSuggestionPillProps {
  onSelect: () => void;
  disabled?: boolean;
  children: ReactNode;
}

export function ChatSuggestionPill({
  onSelect,
  disabled,
  children,
}: ChatSuggestionPillProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className="cursor-pointer rounded-full bg-white px-3 py-1 text-xs text-stone-700 ring-1 ring-stone-200/80 transition hover:bg-stone-50 hover:ring-border disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  );
}
