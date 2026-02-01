"use client";

import { useState } from "react";

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function MessageInput({ onSend, disabled }: Readonly<MessageInputProps>) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input);
      setInput("");
    }
  };

  const quickQuestions = [
    "🎁 Gift for girlfriend",
    "🧥 Winter jackets <$100",
    "⚖️ Compare jackets",
    "📏 Size availability",
  ];

  return (
    <div className="space-y-3">
      {/* Quick Questions */}
      <div className="flex flex-wrap gap-2">
        {quickQuestions.map((question) => (
          <button
            key={question}
            onClick={() => {
              const fullMessage = {
                "🎁 Gift for girlfriend": "I need a gift for my girlfriend",
                "🧥 Winter jackets <$100": "Show me winter jackets under $100",
                "⚖️ Compare jackets": "What's the difference between these jackets?",
                "📏 Size availability": "Do you have this in medium?",
              }[question] || question;
              onSend(fullMessage);
              setInput("");
            }}
            disabled={disabled}
            className="px-3 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-300 rounded-full text-xs md:text-sm font-medium hover:from-blue-100 hover:to-blue-200 transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {question}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything... (e.g., 'Show me jackets under $100')"
          disabled={disabled}
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {disabled ? "⏳" : "📤"}
        </button>
      </form>
    </div>
  );
}
