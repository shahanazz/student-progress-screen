"use client";

import { Topic } from "@/lib/types";
import { formatRelativeDate, getTopicStatus } from "@/lib/utils";

interface TopicCardProps {
  topic: Topic;
  onAction?: (topicId: number) => void;
}

export const TopicCard = ({ topic, onAction }: TopicCardProps) => {
  const { id, name, mastery, questionsAttempted, lastStudied } = topic;

  const { notStarted, status, action } = getTopicStatus(topic);

  const handleAction = () => {
    onAction?.(id);
  };

  return (
    <article
      onClick={handleAction}
      className="
        group cursor-pointer
        rounded-2xl border border-gray-200
        bg-white p-4
        transition-all duration-200
        hover:-translate-y-0.5
        hover:border-emerald-200
        hover:shadow-lg hover:shadow-gray-100
        active:translate-y-0
      "
    >
      {/* Topic + mastery */}
      <div className="flex items-start justify-between">
        <div>
          <h3
            className="
            text-[15px] font-semibold text-gray-900
            transition-colors
            group-hover:text-emerald-700
          "
          >
            {name}
          </h3>

          <p
            className={`
              mt-1 text-xs font-medium
              ${
                notStarted
                  ? "text-emerald-600"
                  : mastery >= 85
                    ? "text-emerald-600"
                    : mastery >= 70
                      ? "text-gray-600"
                      : "text-amber-600"
              }
            `}
          >
            {status}
          </p>
        </div>

        {!notStarted && (
          <span className="text-lg font-semibold tracking-tight text-gray-900">
            {mastery}%
          </span>
        )}
      </div>

      {/* Progress */}
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className="
            h-full rounded-full
            bg-emerald-500
            transition-all duration-500
            group-hover:bg-emerald-600
          "
          style={{ width: `${mastery}%` }}
        />
      </div>

      {/* Metadata / encouragement */}
      <div className="mt-4">
        {notStarted ? (
          <p className="text-xs leading-5 text-gray-500">
            Start with a few questions and build your mastery.
          </p>
        ) : (
          <p className="text-xs text-gray-500">
            {questionsAttempted} questions
            {lastStudied && ` · ${formatRelativeDate(lastStudied)}`}
          </p>
        )}
      </div>

      {/* Learning action */}
      <div
        className="
          mt-5 flex items-center
          text-sm font-semibold text-emerald-600
          transition-colors
          group-hover:text-emerald-700
        "
      >
        <span>{action}</span>

        <span
          className="
            ml-2
            transition-transform duration-200
            group-hover:translate-x-1
          "
          aria-hidden="true"
        >
          →
        </span>
      </div>
    </article>
  );
};
