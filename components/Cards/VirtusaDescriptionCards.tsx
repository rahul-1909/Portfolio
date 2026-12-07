'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { VirtusaLogo } from '@/components/Icons/VirtusaLogo';

export interface VirtusaDescriptionCardsProps {
  activeTab?: number;
  onSelectTab?: (index: number) => void;
  onClose?: () => void;
}

export const VirtusaDescriptionCards: React.FC<VirtusaDescriptionCardsProps> = ({
  activeTab = 0,
  onSelectTab,
  onClose,
}) => {
  return (
    <div className="flex flex-col gap-8 w-full">

      {/* CARD 01: Mandate & Role Overview */}
      <motion.div
        id="virtusa-card-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full min-h-[60.6rem] h-auto rounded-[32px] md:rounded-[64px] relative shrink-0 bg-[#fafafa] text-[#141414] border border-black/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-[2.6rem] md:p-[4.6rem] flex flex-col justify-between"
      >
        <div className="flex flex-col gap-[2rem] h-full justify-between">
          <div>
            {/* Top Meta Bar */}
            <div className="flex items-center justify-between pb-[1.6rem] border-b border-black/[0.08] flex-wrap gap-[1rem]">
              <div className="flex items-center gap-[1rem]">
                <span className="w-[0.9rem] h-[0.9rem] rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-[1.2rem] font-mono font-bold tracking-widest text-black/60 uppercase">
                  INTERNSHIP · CHENNAI, INDIA
                </span>
              </div>
              <span className="text-[1.3rem] font-mono text-black/50 font-medium">
                Aug 2025 – Jun 2026
              </span>
            </div>

            {/* Brand Header */}
            <div className="mt-[2rem] mb-[1.8rem]">
              <div className="flex items-center gap-[1.8rem] mb-[1rem]">
                <VirtusaLogo className="w-[5.2rem] h-[5.2rem] shrink-0" />
                <div>
                  <h3 className="text-[3.8rem] max-phone:text-[2.8rem] font-bold text-black tracking-tight leading-none">
                    Virtusa
                  </h3>
                  <span className="text-[1.2rem] font-mono uppercase tracking-wider text-black/50 block mt-[0.5rem]">
                    SOFTWARE INTERNSHIP · FULL-STACK
                  </span>
                </div>
              </div>
              <h4 className="text-[2.2rem] max-phone:text-[1.8rem] font-semibold text-black/85 tracking-tight mt-[1.2rem]">
                Software Intern
              </h4>
            </div>

            {/* Narrative Overview */}
            <p className="text-[1.6rem] max-phone:text-[1.4rem] leading-[1.65] text-black/75 mb-[2.2rem] font-normal">
              Software Intern at Virtusa, building full-stack features for a digital loan management web application assigned by senior engineers, in an agile team.
            </p>

            {/* 3 Core Architectural Pillars */}
            <div className="grid grid-cols-1 gap-[1.2rem]">
              <div className="p-[1.5rem] rounded-[20px] bg-black/[0.03] border border-black/[0.06] flex items-start gap-[1.4rem]">
                <span className="text-[1.2rem] font-mono font-bold px-[0.8rem] py-[0.3rem] rounded-md bg-black/10 text-black/70 shrink-0 mt-[0.2rem]">
                  01
                </span>
                <div>
                  <h5 className="text-[1.45rem] font-semibold text-black tracking-tight leading-snug">
                    Backend
                  </h5>
                  <p className="text-[1.35rem] text-black/65 leading-relaxed mt-[0.3rem]">
                    Built features with Spring Boot, Maven and REST APIs.
                  </p>
                </div>
              </div>

              <div className="p-[1.5rem] rounded-[20px] bg-black/[0.03] border border-black/[0.06] flex items-start gap-[1.4rem]">
                <span className="text-[1.2rem] font-mono font-bold px-[0.8rem] py-[0.3rem] rounded-md bg-black/10 text-black/70 shrink-0 mt-[0.2rem]">
                  02
                </span>
                <div>
                  <h5 className="text-[1.45rem] font-semibold text-black tracking-tight leading-snug">
                    Frontend
                  </h5>
                  <p className="text-[1.35rem] text-black/65 leading-relaxed mt-[0.3rem]">
                    Built the matching screens and flows in Angular.
                  </p>
                </div>
              </div>

              <div className="p-[1.5rem] rounded-[20px] bg-black/[0.03] border border-black/[0.06] flex items-start gap-[1.4rem]">
                <span className="text-[1.2rem] font-mono font-bold px-[0.8rem] py-[0.3rem] rounded-md bg-black/10 text-black/70 shrink-0 mt-[0.2rem]">
                  03
                </span>
                <div>
                  <h5 className="text-[1.45rem] font-semibold text-black tracking-tight leading-snug">
                    Delivery
                  </h5>
                  <p className="text-[1.35rem] text-black/65 leading-relaxed mt-[0.3rem]">
                    Integrated APIs and fixed bugs to support sprint delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="pt-[1.8rem] mt-[1.2rem] border-t border-black/[0.08] flex items-center justify-between text-[1.2rem] font-mono text-black/50">
            <span>01</span>
            {onSelectTab && (
              <button
                onClick={() => onSelectTab(1)}
                className="hover:text-black transition-colors flex items-center gap-[0.4rem] cursor-pointer"
              >
                <span>Responsibilities</span>
                <span>↓</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* CARD 02: Core Engineering Responsibilities */}
      <motion.div
        id="virtusa-card-1"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="w-full min-h-[60.6rem] h-auto rounded-[32px] md:rounded-[64px] relative shrink-0 bg-[#fafafa] text-[#141414] border border-black/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-[2.6rem] md:p-[4.6rem] flex flex-col justify-between"
      >
        <div className="flex flex-col gap-[2rem] h-full justify-between">
          <div>
            {/* Top Meta Bar */}
            <div className="flex items-center justify-between pb-[1.6rem] border-b border-black/[0.08] flex-wrap gap-[1rem]">
              <div className="flex items-center gap-[1rem]">
                <span className="w-[0.9rem] h-[0.9rem] rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-[1.2rem] font-mono font-bold tracking-widest text-black/60 uppercase">
                  INTERNSHIP SCOPE
                </span>
              </div>
              <span className="text-[1.3rem] font-mono text-black/50 font-medium">
                Aug 2025 – Jun 2026
              </span>
            </div>

            {/* Header */}
            <div className="mt-[2rem] mb-[1.8rem]">
              <div className="flex items-center gap-[1.8rem] mb-[1rem]">
                <VirtusaLogo className="w-[5.2rem] h-[5.2rem] shrink-0" />
                <div>
                  <h3 className="text-[3.8rem] max-phone:text-[2.8rem] font-bold text-black tracking-tight leading-none">
                    Virtusa
                  </h3>
                  <span className="text-[1.2rem] font-mono uppercase tracking-wider text-black/50 block mt-[0.5rem]">
                    FULL-STACK DEVELOPMENT
                  </span>
                </div>
              </div>
              <h4 className="text-[2.2rem] max-phone:text-[1.8rem] font-semibold text-black/85 tracking-tight mt-[1.2rem]">
                Responsibilities
              </h4>
            </div>

            {/* Numbered Responsibilities */}
            <div className="space-y-[1.4rem] mt-[1.8rem]">
              {[
                {
                  num: '01',
                  text: 'Built full-stack features for a digital loan management web application, a project assigned by senior engineers, using Spring Boot, Maven, REST APIs and Angular.',
                },
                {
                  num: '02',
                  text: 'Integrated APIs, fixed bugs and improved workflows to support sprint delivery in an agile team.',
                },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-[1.4rem]">
                  <span className="text-[1.3rem] font-mono font-bold text-black/40 mt-[0.2rem] shrink-0">
                    {item.num}.
                  </span>
                  <p className="text-[1.55rem] max-phone:text-[1.38rem] leading-[1.6] text-black/80 font-normal">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="pt-[1.8rem] mt-[1.2rem] border-t border-black/[0.08] flex items-center justify-between text-[1.2rem] font-mono text-black/50">
            <span>02</span>
            {onSelectTab && (
              <button
                onClick={() => onSelectTab(2)}
                className="hover:text-black transition-colors flex items-center gap-[0.4rem] cursor-pointer"
              >
                <span>Tech Stack</span>
                <span>↓</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* CARD 03: Tech Stack */}
      <motion.div
        id="virtusa-card-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="w-full min-h-[60.6rem] h-auto rounded-[32px] md:rounded-[64px] relative shrink-0 bg-[#fafafa] text-[#141414] border border-black/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-[2.6rem] md:p-[4.6rem] flex flex-col justify-between"
      >
        <div className="flex flex-col gap-[2rem] h-full justify-between">
          <div>
            {/* Top Meta Bar */}
            <div className="flex items-center justify-between pb-[1.6rem] border-b border-black/[0.08] flex-wrap gap-[1rem]">
              <div className="flex items-center gap-[1rem]">
                <span className="w-[0.9rem] h-[0.9rem] rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-[1.2rem] font-mono font-bold tracking-widest text-black/60 uppercase">
                  TECHNOLOGIES USED
                </span>
              </div>
              <span className="text-[1.3rem] font-mono text-black/50 font-medium">
                Aug 2025 – Jun 2026
              </span>
            </div>

            {/* Header */}
            <div className="mt-[2rem] mb-[1.6rem]">
              <div className="flex items-center gap-[1.8rem] mb-[1rem]">
                <VirtusaLogo className="w-[5.2rem] h-[5.2rem] shrink-0" />
                <div>
                  <h3 className="text-[3.8rem] max-phone:text-[2.8rem] font-bold text-black tracking-tight leading-none">
                    Virtusa
                  </h3>
                  <span className="text-[1.2rem] font-mono uppercase tracking-wider text-black/50 block mt-[0.5rem]">
                    TOOLING
                  </span>
                </div>
              </div>
              <h4 className="text-[2.2rem] max-phone:text-[1.8rem] font-semibold text-black/85 tracking-tight mt-[1.2rem]">
                Tech Stack
              </h4>
            </div>

            {/* Categorized Stack Pills */}
            <div className="space-y-[1.6rem]">
              {/* Group 1: Backend & Core Architecture */}
              <div>
                <span className="text-[1.15rem] font-mono font-bold uppercase tracking-wider text-black/40 block mb-[0.7rem]">
                  Backend
                </span>
                <div className="flex flex-wrap gap-[0.7rem]">
                  {['Java', 'Spring Boot', 'Maven', 'REST APIs'].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="text-[1.25rem] font-mono bg-white text-black/85 px-[1.3rem] py-[0.5rem] rounded-full border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] font-medium"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Group 2: Databases & Data Tier */}
              <div>
                <span className="text-[1.15rem] font-mono font-bold uppercase tracking-wider text-black/40 block mb-[0.7rem]">
                  Frontend
                </span>
                <div className="flex flex-wrap gap-[0.7rem]">
                  {['Angular'].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="text-[1.25rem] font-mono bg-white text-black/85 px-[1.3rem] py-[0.5rem] rounded-full border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] font-medium"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Group 3: AI & Intelligent Systems */}
              <div>
                <span className="text-[1.15rem] font-mono font-bold uppercase tracking-wider text-black/40 block mb-[0.7rem]">
                  Practices
                </span>
                <div className="flex flex-wrap gap-[0.7rem]">
                  {['Agile', 'API Integration', 'Debugging'].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="text-[1.25rem] font-mono bg-white text-black/85 px-[1.3rem] py-[0.5rem] rounded-full border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] font-medium"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="pt-[1.8rem] mt-[1.2rem] border-t border-black/[0.08] flex items-center justify-between text-[1.2rem] font-mono text-black/50">
            <span>03</span>
            {onSelectTab && (
              <button
                onClick={() => onSelectTab(0)}
                className="hover:text-black transition-colors flex items-center gap-[0.4rem] cursor-pointer"
              >
                <span>Back to Top</span>
                <span>↑</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
