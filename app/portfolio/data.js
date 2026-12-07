export const link = (label, url) => ({ label: label, url: url });
export const C = '/certificates/cert_';
export const GH = 'https://github.com/rahul-1909/';
export const MS = 'https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/';

export const PROJECTS = [
  ['AI', 'NexusAI', 'Corrective multi-agent RAG engine', 'Routes each query, grades retrieved documents and checks the answer is grounded before returning it with citations.', 'LangGraph, Qdrant, FastAPI, Docker, Groq', 'https://multi-agent-autonomous-rag-engine.onrender.com/', GH + 'NexusAI'],
  ['Systems', 'Faultline Simulator', 'Deterministic distributed failure simulator', 'Reproduces distributed system failures from a fixed seed: crashes, partitions, packet loss and retry storms.', 'C++17, Go, FastAPI, React, Redpanda', 'https://faultline-cvza.onrender.com/', GH + 'faultline-simulator'],
  ['Full stack', 'Star Finance', 'Gold loan management system', '27 REST endpoints secured with JWT for three roles, a 7-table MySQL schema and 42 JUnit tests.', 'Java 17, Spring Boot, Angular, MySQL', '', GH + 'gold-lending-platform'],
  ['AI', 'AgentAssure', 'Regression testing for AI agents', 'Turns confirmed agent failures into regression tests and blocks releases below quality thresholds.', 'Python, FastAPI, SQLAlchemy, React', 'https://agentassure.onrender.com/', GH + 'agentassure'],
  ['AI', 'RAG Under Rate Limits', 'LLM pipeline benchmarks', '59% fewer prompt tokens at the same correct-and-cited score on 20 questions.', 'Python, Groq, Streamlit', '', GH + 'llm-pipeline-under-rate-limits'],
  ['Full stack', 'PayNudge', 'Invoicing over MCP', 'Invoicing and payment follow-up that Claude or ChatGPT can operate through an MCP server.', 'TypeScript, Next.js, Supabase', 'https://paynudge-mcp.vercel.app', GH + 'paynudge-mcp'],
  ['Full stack', 'Splitboard', 'Shared house bill splitter', 'Money stored as whole cents and retried payments are never recorded twice.', 'TypeScript, React, Hono, Cloudflare D1', 'https://splitboard.nrahulteja19.workers.dev', GH + 'shared-home-bill-splitter/tree/live-ui'],
  ['AI', 'QueryAI', 'Text-to-SQL analytics assistant', 'Turns typed or spoken questions into SQL, runs them and charts the results.', 'Python, LangChain, Streamlit, MySQL', 'https://nl2sql-analytics.streamlit.app/', GH + 'Natural-Language-to-SQL-Converter'],
  ['AI', 'ConvoLens AI', 'Voice and chat agent QA', 'Finds which system layer caused each conversation failure and groups repeating patterns.', 'Python, FastAPI, Pydantic, HDBSCAN', 'https://convolens-ai-qa-phi.vercel.app/', GH + 'convolens-ai-qa'],
  ['AI', 'Radar-AI', 'Release quality checks', 'Crawls a web app, tests it and returns an approve or block verdict for the release.', 'Next.js, LangGraph, Selenium, Newman', '', GH + 'Radar-AI']
];

export const SKILLS = Object.entries({
  'Languages': 'Java:java, Python:python, SQL:sql, TypeScript:typescript, C++:cpp, Go:golang',
  'Backend and AI': 'Spring Boot:springboot, FastAPI:fastapi, RAG:rag, LangGraph:langgraph, LangChain:langchain, Hugging Face:huggingface',
  'Data and web': 'Qdrant:qdrant, MySQL:mysql, PostgreSQL:postgresql, React:react, Next.js:nextjs, Tailwind CSS:tailwind',
  'Cloud and tools': 'Docker:docker, Git:git, GitHub Actions:githubactions, AWS:aws, Azure:azure',
}).flatMap(([g, list]) => list.split(', ').map((x) => [g, ...x.split(':')]));

