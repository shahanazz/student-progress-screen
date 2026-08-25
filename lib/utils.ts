import type { Topic } from "@/lib/types";

export const getProgressStats = (topics: Topic[]) => {
  const startedTopics = topics.filter((topic) => topic.questionsAttempted > 0);

  const notStartedTopics = topics.filter(
    (topic) => topic.mastery === 0 && topic.questionsAttempted === 0,
  );

  const needsFocusTopics = topics.filter(
    (topic) => topic.questionsAttempted > 0 && topic.mastery < 60,
  );

  const progress =
    startedTopics.length > 0
      ? Math.round(
          startedTopics.reduce((total, topic) => total + topic.mastery, 0) /
            startedTopics.length,
        )
      : 0;

  return {
    startedTopics,
    notStartedTopics,
    needsFocusTopics,
    progress,
  };
};

export const getDaysUntilExam = (examDate: string) => {
  const today = new Date();
  const exam = new Date(`${examDate}T00:00:00`);

  today.setHours(0, 0, 0, 0);

  const difference = exam.getTime() - today.getTime();

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
};

export const getTopicStatus = (topic: Topic) => {
  const notStarted = topic.mastery === 0 && topic.questionsAttempted === 0;

  if (notStarted) {
    return {
      notStarted: true,
      status: "Ready to learn",
      action: "Start learning",
    };
  }

  if (topic.mastery >= 85) {
    return {
      notStarted: false,
      status: "Strong",
      action: "Review topic",
    };
  }

  if (topic.mastery >= 70) {
    return {
      notStarted: false,
      status: "Good progress",
      action: "Practice topic",
    };
  }

  return {
    notStarted: false,
    status: "Needs practice",
    action: "Practice topic",
  };
};

export const formatRelativeDate = (date: string | null) => {
  if (!date) return "";

  const studiedDate = new Date(date);
  const today = new Date();

  const diffMs = today.getTime() - studiedDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  }

  if (diffDays === 1) {
    return "Yesterday";
  }

  if (diffDays < 30) {
    return `${diffDays} days ago`;
  }

  const months = Math.floor(diffDays / 30);

  if (months === 1) {
    return "1 month ago";
  }

  return `${months} months ago`;
};

export const getTopicGroups = (topics: Topic[]) => {
  const notStarted = topics.filter(
    (topic) => topic.mastery === 0 && topic.questionsAttempted === 0,
  );

  const needsAttention = topics
    .filter((topic) => topic.questionsAttempted > 0 && topic.mastery < 60)
    .sort((a, b) => a.mastery - b.mastery);

  const developing = topics
    .filter(
      (topic) =>
        topic.questionsAttempted > 0 &&
        topic.mastery >= 60 &&
        topic.mastery < 85,
    )
    .sort((a, b) => a.mastery - b.mastery);

  const strong = topics
    .filter((topic) => topic.questionsAttempted > 0 && topic.mastery >= 85)
    .sort((a, b) => b.mastery - a.mastery);

  return {
    notStarted,
    needsAttention,
    developing,
    strong,
  };
};
