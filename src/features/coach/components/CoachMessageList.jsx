import { useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";
import CoachMessage from "./CoachMessage";

const TOPIC_EXAMPLES = [
  "Career planning",
  "Resume preparation",
  "Interview preparation",
  "Skill development",
  "Job application guidance",
];

export default function CoachMessageList({
  messages,
  isPending,
  onSelectTopicPrompt,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isPending]);

  if (messages.length === 0 && !isPending) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <MessageSquare className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-base font-semibold text-slate-900">
          Ask the TalentIQ Career Coach
        </h2>
        <p className="mt-1.5 max-w-md text-sm text-slate-500">
          Conversations are kept for this session only. Ask a question about
          your skills, resume, ATS match, or career preparation.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {TOPIC_EXAMPLES.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() =>
                onSelectTopicPrompt?.(`Give me guidance on ${topic.toLowerCase()}.`)
              }
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/40"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 overflow-y-auto p-5">
      {messages.map((item) => (
        <CoachMessage key={item.id} item={item} />
      ))}

      {isPending && (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-500">
            Generating response...
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
