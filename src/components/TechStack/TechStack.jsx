import React from "react";
import "./TechStack.css";
import { SiNextdotjs, SiSupabase, SiTailwindcss, SiTypescript } from "react-icons/si";
import { FaReact } from "react-icons/fa";

const stack = [
  {
    name: "React",
    icon: <FaReact />,
    className: "react-icon",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript />,
    className: "typescript-icon",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    className: "tailwind-icon",
  },
  {
    name: "Supabase",
    icon: <SiSupabase />,
    className: "supabase-icon",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs />,
    className: "nextjs-icon",
  },
];

const TechStack = () => {
  return (
    <div className="page-width">
      <h2 className="title">Tech Stack</h2>
      <p className="desc">
        A selection of modern tools that I use to build scalable, high-quality
        web applications.
      </p>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-3">
        {stack.map((tech, index) => (
          <div className={`tech-card ${tech.className}`} key={index}>
            <div className="tech-icon">{tech.icon}</div>
            <div className="text-[0.85rem] text-ink">{tech.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
