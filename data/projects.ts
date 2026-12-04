export const THUMBS = ["target", "rows", "dots", "grid", "progress"] as const;

export type Thumb = (typeof THUMBS)[number];

export type Project = {
  slug: string;
  name: string;
  description: string;
  tech: string;
  live: string;
  source: string;
  thumb: Thumb;
  image?: string | null;
};

export const projects: Project[] = [
  {
    slug: "homecoming",
    image: "/projects/homecoming.png",
    name: "Homecoming",
    description:
      "A community platform for returned missionaries, with invite-only sign-up, profiles, circles, chat, video calls, jobs and mentoring.",
    tech: "Next.js · Prisma · Postgres · Auth.js · LiveKit",
    live: "https://homecoming-wheat.vercel.app/",
    source: "https://github.com/havor13/homecoming",
    thumb: "target",
  },
  {
    slug: "foothill-commons",
    image: "/projects/foothill-commons.png",
    name: "Foothill Commons",
    description:
      "A community app for BYU students, with groups, course circles, alumni connections, events and chat.",
    tech: "Next.js · TypeScript · Tailwind CSS · Prisma · PostgreSQL",
    live: "https://foot-hill.vercel.app/",
    source: "https://github.com/havor13/Foot-Hill",
    thumb: "rows",
  },
  {
    slug: "studycircle",
    image: "/projects/studycircle.png",
    name: "StudyCircle",
    description:
      "A study group platform where students share posts and resources, chat in real time, track study time and schedule sessions.",
    tech: "Next.js · TypeScript · Prisma · Postgres · Pusher",
    live: "https://studycircle-rust.vercel.app/",
    source: "https://github.com/havor13/Studycircle",
    thumb: "dots",
  },
  {
    slug: "skill-share-hub",
    image: "/projects/skill-share-hub.png",
    name: "Skill Share Hub",
    description:
      "A community learning platform for sharing short, practical tutorials, with search, category filters, ratings and comments.",
    tech: "Next.js · TypeScript · Tailwind CSS · MongoDB · NextAuth",
    live: "https://skill-share-hub-eta.vercel.app/",
    source: "https://github.com/havor13/skill-share-hub",
    thumb: "grid",
  },
  {
    slug: "smart-study-planner",
    image: "/projects/smart-study-planner.png",
    name: "Smart Study Planner",
    description:
      "A planner that helps students organise study tasks, deadlines and exams, with a calendar and progress charts.",
    tech: "Next.js · React · Tailwind CSS · Firebase Auth · MongoDB",
    live: "https://smart-study-planner-gamma-jet.vercel.app/",
    source: "https://github.com/havor13/smart-study-planner",
    thumb: "progress",
  },
];
