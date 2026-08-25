import { studentData } from "@/lib/data";
import { getProgressStats } from "@/lib/utils";

export const OverviewStats = () => {
  const { topics } = studentData;

  const { startedTopics, notStartedTopics, needsFocusTopics, progress } =
    getProgressStats(topics);

  const stats = [
    {
      value: `${progress}%`,
      label: "Progress",
      subtext: "Studied topics",
      type: "progress",
      rawValue: progress,
    },
    {
      value: `${startedTopics.length}/${topics.length}`,
      label: "Topics",
      subtext:
        notStartedTopics.length > 0
          ? `${notStartedTopics.length} left to start`
          : "All topics started",
      type: "topics",
    },
    {
      value: `${needsFocusTopics.length}`,
      label: "Needs Focus",
      subtext:
        needsFocusTopics.length > 0
          ? "Worth practising next"
          : "Nothing needs attention",
      type: "focus",
    },
    {
      value: `${notStartedTopics.length}`,
      label: "Not Started",
      subtext:
        notStartedTopics.length > 0 ? "Ready to learn" : "Everything started",
      type: "not-started",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-gray-900">
          Overview
        </h2>

        {needsFocusTopics.length > 0 ? (
          <span
            className="
              rounded-full
              border border-amber-100
              bg-amber-50
              px-2.5 py-1
              text-xs font-medium
              text-amber-700
            "
          >
            Needs attention
          </span>
        ) : (
          <span
            className="
              rounded-full
              border border-emerald-100
              bg-emerald-50
              px-2.5 py-1
              text-xs font-medium
              text-emerald-700
            "
          >
            On track
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="
              group
              rounded-2xl
              border border-gray-200
              bg-white
              p-4
              transition-all duration-200
              hover:-translate-y-0.5
              hover:border-gray-300
              hover:shadow-md
              sm:p-5
            "
          >
            {/* Value */}
            <p
              className={`
                text-2xl
                font-bold
                tracking-tight
                sm:text-3xl
                ${stat.type === "focus" ? "text-amber-600" : "text-gray-900"}
              `}
            >
              {stat.value}
            </p>

            {/* Label */}
            <p className="mt-1 text-sm font-semibold text-gray-800">
              {stat.label}
            </p>

            {/* Progress bar */}
            {stat.type === "progress" && (
              <div className="mt-3">
                <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="
                      h-full
                      rounded-full
                      bg-emerald-500
                      transition-all
                      duration-500
                    "
                    style={{
                      width: `${stat.rawValue}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Supporting text */}
            <p
              className={`
                mt-2
                text-xs
                ${
                  stat.type === "focus"
                    ? "font-medium text-amber-600"
                    : stat.type === "not-started"
                      ? "text-emerald-600"
                      : "text-gray-500"
                }
              `}
            >
              {stat.subtext}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
