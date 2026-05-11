import { SparkleIcon } from "@phosphor-icons/react/ssr";
import type { UIMessage } from "ai";
import { Streamdown } from "streamdown";
import { cn } from "@/lib/utils";

export interface ChatMessageProps {
  className?: string;
  message: UIMessage;
}

export function ChatMessage({ message, className }: ChatMessageProps) {
  const text = message.parts
    .filter(
      (part): part is { type: "text"; text: string } => part.type === "text",
    )
    .map((part) => part.text)
    .join("");

  return (
    <div
      className={cn(
        "flex gap-3",
        {
          "self-start": message.role === "assistant",
          "self-end": message.role === "user",
        },
        className,
      )}
    >
      {message.role === "assistant" && (
        <div className="flex items-center justify-center size-8 shrink-0 rounded-full bg-stone-900 text-stone-50">
          <SparkleIcon className="size-4" />
        </div>
      )}

      <Streamdown
        className={cn("max-w-prose px-4 py-3 text-sm rounded-2xl", {
          "bg-stone-100 text-stone-700 rounded-tl-md":
            message.role === "assistant",
          "bg-purple-600 text-white rounded-tr-md": message.role === "user",
        })}
      >
        {text}
      </Streamdown>
    </div>
  );
}
