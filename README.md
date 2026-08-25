# Student Progress Dashboard

A responsive student progress dashboard built as a frontend development assessment.

The dashboard helps students quickly understand their learning progress, identify topics that need attention, and see which topics are ready to be studied next.

## ✨ Features

- Student and subject overview
- Exam countdown
- Overall learning progress
- Topics attempted and not started
- Topics needing attention
- Topic mastery categorization
- Progress indicators for individual topics
- Relative study dates
- Responsive layout for desktop and mobile
- Mobile sticky context header
- Clean and accessible UI

## 🛠️ Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## 📁 Project Structure

```text
student-progress-dashboard/
├── app/
│   └── ...
├── components/
│   ├── StudentHeader.tsx
│   ├── OverviewStats.tsx
│   ├── TopicGrid.tsx
│   ├── TopicCard.tsx
│   └── NotStartedTopic.tsx
├── lib/
│   ├── data.ts
│   ├── types.ts
│   └── utils.ts
├── public/
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md


Design Decisions
1. Prioritized an at-a-glance progress overview

I placed the Overview section before the topic list, showing overall progress, topics started, topics needing focus, and topics not yet started.

The goal was to let a student understand their current position quickly without having to scan every topic. I also used the average mastery of studied topics only, so topics that haven't been attempted don't artificially reduce the student's progress.

2. Grouped topics by learning state

Instead of displaying all topics as identical rows, I grouped them into Needs Attention, Not Started, Developing, and Strong sections.

This creates a clearer learning hierarchy and helps answer the question "What should I work on next?" immediately. I also intentionally avoided adding unnecessary charts, recommendations, or extra navigation because this is a focused progress screen and I wanted to keep the interface simple and actionable.

AI Tools usage
AI: Used ChatGPT for brainstorming, requirements, and UI/UX ideas, and Claude for exploring an efficient app structure.
I also combined these suggestions with my own design decisions.
One AI suggestion was to add a separate recommendation component.
I decided against it because it added complexity without improving the core student-progress experience.ly.
