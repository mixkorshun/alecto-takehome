"use client";

import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";

import { ChatInput } from "@/components/ui/chat-input";
import { ChatMessage } from "@/components/ui/chat-message";
import { ChatSuggestionPill } from "@/components/ui/chat-suggestion-pill";
import { Widget, WidgetContent, WidgetFooter } from "@/components/ui/widget";
import { cn } from "@/lib/utils";

export interface ChatProps {
  initialMessages: UIMessage[];
  suggestions: string[];
  className?: string;
}

export function Chat({ initialMessages, suggestions, className }: ChatProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");

  const { messages, sendMessage, status } = useChat({
    messages: initialMessages,
  });

  const isStreaming = status === "submitted" || status === "streaming";

  const lastMessage = messages.at(-1);
  const lastMessageId = lastMessage?.id;

  // biome-ignore lint/correctness/useExhaustiveDependencies: auto scroll every time here's a new message
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [lastMessageId]);

  const handleSend = (text: string) => {
    sendMessage({
      text,
    });

    setInputValue("");
  };

  const handleSubmit = () => {
    const text = inputValue.trim();
    if (!text || isStreaming) return;
    handleSend(text);
  };

  return (
    <Widget className={cn("h-160 md:h-full", className)}>
      <WidgetContent
        ref={scrollRef}
        className="flex-1 overflow-y-auto flex flex-col gap-4"
      >
        {messages.map((message) => {
          return <ChatMessage key={message.id} message={message} />;
        })}
      </WidgetContent>

      <WidgetFooter className="flex-col items-stretch gap-3">
        {messages.length === 1 && suggestions.length > 0 && (
          <div>
            <div className="mb-2 text-xs text-stone-600">Suggested</div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <ChatSuggestionPill
                  key={suggestion}
                  onSelect={() => handleSend(suggestion)}
                  disabled={isStreaming}
                >
                  {suggestion}
                </ChatSuggestionPill>
              ))}
            </div>
          </div>
        )}

        <ChatInput
          placeholder="Ask anything about your case..."
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSubmit}
          disabled={isStreaming}
        />
      </WidgetFooter>
    </Widget>
  );
}
