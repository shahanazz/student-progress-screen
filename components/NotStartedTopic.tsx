'use client'

import type { Topic } from "@/lib/types";

interface NotStartedTopicProps {
  topic: Topic;
  onAction?: (topicId: number) => void;
}

export const NotStartedTopic = ({
  topic,
  onAction,
}: NotStartedTopicProps) => {
  return (
    <article
      onClick={() => onAction?.(topic.id)}
      className="
        group cursor-pointer
        rounded-xl border border-emerald-100
        bg-emerald-50/50 p-5
        transition-all duration-200
        hover:border-emerald-200
        hover:bg-emerald-50
        hover:shadow-sm
      "
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Topic information */}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-gray-900">
              {topic.name}
            </h3>

            <span
              className="
                rounded-full
                bg-white px-2 py-0.5
                text-[10px] font-medium
                text-emerald-600
                ring-1 ring-emerald-100
              "
            >
              Ready to begin
            </span>
          </div>

          <p className="mt-1.5 text-xs text-gray-500">
            Start learning this topic and build your mastery.
          </p>
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onAction?.(topic.id);
          }}
          className="
            inline-flex shrink-0 items-center justify-center
            gap-2 rounded-lg
            bg-emerald-600 px-4 py-2
            text-xs font-semibold text-white
            shadow-sm
            transition-all duration-200
            hover:bg-emerald-700
            hover:shadow
            active:scale-[0.98]
          "
        >
          Start learning

          <span
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            →
          </span>
        </button>
      </div>
    </article>
  );
};