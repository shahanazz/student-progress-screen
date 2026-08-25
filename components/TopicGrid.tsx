import { TopicCard } from "./TopicCard";
import { NotStartedTopic } from "./NotStartedTopic";
import { studentData } from "@/lib/data";
import type { Topic } from "@/lib/types";
import { getTopicGroups } from "@/lib/utils";

const topics = studentData.topics;

interface TopicSectionProps {
  title: string;
  description: string;
  topics: Topic[];
  variant: "attention" | "developing" | "strong";
}

const sectionStyles = {
  attention: {
    dot: "bg-amber-500",
    title: "text-gray-900",
    description: "text-gray-500",
    badge: "bg-amber-50 text-amber-700",
    badgeText: "Focus",
  },

  developing: {
    dot: "bg-blue-500",
    title: "text-gray-900",
    description: "text-gray-500",
    badge: "bg-blue-50 text-blue-700",
    badgeText: "Building",
  },

  strong: {
    dot: "bg-emerald-500",
    title: "text-gray-900",
    description: "text-gray-500",
    badge: "bg-emerald-50 text-emerald-700",
    badgeText: "Strong",
  },
};

const TopicSection = ({
  title,
  description,
  topics,
  variant,
}: TopicSectionProps) => {
  if (topics.length === 0) {
    return null;
  }

  const styles = sectionStyles[variant];

  return (
    <section>
      {/* Section heading */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            {/* Status indicator */}
            <span
              className={`h-2 w-2 rounded-full ${styles.dot}`}
              aria-hidden="true"
            />

            {/* Title */}
            <h3 className={`text-sm font-semibold ${styles.title}`}>{title}</h3>

            {/* Badge */}
            <span
              className={`
                rounded-full px-2 py-0.5
                text-[10px] font-semibold
                ${styles.badge}
              `}
            >
              {styles.badgeText}
            </span>
          </div>

          {/* Description */}
          <p className={`mt-1.5 text-xs ${styles.description}`}>
            {description}
          </p>
        </div>

        {/* Topic count */}
        <span className="text-xs font-medium text-gray-400">
          {topics.length} {topics.length === 1 ? "topic" : "topics"}
        </span>
      </div>

      {/* Topic cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </section>
  );
};

export const TopicGrid = () => {
  const { notStarted, needsAttention, developing, strong } =
    getTopicGroups(topics);

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-gray-900">
            Your topics
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            See where you're progressing and where to focus next.
          </p>
        </div>

        {/* Topic count */}
        <div
          className="
            shrink-0
            rounded-lg
            border border-gray-200
            bg-gray-50
            px-3 py-1.5
            text-xs font-medium
            text-gray-500
          "
        >
          {topics.length} {topics.length === 1 ? "topic" : "topics"}
        </div>
      </div>

      {/* Topic groups */}
      <div className="mt-8 space-y-10">
        {/* Needs attention */}
        <TopicSection
          title="Needs attention"
          description="Topics where a little more practice could help."
          topics={needsAttention}
          variant="attention"
        />

        {/* Not started */}
        {notStarted.length > 0 && (
          <section>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />

                  <h3 className="text-sm font-semibold text-gray-900">
                    Not started
                  </h3>

                  <span
                    className="
                      rounded-full
                      bg-emerald-50
                      px-2 py-0.5
                      text-[10px]
                      font-semibold
                      text-emerald-600
                    "
                  >
                    {notStarted.length} available
                  </span>
                </div>

                <p className="mt-1.5 text-xs text-gray-500">
                  Start a new topic and begin building your mastery.
                </p>
              </div>
            </div>

            {/* Not-started topics */}
            <div className="mt-4 space-y-3">
              {notStarted.map((topic) => (
                <NotStartedTopic key={topic.id} topic={topic} />
              ))}
            </div>
          </section>
        )}

        {/* Developing */}
        <TopicSection
          title="Developing"
          description="You're making progress. Keep building your understanding."
          topics={developing}
          variant="developing"
        />

        {/* Strong */}
        <TopicSection
          title="Strong"
          description="Great work. Keep these topics fresh with occasional review."
          topics={strong}
          variant="strong"
        />
      </div>
    </section>
  );
};
