import { BookOpen } from "lucide-react";
import EmptyState from "../../../components/ui/EmptyState";
import AssessmentTopicCard from "./AssessmentTopicCard";

export default function AssessmentTopicList({
  topics,
  startingTopic,
  isAnyStarting,
  canStart,
  actionLabel,
  onStartTopic,
}) {
  if (!Array.isArray(topics) || topics.length === 0) {
    return (
      <EmptyState
        icon={BookOpen}
        title="No assessment topics available"
        description="There are currently no skill assessment topics published."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((item) => (
        <AssessmentTopicCard
          key={item.topic}
          topicItem={item}
          isStarting={startingTopic === item.topic}
          disabled={isAnyStarting}
          canStart={canStart}
          actionLabel={actionLabel}
          onStart={onStartTopic}
        />
      ))}
    </div>
  );
}