export const CERTS = [
  ['Machine Learning Operations Engineer Associate', 'Microsoft, 2026', C + 'ms_mlops_master.png', MS + '351c672de3dd3551'],
  ['SQL AI Developer Associate', 'Microsoft, 2026', C + 'ms_sql_ai_master.png', MS + 'b7191aaf49134fc8'],
  ['Azure Data Fundamentals', 'Microsoft, 2024', C + 'ms_azure_data_master.png', MS + 'fedb73dcfca7e3e0'],
  ['Azure AI Fundamentals', 'Microsoft, 2024', C + 'ms_azure_ai_master.png', ''],
  ['AWS Certified Cloud Practitioner', 'Amazon Web Services, 2024', C + 'aws_practitioner_master.png', 'https://aws.amazon.com/verification'],
  ['Claude 101', 'Anthropic, 2026', C + 'anthropic_claude_101.png', 'https://verify.skilljar.com/c/dsermfpyca5o'],
  ['AI Fluency: Framework and Foundations', 'Anthropic', C + 'anthropic_ai_fluency.png', 'https://verify.skilljar.com/c/g59ydrrtrryt']
];

export const row = (o) => Object.assign({ img: '', shot: '', text: '', tags: '', points: [], links: [] }, o);

export const SECTIONS = [
  { id: 'projects', label: 'Projects', count: '10', title: 'Projects', meta: 'Selected work with live demos and code', tabs: ['All', 'AI', 'Full stack', 'Systems'] },
  { id: 'experience', label: 'Experience', count: '01', title: 'Experience', meta: 'Chennai, India', tabs: [] },
  { id: 'skills', label: 'Skills', count: '23', title: 'Skills', meta: 'What I build with', tabs: ['All', 'Languages', 'Backend and AI', 'Data and web', 'Cloud and tools'] },
  { id: 'certifications', label: 'Certifications', count: '07', title: 'Certifications', meta: 'Microsoft, AWS and Anthropic', tabs: [] },
  { id: 'education', label: 'Education', count: '03', title: 'Education', meta: '2018 to 2026', tabs: [] },
  { id: 'profiles', label: 'Coding profiles', count: '02', title: 'Coding profiles', meta: 'Where my code lives', tabs: [] },
  { id: 'contact', label: 'Contact', count: '03', title: 'Contact', meta: 'Email is the fastest way to reach me', tabs: [] }
];

export const ROWS = {
  experience: [
    row({ name: 'Software Intern at Virtusa', sub: 'Aug 2025 to Jun 2026, Chennai, India', text: 'I worked on a digital loan management web application, a project assigned to us by senior engineers. My work covered both sides of it: the Angular screens people use and the Spring Boot services behind them.', tags: 'Java, Spring Boot, Maven, REST APIs, Angular, JUnit, Postman, Agile' }),
    row({ name: 'What I did', points: ['Built full-stack features for the loan management application.', 'Developed backend functionality in Java with Spring Boot and REST APIs.', 'Integrated APIs so the front end and the services worked together.', 'Fixed bugs and improved existing workflows.', 'Wrote JUnit tests.', 'Worked on the database tables behind the features.', 'Built login and role-based access.', 'Tested APIs with Postman.', 'Took part in code reviews and daily stand-ups, delivering sprint by sprint in an agile team.'] }),
    row({ name: 'How the stack fits together', points: ['Angular for the screens in the browser.', 'REST APIs to carry data between the screens and the server.', 'Spring Boot for the services behind those APIs.', 'Maven to manage dependencies and build the project.'] })
  ],
  certifications: CERTS.map((c) => row({ name: c[0], sub: c[1], img: c[2], links: c[3] ? [link('Verify', c[3])] : [] })),
  education: [
    row({ name: 'Vellore Institute of Technology', sub: '2021 to 2026', text: 'Master of Technology in Computer Science and Engineering (Integrated).' }),
    row({ name: 'Narayana Junior College', sub: '2019 to 2021', text: 'Intermediate, Class XI and XII. Scored 942 out of 1000.' }),
    row({ name: 'Sri Krishnaveni High School', sub: '2018 to 2019', text: 'Class X. Scored 9.8 out of 10.' })
  ],
  profiles: [row({ name: 'GitHub', sub: '20+ public repositories', links: [link('Open GitHub', 'https://github.com/rahul-1909')] }), row({ name: 'LeetCode', sub: 'Problem solving practice', links: [link('Open LeetCode', 'https://leetcode.com/u/Rahul_1909')] })],
  contact: [row({ name: 'Email', sub: 'nrahulteja@outlook.com', links: [link('Write to me', 'mailto:nrahulteja@outlook.com')] }), row({ name: 'LinkedIn', sub: 'nallarahulteja', links: [link('Connect', 'https://linkedin.com/in/nallarahulteja')] }), row({ name: 'X', sub: 'Knightswatch__', links: [link('Follow', 'https://x.com/Knightswatch__')] })]
};

