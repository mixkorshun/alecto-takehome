import { PaperPlaneRightIcon } from "@phosphor-icons/react/ssr";
import type { KeyboardEvent, SubmitEvent } from "react";

export interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled,
  placeholder,
}: ChatInputProps) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSend();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 rounded-xl bg-white px-3 py-1 ring-1 ring-stone-200 transition focus-within:ring-stone-400 focus-within:shadow"
    >
      <textarea
        rows={2}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 resize-none bg-transparent py-2 text-sm leading-6 text-stone-900 placeholder:text-stone-400 focus:outline-none disabled:cursor-not-allowed"
      />

      <button
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className="mb-1 grid size-9 place-items-center rounded-lg bg-stone-900 text-white transition disabled:bg-stone-200 disabled:text-stone-400"
      >
        <PaperPlaneRightIcon className="size-4" />
      </button>
    </form>
  );
}
