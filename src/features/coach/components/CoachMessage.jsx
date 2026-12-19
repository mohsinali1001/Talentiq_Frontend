import { Bot, User } from "lucide-react";
import MarkdownText from "../../../components/shared/MarkdownText";
import { formatDateTime } from "../../../lib/utils/formatters";

export default function CoachMessage({ item }) {
  const isUser = item.sender === "user";

  return (
    <div
      className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : "flex-row"
        }`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isUser ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
          }`}
      >
        {isUser ? (
          <User className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Bot className="h-4 w-4" aria-hidden="true" />
        )}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[75%] ${isUser
          ? "bg-blue-600 text-white"
          : "border border-slate-200 bg-white text-slate-800"
          }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{item.text}</p>
        ) : (
          <MarkdownText text={item.text} />
        )}
        {item.timestamp && (
          <p
            className={`mt-1.5 text-[11px] ${isUser ? "text-blue-100" : "text-slate-400"
              }`}
          >
            {formatDateTime(item.timestamp)}
          </p>
        )}
      </div>
    </div>
  );
}
