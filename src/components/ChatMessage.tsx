"use client";

import { Message } from "@/types/chat";
import ProductCard from "./ProductCard";
import SuggestionButtons from "./SuggestionButtons";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: Readonly<ChatMessageProps>) {
  const isBot = message.sender === "bot";

  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} animate-slideIn`}>
      <div
        className={`max-w-2xl ${
          isBot
            ? "bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 rounded-3xl rounded-tl-sm border border-gray-200 shadow-md"
            : "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-3xl rounded-tr-sm shadow-lg"
        } p-4`}
      >
        {/* Message Text */}
        <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap break-words font-medium">
          {message.text}
        </p>

        {/* Products Display */}
        {message.products && message.products.length > 0 && (
          <div className="mt-4 space-y-3">
            {message.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Suggestions */}
        {message.suggestions && message.suggestions.length > 0 && (
          <div className="mt-4">
            <SuggestionButtons suggestions={message.suggestions} />
          </div>
        )}

        {/* Timestamp */}
        <p
          className={`text-xs mt-2 opacity-70 ${
            isBot ? "text-gray-600" : "text-blue-100"
          }`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