export const A = (keys, section, text) => ({ keys: keys, section: section, text: text });
export const ANSWERS = [
  { keys: ['tour', 'guide', 'show me around'], tour: true },
  A(['nexus'], 'projects', 'NexusAI is his multi-agent RAG engine. It grades what it retrieves and checks the answer is grounded before replying with citations.'),
  A(['faultline', 'distributed', 'simulator'], 'projects', 'Faultline replays distributed system failures from a fixed seed. The engine is C++17 with a Go orchestrator.'),
  A(['star finance', 'gold', 'loan system'], 'projects', 'Star Finance is a gold loan system with 27 secured REST endpoints, a 7 table MySQL schema and 42 JUnit tests.'),
  A(['agentassure', 'agent assure'], 'projects', 'AgentAssure turns confirmed failures of AI agents into regression tests, and blocks releases that fall below the quality bar.'),
  A(['rate limit'], 'projects', 'In RAG Under Rate Limits he cut prompt tokens by 59 percent at the same score on 20 questions.'),
  A(['paynudge', 'pay nudge', 'invoice', 'mcp'], 'projects', 'PayNudge is invoicing and payment follow up that Claude or ChatGPT can operate through an MCP server.'),
  A(['splitboard', 'bill'], 'projects', 'Splitboard splits house bills. Money is stored as whole cents and a retried payment is never recorded twice.'),
  A(['queryai', 'query ai', 'text to sql'], 'projects', 'QueryAI turns typed or spoken questions into SQL, runs them and charts the results.'),
  A(['convolens'], 'projects', 'ConvoLens AI finds which layer caused each failure in a voice or chat conversation.'),
  A(['radar'], 'projects', 'Radar AI crawls and tests a web app, then says whether the release should go ahead.'),
  A(['hire', 'why', 'strength', 'good at', 'special'], 'projects', 'He builds the backend and the AI together, and he plans for failure: grounded answers, safe payments and replayable faults.'),
  A(['rag', 'agent', 'ai ', 'llm', 'machine learning'], 'projects', 'His AI work covers RAG pipelines and agent workflows. NexusAI and AgentAssure are the best examples.'),
  A(['backend', 'api'], 'projects', 'On the backend he works with Java and Spring Boot, and Python with FastAPI. Star Finance shows it well.'),
  A(['frontend', 'front end'], 'skills', 'On the front end he has used React, Next.js, Angular and Tailwind CSS.'),
  A(['database', 'mysql', 'postgres'], 'skills', 'He has worked with MySQL, PostgreSQL and the Qdrant vector database.'),
  A(['project', 'built', 'build', 'portfolio'], 'projects', 'He has 10 projects here. Start with NexusAI, Faultline, Star Finance or AgentAssure.'),
  A(['experience', 'intern', 'virtusa', 'company', 'worked'], 'experience', 'He was a Software Intern at Virtusa from August 2025 to June 2026, building features for a loan management application.'),
  A(['skill', 'stack', 'language', 'tech', 'tool'], 'skills', 'His main languages are Java, Python and TypeScript, with Spring Boot, FastAPI, LangGraph and Qdrant.'),
  A(['cert'], 'certifications', 'He has 7 certificates from Microsoft, AWS and Anthropic.'),
  A(['10th', 'tenth', 'class x', 'high school', 'school'], 'education', 'He did Class 10 at Sri Krishnaveni High School from 2018 to 2019 and scored 9.8 out of 10.'),
  A(['12th', 'inter', 'junior college'], 'education', 'He studied at Narayana Junior College from 2019 to 2021 and scored 942 out of 1000.'),
  A(['study', 'studied', 'college', 'degree', 'education', 'vit', 'university', 'marks', 'qualification'], 'education', 'He did an integrated M.Tech in Computer Science and Engineering at VIT, from 2021 to 2026.'),
  A(['github', 'leetcode', 'code'], 'profiles', 'His code is on GitHub at rahul-1909, and he practises on LeetCode.'),
  A(['resume', 'cv'], 'contact', 'Email him with the role, and he will send the matching resume.'),
  A(['salary', 'notice', 'join', 'relocat'], 'contact', 'That is best discussed with him directly. I have opened his contact details.'),
  A(['contact', 'email', 'reach', 'linkedin', 'phone'], 'contact', 'You can email him at nrahulteja@outlook.com or message him on LinkedIn.'),
  A(['available', 'looking', 'open to', 'role', 'job'], 'contact', 'Yes, he is open to full time software and AI engineering roles.'),
  A(['your name', 'are you'], '', 'I am the assistant on Rahul’s portfolio. I answer questions about his work.'),
  A(['who', 'about rahul', 'about him', 'tell me about', 'introduce'], 'about', 'Rahul Teja is a software engineer who builds backends and AI applications in Java, Python and TypeScript.'),
  A(['hello', 'hi ', 'hey', 'how are'], '', 'Hello! Ask me anything about Rahul’s projects, skills, studies or experience.'),
  A(['thank', 'bye', 'great', 'nice'], '', 'Glad to help. If his work fits your team, he would love to hear from you.')
];

