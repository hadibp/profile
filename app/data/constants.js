import { journey } from "./journey";

export const profile = {
  email: "abdulhadibp@gmail.com",
  github: "https://github.com/hadibp",
  linkedin: "https://linkedin.com/in/abdulhadibp",
};

export const experience = journey
  .filter(({ role }) => role)
  .toReversed()
  .map(({ id, title, role, time, paragraphs }) => ({
    company: title,
    role,
    period: time,
    points: paragraphs,
    storyId: id,
  }));

export const toolbox = [
  { area: "Web", tools: "React, Next.js, TypeScript" },
  { area: "Backend", tools: "Node.js, Express, MongoDB, Redis" },
  { area: "Mobile", tools: "Flutter, Dart" },
  { area: "Delivery", tools: "AWS, Docker, CI/CD" },
];
