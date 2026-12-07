'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface SkillItem {
  id: string;
  name: string;
}

export const skillsList: SkillItem[] = [
  { id: 'java', name: 'Java' },
  { id: 'python', name: 'Python' },
  { id: 'sql', name: 'SQL' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'cpp', name: 'C++' },
  { id: 'golang', name: 'Go' },
  { id: 'springboot', name: 'Spring Boot' },
  { id: 'fastapi', name: 'FastAPI' },
  { id: 'rag', name: 'RAG' },
  { id: 'langgraph', name: 'LangGraph' },
  { id: 'langchain', name: 'LangChain' },
  { id: 'huggingface', name: 'Hugging Face' },
  { id: 'qdrant', name: 'Qdrant' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'react', name: 'React' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'docker', name: 'Docker' },
  { id: 'git', name: 'Git' },
  { id: 'githubactions', name: 'GitHub Actions' },
  { id: 'aws', name: 'AWS' },
  { id: 'azure', name: 'Azure' },
];

export interface SkillsAppGridProps {
  cardIndex?: number;
}

export const SkillsAppGrid: React.FC<SkillsAppGridProps> = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <div className="w-full relative select-none py-[2rem]">
      {/* 3 Columns Grid with 3 Apps per row for the skills */}
      <div className="grid grid-cols-3 gap-x-[2rem] gap-y-[3.2rem] md:gap-x-[5.2rem] md:gap-y-[5.2rem] items-center justify-items-center w-full max-w-[34rem] md:max-w-none mx-auto">
        {skillsList.map((skill, idx) => {
          const isHovered = hoveredSkill === skill.id;
          const isAnyHovered = hoveredSkill !== null;
          const isDimmed = isAnyHovered && !isHovered;
          // Keep a lone last item in the middle column
          const isLastSkill = idx === skillsList.length - 1 && skillsList.length % 3 === 1;

          return (
            <motion.div
              key={skill.id}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              animate={{
                scale: isHovered ? 1.15 : 1,
                opacity: isDimmed ? 0.35 : 1,
                filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
              }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 24,
                mass: 0.65,
              }}
              className={`flex flex-col items-center justify-center cursor-pointer relative group ${
                isLastSkill ? 'col-start-2' : ''
              }`}
              style={{ zIndex: isHovered ? 40 : 10 }}
            >
              {/* Clean App Icon — NO white background container, NO border */}
              <div className="w-[5.4rem] h-[5.4rem] md:w-[8.0rem] md:h-[8.0rem] flex items-center justify-center relative">
                <img
                  src={`/icons/skills/${skill.id}.svg`}
                  alt={skill.name}
                  className="w-[4.6rem] h-[4.6rem] md:w-[7.0rem] md:h-[7.0rem] object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.06)] select-none pointer-events-none transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Title text for mobile (always visible under icon like iOS home screen) */}
              <span className="text-[1.2rem] font-medium text-light-black tracking-tight text-center block md:hidden mt-[0.6rem] select-none whitespace-nowrap">
                {skill.name}
              </span>

              {/* Title text appears below icon on hover for desktop */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden md:block absolute top-[102%] left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none z-40"
                  >
                    <span className="text-[1.45rem] font-semibold text-light-black tracking-tight text-center block select-none">
                      {skill.name}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