// "Does he know X?" is answered from the skills list.
export function aboutSkill(q) {
  if (!/\b(know|knows|use|uses|used|familiar|can he|does he|worked with|experience (in|with))\b/i.test(q)) return null;
  const has = MATCH.filter((m) => m[1].test(q) || (m[0] === 'Go' && /\bgo\b/i.test(q) && !/\bgo (to|ahead)\b/i.test(q))).map((m) => m[0]);
  if (!has.length) return null;
  const used = PROJECTS.filter((p) => has.some((h) => p[4].indexOf(h) !== -1)).map((p) => p[1]).slice(0, 2);
  return { section: 'skills', text: 'Yes, he works with ' + has.join(' and ') + '.' + (used.length ? ' You can see it in ' + used.join(' and ') + '.' : '') };
}

export const NOTES = {
  about: 'This is Rahul in short.',
  projects: 'His best four projects. Press See all for the other six.',
  experience: 'His internship at Virtusa, on a loan management application.',
  skills: 'Twenty three tools he builds with. Use the tabs to narrow them.',
  certifications: 'Seven certificates. Scroll through them, or tap one to enlarge it.',
  education: 'He studied at Sri Krishnaveni High School, Narayana Junior College and VIT.',
  profiles: 'His GitHub and LeetCode.',
  contact: 'This is the quickest way to reach him.'
};

export const MATCH = [['Java', /\bjava\b/i], ['Python', /\bpython\b/i], ['SQL', /\bsql\b/i], ['TypeScript', /\btypescript\b/i], ['C++', /c\+\+/i], ['Go', /\bgolang\b|\bGo\b(?=\s*[,\/);]|\s+(and|or|developer|programming)\b)/], ['Spring Boot', /\bspring\b/i], ['FastAPI', /\bfast\s?api\b/i], ['RAG', /\brag\b|retrieval.augmented/i], ['LangGraph', /\blanggraph\b/i], ['LangChain', /\blangchain\b/i], ['Hugging Face', /hugging\s?face/i], ['Qdrant', /\bqdrant\b/i], ['MySQL', /\bmysql\b/i], ['PostgreSQL', /\bpostgres(ql)?\b/i], ['React', /\breact(\.?js)?\b/i], ['Next.js', /\bnext\.?js\b/i], ['Tailwind', /\btailwind\b/i], ['Docker', /\bdocker\b/i], ['Git', /\bgit\b/i], ['GitHub Actions', /github actions/i], ['AWS', /\baws\b|amazon web services/i], ['Azure', /\bazure\b/i], ['Angular', /\bangular\b/i], ['REST', /\brest(ful)?\s?api/i], ['Maven', /\bmaven\b/i]];

export const TOUR = [
  ['projects', 'First stop: Projects. Use the tabs to see AI, full-stack or systems work.'],
  ['experience', 'Next: his internship at Virtusa.'],
  ['skills', 'These are the tools he builds with.'],
  ['certifications', 'His certificates, with verify links where available.'],
  ['contact', 'That is the tour. You can reach him here.']
];
