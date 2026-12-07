import { existsSync } from 'fs';
import path from 'path';
import Image from 'next/image';
import { projects } from '@/data/portfolioData';
import { SkillsAppGrid } from '@/components/Skills/SkillsAppGrid';

const sectionsOf = (id: string) => projects.find((p) => p.id === id)?.sections ?? [];

// The projects shown on the page, in order. Everything else is on GitHub.
const featured: [title: string, summary: string][] = [
  ['AgentAssure', 'Regression testing for AI agents, with a release gate.'],
  ['NexusAI', 'Multi-agent retrieval that checks its own answers.'],
  ['Splitboard', 'Splits house bills and tracks who still owes what.'],
  ['RAG Under Rate Limits', 'A retrieval pipeline measured under strict model rate limits.'],
  ['Star Finance', 'Gold loan management with Spring Boot and Angular.'],
];

const link = 'underline underline-offset-4 decoration-black/25 hover:decoration-black';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-[72px] scroll-mt-[32px]">
      <h2 className="m-0 pb-[12px] border-b border-black/15 text-[15px] font-normal text-[#6b6b6b]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function HomePage() {
  // The resume link appears once public/resume.pdf is in the repository.
  const hasResume = existsSync(path.join(process.cwd(), 'public', 'resume.pdf'));
  const work = sectionsOf('experience')[0];
  const all = sectionsOf('projects');
  const certificates = sectionsOf('certifications');

  return (
    <div className="max-w-[640px] mx-auto px-[24px] pt-[72px] pb-[64px] select-text text-[16px] leading-[1.6]">
      <header>
        <h1 className="m-0 text-[32px] font-normal tracking-tight leading-[1.15]">
          Rahul Teja
          <span className="block text-[#8a8a8a]">Software Engineer</span>
        </h1>
        <p className="mt-[20px] mb-0 text-[17px]">
          I build backends and AI applications with Java, Python and TypeScript. Open to full-time
          software and AI engineering roles.
        </p>
        <nav aria-label="Contact" className="mt-[20px] flex flex-wrap gap-x-[24px] gap-y-[8px]">
          {hasResume && (
            <a className={link} href="/resume.pdf" target="_blank" rel="noopener">
              Resume
            </a>
          )}
          <a className={link} href="https://github.com/rahul-1909" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className={link} href="https://www.linkedin.com/in/nallarahulteja" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className={link} href="mailto:nrahulteja@outlook.com">
            Email
          </a>
        </nav>
      </header>

      <Section id="experience" title="Experience">
        <div className="pt-[20px]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-[16px]">
            <h3 className="m-0 text-[18px] font-normal">Software Intern, Virtusa</h3>
            <span className="text-[14px] text-[#6b6b6b]">Aug 2025 to Jun 2026</span>
          </div>
          <ul className="mt-[8px] mb-0 pl-[18px] list-disc text-[#444]">
            {(work?.responsibilities ?? []).map((line) => (
              <li key={line} className="mt-[6px]">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="m-0 p-0 list-none">
          {featured.map(([title, summary]) => {
            const item = all.find((s) => s.section_title === title);
            if (!item) return null;
            const live = item.live_url && !item.live_url.includes('github.com') ? item.live_url : null;
            const points = item.body
              .split('\n')
              .filter((l) => /^\d+\. /.test(l))
              .map((l) => l.replace(/^\d+\. /, ''));
            return (
              <li key={title} className="py-[20px] border-b border-black/10">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[16px]">
                  <h3 className="m-0 text-[18px] font-normal">{title}</h3>
                  <span className="flex gap-[16px] text-[14px]">
                    {live && (
                      <a className={link} href={live} target="_blank" rel="noopener noreferrer" aria-label={`${title} live site`}>
                        Live
                      </a>
                    )}
                    {item.repo_url && (
                      <a className={link} href={item.repo_url} target="_blank" rel="noopener noreferrer" aria-label={`${title} source code`}>
                        Code
                      </a>
                    )}
                  </span>
                </div>
                <p className="mt-[4px] mb-0 text-[#444]">{summary}</p>
                <details className="mt-[8px] text-[14px] text-[#6b6b6b]">
                  <summary className="cursor-pointer w-fit hover:text-black">Details</summary>
                  <p className="mt-[8px] mb-0">{item.tech?.split(' · ').join(', ')}</p>
                  <ul className="mt-[8px] mb-0 pl-[18px] list-disc text-[#444]">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </details>
              </li>
            );
          })}
        </ul>
        <p className="mt-[20px] mb-0">
          <a className={link} href="https://github.com/rahul-1909?tab=repositories" target="_blank" rel="noopener noreferrer">
            All projects on GitHub
          </a>
        </p>
      </Section>

      <Section id="skills" title="Skills">
        <div className="pt-[12px]">
          <SkillsAppGrid />
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul className="m-0 pt-[24px] p-0 list-none grid grid-cols-1 sm:grid-cols-2 gap-x-[20px] gap-y-[28px]">
          {certificates.map((cert) => (
            <li key={cert.section_title}>
              {cert.image && (
                <a href={cert.image} target="_blank" rel="noopener" className="block rounded-[10px] overflow-hidden border border-black/10 bg-white">
                  <Image
                    src={cert.image}
                    alt={`${cert.section_title} certificate`}
                    width={1200}
                    height={900}
                    sizes="(max-width: 640px) 100vw, 300px"
                    className="block w-full h-auto"
                  />
                </a>
              )}
              <p className="mt-[10px] mb-0 text-[14px] leading-[1.45]">{cert.section_title}</p>
              <p className="m-0 text-[13px] text-[#6b6b6b]">
                {cert.role}
                {cert.live_url && (
                  <a className={`${link} ml-[12px]`} href={cert.live_url} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${cert.section_title}`}>
                    Verify
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <div className="pt-[20px] flex flex-wrap items-baseline justify-between gap-x-[16px]">
          <p className="m-0">Integrated M.Tech in Computer Science, VIT Vellore</p>
          <span className="text-[14px] text-[#6b6b6b]">2021 to 2026</span>
        </div>
      </Section>
    </div>
  );
}
