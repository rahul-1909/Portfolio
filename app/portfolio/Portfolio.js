'use client';
import React from 'react';
import { PROJECTS, SKILLS, CERTS, SECTIONS, ROWS, ANSWERS, NOTES, MATCH, TOUR, aboutSkill } from './data';
import { startOrb } from './orb';
import { Cover, COVERS } from './covers';

const link = (label, url) => ({ label, url });
const row = (o) => Object.assign({ img: '', shot: '', text: '', tags: '', points: [], links: [] }, o);

// "margin: 0; font-size: 14px" -> React style object
const S = (css) => Object.fromEntries(css.split(';').filter((d) => d.includes(':')).map((d) => {
  const i = d.indexOf(':');
  const k = d.slice(0, i).trim().replace(/^-webkit-/, 'Webkit-').replace(/-(\w)/g, (_, c) => c.toUpperCase());
  return [k, d.slice(i + 1).trim()];
}));

export default class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    this.state = { noMic: false, typing: false, matching: false, job: '', zoom: '', hearing: false, caption: '', mood: 'idle', voice: true, all: false, toast: false, intro: 'shown', section: '', tab: 'All', bot: false, draft: '', now: 0 };
    this.timers = [];
    this.orbEls = {};
    const orb = (key) => (el) => { if (this[key]) { this[key](); this[key] = null; } this.orbEls[key] = el; if (el) this[key] = startOrb(el); };
    this.orbRef = orb('stopBig');
    this.miniRef = orb('stopMini');
    this.listRef = (el) => {
      if (this.watch) { this.watch.disconnect(); this.watch = null; }
      if (!el) return;
      const fit = () => {
        if (window.innerWidth <= 900) { el.style.fontSize = ''; return; }
        el.style.fontSize = '100px';
        let widest = 0;
        Array.prototype.forEach.call(el.querySelectorAll('button'), (b) => { widest = Math.max(widest, b.scrollWidth); });
        if (!widest) return;
        const rows = el.querySelectorAll('button').length;
        const css = getComputedStyle(el);
        const tall = el.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
        el.style.fontSize = Math.floor(Math.min(tall / (rows * 1.14), el.clientWidth / widest * 100)) + 'px';
      };
      this.watch = new ResizeObserver(fit);
      this.watch.observe(el);
      requestAnimationFrame(fit);
      if (document.fonts) document.fonts.ready.then(fit);
    };
  }
  componentDidMount() {
    this.setState({ now: Date.now() });
    this.clock = setInterval(() => this.setState({ now: Date.now() }), 1000);
    const id = window.location.hash.slice(1);
    if (id === 'about' || SECTIONS.some((s) => s.id === id)) this.setState({ intro: 'gone', section: id });
  }
  componentWillUnmount() { clearInterval(this.clock); this.timers.forEach(clearTimeout); if (this.stopBig) this.stopBig(); if (this.stopMini) this.stopMini(); this.hush(); if (this.watch) this.watch.disconnect(); }
  later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }
  open(id) {
    this.setState((s) => ({ section: id, tab: 'All', all: false, flip: !s.flip }));
    if (window.innerWidth < 860) this.later(() => { const el = document.getElementById('panel'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 60);
  }
  level(x) { ['stopBig', 'stopMini'].forEach((k) => { const el = this.orbEls[k]; if (el) el.dataset.level = x.toFixed(3); }); }
  hush() {
    try { window.speechSynthesis.cancel(); } catch (e) {}
    if (this.rec) { const r = this.rec; this.rec = null; try { r.abort(); } catch (e) {} }
    clearInterval(this.typer);
    this.level(0);
  }
  stopAll() { this.timers.forEach(clearTimeout); this.timers = []; this.hush(); }
  say(text, done) {
    this.hush();
    let kick = 0, spoken = null, over = true;
    if (this.state.voice) {
      try {
        spoken = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
        const best = voices.find((v) => /natural|google/i.test(v.name)) || voices.find((v) => /en-IN/i.test(v.lang));
        if (best) spoken.voice = best;
        over = false;
        spoken.onboundary = () => { kick = 1; };
        spoken.onend = spoken.onerror = () => { over = true; };
        window.speechSynthesis.speak(spoken);
      } catch (e) { over = true; }
    }
    let i = 0, ticks = 0;
    const quiet = Math.ceil(text.length * (over ? 1.4 : 2.4));
    this.setState({ mood: 'speaking', hearing: false });
    this.typer = setInterval(() => {
      ticks += 1;
      if (i < text.length) { i += 2; this.setState({ caption: text.slice(0, i) }); }
      const t = ticks * 0.033;
      const pause = /[.,!?:]/.test(text.charAt(Math.min(text.length - 1, Math.floor(ticks / 2))));
      const syllable = Math.abs(Math.sin(t * 11)) * 0.5 + Math.abs(Math.sin(t * 4.3)) * 0.3 + Math.random() * 0.2;
      this.level(Math.max(kick, pause ? 0.1 : syllable));
      kick *= 0.7;
      const finished = i >= text.length && (spoken && !over ? ticks > quiet + 200 : spoken && this.state.voice ? ticks > 20 : ticks > quiet);
      if (finished) { clearInterval(this.typer); this.level(0); this.setState({ mood: 'idle' }); if (done) done(); }
    }, 33);
  }
  micAllowed() {
    if (typeof window === 'undefined' || !(window.SpeechRecognition || window.webkitSpeechRecognition)) return false;
    try { const p = document.permissionsPolicy || document.featurePolicy; return p ? p.allowsFeature('microphone') : true; } catch (e) { return true; }
  }
  askByTyping() {
    this.rec = null;
    this.setState({ typing: true, hearing: false, noMic: true });
    this.say('Go ahead, ask me. Type your question and press Enter.');
    this.later(() => { const el = document.getElementById('ask'); if (el) el.focus(); }, 80);
  }
  listen() {
    if (this.state.hearing) { this.stopAll(); this.setState({ hearing: false, mood: 'idle' }); return; }
    this.stopAll();
    if (this.state.noMic || !this.micAllowed()) return this.askByTyping();
    try {
      const rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      this.rec = rec;
      rec.lang = 'en-IN';
      rec.interimResults = true;
      rec.onresult = (ev) => {
        const res = ev.results[ev.results.length - 1];
        const words = res[0].transcript;
        this.setState({ caption: words });
        this.level(0.8); this.later(() => this.level(0.15), 160);
        if (res.isFinal) { this.rec = null; this.setState({ hearing: false }); this.ask(words); }
      };
      rec.onerror = (ev) => {
        if (this.rec !== rec) return;
        if (ev.error === 'no-speech') { this.rec = null; this.setState({ hearing: false, mood: 'idle', caption: 'Tap me again when you are ready.' }); return; }
        this.askByTyping();
      };
      rec.onend = () => { if (this.rec === rec) { this.rec = null; this.setState({ hearing: false, mood: 'idle' }); } };
      rec.start();
      this.setState({ hearing: true, matching: false, mood: 'listening', caption: 'I am listening…' });
    } catch (e) { this.askByTyping(); }
  }
  tour(i) {
    const step = TOUR[i];
    if (!step) return;
    this.open(step[0]);
    this.say(step[1], () => this.later(() => this.tour(i + 1), 2200));
  }
  checkJob() {
    const text = this.state.job;
    if (!text.trim()) return this.say('Paste the job description first.');
    this.stopAll();
    this.setState({ mood: 'thinking', caption: 'Reading the job…' });
    this.later(() => {
      const found = MATCH.filter((m) => m[1].test(text)).map((m) => m[0]);
      if (!found.length) return this.say('I did not find any of his listed skills in that text.');
      const best = PROJECTS.map((p) => [p[1], found.filter((f) => p[4].indexOf(f) !== -1).length]).filter((p) => p[1]).sort((a, b) => b[1] - a[1]).slice(0, 3).map((p) => p[0]);
      this.say('He has ' + found.length + ' of the skills this job mentions: ' + found.join(', ') + '.' + (best.length ? ' See it in ' + best.join(', ') + '.' : ''));
    }, 1200);
  }
  ask(q) {
    const question = (q || '').trim();
    if (!question) return;
    this.stopAll();
    this.setState({ draft: '', matching: false, mood: 'thinking', caption: '“' + question + '”' });
    const low = question.toLowerCase() + ' ';
    const hit = aboutSkill(question) || ANSWERS.find((a) => a.keys.some((k) => (' ' + low).indexOf(' ' + k) !== -1));
    this.later(() => {
      if (!hit) return this.say('I do not have that about Rahul. I can tell you about his projects, skills, studies and experience, or you can email him at nrahulteja@outlook.com.');
      if (hit.tour) return this.tour(0);
      if (hit.section) this.open(hit.section);
      this.say(hit.text);
    }, 700);
  }
  clock4() {
    return [['India', 'Asia/Kolkata'], ['London', 'Europe/London'], ['New York', 'America/New_York'], ['San Francisco', 'America/Los_Angeles']].map((c) => {
      if (!this.state.now) return { city: c[0], label: c[0] + ' time', h: 0, m: 0, s: 0 };
      const parts = {};
      new Intl.DateTimeFormat('en-GB', { timeZone: c[1], hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(this.state.now)).forEach((p) => { parts[p.type] = p.value; });
      const h = Number(parts.hour), m = Number(parts.minute), s = Number(parts.second);
      return { city: c[0], label: c[0] + ' time ' + parts.hour + ':' + parts.minute, h: (h % 12) * 30 + m / 2, m: m * 6, s: s * 6 };
    });
  }
  renderVals() {
    const st = this.state;
    const sec = st.section === 'about' ? { id: 'about', title: 'About', meta: 'Software engineer, India', tabs: [] } : SECTIONS.find((s) => s.id === st.section);
    const tab = st.tab;
    let rows = [];
    let skills = [];
    if (sec && sec.id === 'projects') rows = PROJECTS.filter((p, i) => st.all ? (tab === 'All' || p[0] === tab) : i < 4).map((p) => row({ shot: COVERS[p[1]] ? p[1] : '', name: p[1], sub: p[2], text: p[3], tags: p[4], links: (p[5] ? [link('Live demo', p[5])] : []).concat([link('Code', p[6])]) }));
    else if (sec && sec.id === 'skills') skills = SKILLS.filter((k) => tab === 'All' || k[0] === tab).map((k) => ({ name: k[1], icon: '/icons/skills/' + k[2] + '.svg' }));
    else if (sec) rows = ROWS[sec.id] && sec.id !== 'certifications' ? ROWS[sec.id] : [];
    return {
      listRef: this.listRef,
      orbRef: this.orbRef,
      miniRef: this.miniRef,
      mood: st.mood,
      caption: st.caption,
      stage: st.bot && !sec,
      dock: st.bot && !!sec,
      resting: !st.bot && !sec,
      matching: st.matching,
      typing: st.typing,
      job: st.job,
      micLabel: st.hearing ? 'Stop' : st.noMic || !this.micAllowed() ? 'Ask a question' : 'Tap to talk',
      voiceLabel: st.voice ? 'Sound on' : 'Sound off',
      toggleVoice: () => { try { window.speechSynthesis.cancel(); } catch (e) {} this.setState({ voice: !st.voice }); },
      toggleTyping: () => this.setState({ typing: !st.typing }),
      type: (e) => this.setState({ draft: e.target.value, mood: e.target.value ? 'listening' : 'idle' }),
      key: (e) => { if (e.key === 'Enter') this.ask(e.target.value); },
      draft: st.draft,
      typeJob: (e) => this.setState({ job: e.target.value, mood: 'listening' }),
      checkJob: () => this.checkJob(),
      openMatch: () => { this.stopAll(); this.setState({ matching: true, hearing: false }); this.say('Paste a job description and I will show how he fits.'); },
      listen: () => this.listen(),
      tour: () => { this.stopAll(); this.setState({ matching: false }); this.tour(0); },
      why: () => this.ask('Why hire him?'),
      expand: () => { this.stopAll(); this.setState({ section: '', matching: false }); this.say('What else would you like to know?'); },
      toggleBot: () => {
        this.stopAll();
        if (st.bot) return this.setState({ bot: false, hearing: false, mood: 'idle' });
        this.setState({ bot: true, section: '', matching: false, hearing: false, caption: '' });
        this.say('Hi, I am Rahul’s assistant. Tap me and ask anything, or let me show you around.');
        if (window.innerWidth <= 900) this.later(() => { const el = document.getElementById('panel'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 80);
      },
      goHome: () => { this.stopAll(); this.setState({ bot: false, section: '', all: false, tab: 'All' }); },
      goAbout: () => this.open('about'),
      goIntro: () => {
        this.stopAll(); window.scrollTo(0, 0);
        this.setState({ bot: false, section: '', hearing: false, mood: 'idle', intro: 'above' });
        this.later(() => this.setState({ intro: 'shown' }), 40);
      },
      isAboutCard: !!sec && sec.id === 'about',
      facts: [['10', 'Projects', 'projects'], ['23', 'Skills', 'skills'], ['7', 'Certificates', 'certifications'], ['1', 'Internship', 'experience']].map((f) => ({ n: f[0], label: f[1], open: () => this.open(f[2]) })),
      hasCerts: !!sec && sec.id === 'certifications',
      certs: sec && sec.id === 'certifications' ? CERTS.map((c) => ({ name: c[0], sub: c[1], img: c[2], links: c[3] ? [link('Verify', c[3])] : [], zoom: () => this.setState({ zoom: c[2] }) })) : [],
      zoomed: st.zoom,
      unzoom: () => this.setState({ zoom: '' }),
      toast: st.toast,
      copyMail: () => { try { navigator.clipboard.writeText('nrahulteja@outlook.com').catch(() => {}); } catch (e) {} this.setState({ toast: true }); this.later(() => this.setState({ toast: false }), 3000); },
      moreLabel: sec && sec.id === 'projects' ? (st.all ? 'Show top 4 only' : 'See all 10 projects') : '',
      toggleAll: () => this.setState({ all: !st.all, tab: 'All' }),
      showIntro: st.intro !== 'gone',
      introShift: st.intro === 'leaving' || st.intro === 'above' ? 'translateY(-100%)' : 'translateY(0)',
      enter: () => { this.setState({ intro: 'leaving' }); window.scrollTo(0, 0); this.later(() => this.setState({ intro: 'gone' }), 950); },
      sections: SECTIONS.map((s) => ({ label: s.label, count: s.count, cls: !st.section || st.section === 'about' ? 'row' : st.section === s.id ? 'on' : 'off', open: () => { this.stopAll(); this.setState({ hearing: false, mood: 'idle' }); this.open(s.id); if (st.bot) this.say(NOTES[s.id]); } })),
      cardAnim: st.flip ? 'slidein' : 'slidein2',
      cards: sec ? [sec] : [],
      tabs: sec && (sec.id !== 'projects' || st.all) ? sec.tabs.map((t) => ({ label: t, color: t === tab ? 'var(--ink)' : 'var(--mid)', line: t === tab ? 'var(--ink)' : 'transparent', pick: () => this.setState({ tab: t }) })) : [],
      hasSkills: skills.length > 0,
      skills: skills,
      rows: rows,
      close: () => { this.stopAll(); this.setState({ section: '', mood: 'idle' }); },
      clocks: this.clock4(),
    };
  }
  render() {
    const { listRef, orbRef, miniRef, mood, caption, stage, dock, resting, matching, typing, job, micLabel, voiceLabel, toggleVoice, toggleTyping, type, key, draft, typeJob, checkJob, openMatch, listen, tour, why, expand, toggleBot, goHome, goAbout, goIntro, isAboutCard, facts, hasCerts, certs, zoomed, unzoom, toast, copyMail, moreLabel, toggleAll, showIntro, introShift, enter, sections, cardAnim, cards, tabs, hasSkills, skills, rows, close, clocks } = this.renderVals();
    return (
<div className="dark" style={S("min-height: 100vh; background: var(--bg); color: var(--ink); font-family: Suisse, system-ui, sans-serif; display: flex; flex-direction: column; -webkit-font-smoothing: antialiased")}>

{showIntro && (<>
<div style={S(`position: fixed; inset: 0; z-index: 30; background: var(--bg); display: flex; flex-direction: column; justify-content: center; padding: 0 8%; transform: ${introShift}; transition: transform .9s cubic-bezier(.76,0,.18,1)`)}>
<h1 style={S("margin: 0; font-weight: 500; font-size: clamp(52px, 9vw, 128px); line-height: 1; letter-spacing: -0.035em; animation: rise .7s both")}>Rahul Teja</h1>
<p style={S("margin: 6px 0 0; font-size: clamp(34px, 6vw, 84px); line-height: 1.05; letter-spacing: -0.03em; color: var(--grey); animation: rise .7s .15s both")}>Software Engineer</p>
<p style={S("margin: 28px 0 0; font-size: clamp(16px, 1.6vw, 22px); color: var(--soft); animation: rise .7s .3s both")}>Backends and AI applications with Java, Python and TypeScript</p>
<div style={S("margin-top: 64px; display: flex; align-items: center; gap: 20px; animation: rise .7s .7s both")}>
<button type="button" onClick={enter} aria-label="Enter portfolio" style={S("position: relative; width: 68px; height: 68px; border-radius: 50%; border: none; background: var(--ink); color: var(--bg); display: flex; align-items: center; justify-content: center")}>
<span style={S("position: absolute; inset: 0; border-radius: 50%; border: 1px solid var(--ink); animation: ring 2s ease-out infinite")}></span>
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" style={S("animation: bob 1.8s ease-in-out infinite")}><path d="M12 4v15M6 13l6 6 6-6"></path></svg>
</button>
<span style={S("font-size: 15px; color: var(--soft)")}>Click to explore my work</span>
</div>
</div>
</>)}

<div className="shell">
<div className="left">
<div style={S("display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px")}>
<button type="button" onClick={goIntro} aria-label="Back to the opening screen" style={S("border: none; background: none; padding: 0; min-height: 44px; font-size: 22px; letter-spacing: -0.02em")}>Rahul Teja <span style={S("color: var(--mid)")}>Portfolio</span></button>
<span style={S("font-size: 13px; color: var(--soft); border: 1px solid var(--line); border-radius: 999px; padding: 6px 12px")}>Open to software and AI roles</span>
</div>
<div className="list" ref={listRef}>
{sections.map((s, i) => (<React.Fragment key={i}>
<button type="button" className={s.cls} onClick={s.open} style={S("border: none; background: none; padding: 0; display: flex; align-items: flex-start; text-align: left; font-size: 1em; white-space: nowrap; line-height: 1.12; letter-spacing: -0.02em; transition: color .25s")}>
<span style={S("width: 1.75em; flex: none; font-variant-numeric: tabular-nums")}>{s.count}</span>
<span>{s.label}</span>
</button>
</React.Fragment>))}
</div>
<p style={S("margin: 0 0 20px; max-width: 520px; font-size: 14px; line-height: 1.6; color: var(--soft)")}><span style={S("color: var(--ink)")}>Software engineer building backends and AI applications.</span> Open to full-time software and AI engineering roles. Choose a section to read more, or ask the assistant.</p>
<div className="clocks">
{clocks.map((c, i) => (<React.Fragment key={i}>
<div style={S("display: flex; align-items: center; gap: 10px")}>
<svg width="52" height="52" viewBox="0 0 100 100" role="img" aria-label={c.label}>
<circle cx="50" cy="50" r="49" fill="#0a0a0a" stroke="#3a3a3a"></circle>
<line x1="50" y1="50" x2="50" y2="27" stroke="#fff" strokeWidth="5" strokeLinecap="round" transform={`rotate(${c.h} 50 50)`}></line>
<line x1="50" y1="50" x2="50" y2="14" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${c.m} 50 50)`}></line>
<line x1="50" y1="60" x2="50" y2="12" stroke="#ff7a1a" strokeWidth="1.8" transform={`rotate(${c.s} 50 50)`}></line>
<circle cx="50" cy="50" r="4" fill="#fff"></circle>
</svg>
<span style={S("font-size: 13px; color: var(--mid)")}>{c.city}</span>
</div>
</React.Fragment>))}
</div>
</div>
<div className="right">
<nav className="nav" style={S("display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 28px")}>
<button type="button" onClick={goHome} style={S("border: none; background: none; padding: 0; min-height: 44px; font-size: 15px")}>Home</button>
<button type="button" onClick={goAbout} style={S("border: none; background: none; padding: 0; min-height: 44px; font-size: 15px")}>About</button>
<button type="button" onClick={toggleBot} style={S("border: 1px solid var(--line); border-radius: 999px; background: var(--card); padding: 0 18px 0 8px; height: 44px; font-size: 14px; display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 28px; height: 28px; border-radius: 50%; background: conic-gradient(from 40deg, #111, #eee, #666, #bbb, #111)")}></span>Ask about me</button>
</nav>
<div id="panel" style={S("flex: 1; min-height: 0; display: flex; flex-direction: column")}>
{resting && (<>
<div className="rest" style={S("flex: 1")}></div>
</>)}
{stage && (<>
<div style={S("flex: 1; min-height: 0; overflow-y: auto; background: var(--card); border: 1px solid var(--line); border-radius: 22px; box-sizing: border-box; padding: 20px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; animation: rise .45s both")}>
<div style={S("margin: auto 0; display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%")}>
<button type="button" onClick={listen} aria-label="Talk to the assistant" style={S("border: none; background: none; padding: 0; border-radius: 50%")}><canvas ref={orbRef} data-mood={mood} style={S("display: block; width: min(340px, 70vw, 40vh); height: min(340px, 70vw, 40vh)")}></canvas></button>
<p aria-live="polite" style={S("margin: 0; max-width: 540px; min-height: 64px; font-size: 21px; line-height: 1.45; letter-spacing: -0.01em")}>{caption}</p>
{matching && (<>
<div style={S("width: 100%; max-width: 540px; display: flex; flex-direction: column; gap: 10px")}>
<textarea aria-label="Job description" placeholder="Paste a job description here" value={job} onChange={typeJob} rows={4} style={S("width: 100%; box-sizing: border-box; border: 1px solid var(--line); border-radius: 14px; padding: 12px; background: var(--bg); color: var(--ink); font-family: inherit; font-size: 14px; resize: vertical")}></textarea>
<button type="button" onClick={checkJob} style={S("height: 44px; border: none; border-radius: 999px; background: var(--ink); color: var(--bg); font-size: 14px")}>Check the fit</button>
</div>
</>)}
<div style={S("display: flex; flex-wrap: wrap; justify-content: center; gap: 8px")}>
<button type="button" onClick={listen} style={S("border: none; border-radius: 999px; background: var(--ink); color: var(--bg); height: 44px; padding: 0 22px; font-size: 14px")}>{micLabel}</button>
<button type="button" onClick={tour} style={S("border: 1px solid var(--line); border-radius: 999px; background: none; height: 44px; padding: 0 18px; font-size: 14px")}>Take the tour</button>
<button type="button" onClick={openMatch} style={S("border: 1px solid var(--line); border-radius: 999px; background: none; height: 44px; padding: 0 18px; font-size: 14px")}>Match a job</button>
<button type="button" onClick={why} style={S("border: 1px solid var(--line); border-radius: 999px; background: none; height: 44px; padding: 0 18px; font-size: 14px")}>Why hire him?</button>
</div>
{typing && (<>
<input id="ask" aria-label="Type a question" placeholder="Type a question and press Enter" value={draft} onChange={type} onKeyDown={key} style={S("width: 100%; max-width: 420px; height: 44px; border: 1px solid var(--line); border-radius: 12px; padding: 0 12px; background: var(--bg); color: var(--ink); font-family: inherit; font-size: 14px")} />
</>)}
<div style={S("display: flex; gap: 24px; font-size: 13px")}>
<button type="button" onClick={toggleTyping} style={S("border: none; background: none; min-height: 32px; color: var(--mid)")}>Type instead</button>
<button type="button" onClick={toggleVoice} style={S("border: none; background: none; min-height: 32px; color: var(--mid)")}>{voiceLabel}</button>
</div>
</div>
</div>
</>)}
{cards.map((card, i) => (<React.Fragment key={i}>
<section style={S(`background: var(--card); border: 1px solid var(--line); border-radius: 22px; box-sizing: border-box; height: 100%; padding: 32px; display: flex; flex-direction: column; animation: ${cardAnim} .5s cubic-bezier(.2,.8,.2,1) both`)}>
<div style={S("display: flex; justify-content: space-between; align-items: flex-start; gap: 16px")}>
<div>
<h2 style={S("margin: 0; font-size: 28px; letter-spacing: -0.025em; font-weight: 600")}>{card.title}</h2>
<p style={S("margin: 8px 0 0; font-size: 14px; color: var(--soft)")}>{card.meta}</p>
</div>
<button type="button" onClick={close} aria-label="Close" style={S("width: 44px; height: 44px; flex: none; border: none; border-radius: 50%; background: var(--chip); color: var(--ink); display: flex; align-items: center; justify-content: center")}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"></path></svg></button>
</div>
<div style={S("display: flex; flex-wrap: wrap; gap: 22px; margin-top: 20px; border-bottom: 1px solid var(--line)")}>
{tabs.map((t, i) => (<React.Fragment key={i}>
<button type="button" onClick={t.pick} style={S(`border: none; border-bottom: 2px solid ${t.line}; background: none; padding: 0 0 10px; min-height: 40px; font-size: 14px; color: ${t.color}`)}>{t.label}</button>
</React.Fragment>))}
</div>
<div style={S("flex: 1; min-height: 0; overflow-y: auto")}>
{isAboutCard && (<>
<div style={S("padding-top: 24px")}>
<div style={S("display: flex; flex-wrap: wrap-reverse; align-items: center; gap: 24px")}>
<div style={S("flex: 1 1 280px")}>
<p style={S("margin: 0 0 14px; font-size: 17px; line-height: 1.65; color: var(--soft)")}>I am a software engineer who builds web backends and AI features, mainly with <span style={S("color: var(--ink)")}>Java, Python and TypeScript</span>.</p>
<p style={S("margin: 0 0 14px; font-size: 17px; line-height: 1.65; color: var(--soft)")}>I studied Computer Science at VIT Vellore and interned at Virtusa, where I worked on a loan management application.</p>
<p style={S("margin: 0 0 14px; font-size: 17px; line-height: 1.65; color: var(--soft)")}>I like putting my projects online, so you can try them yourself.</p>
</div>
</div>
<div style={S("display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; margin-top: 14px")}>
{facts.map((f, i) => (<React.Fragment key={i}>
<button type="button" onClick={f.open} style={S("border: 1px solid var(--line); border-radius: 14px; background: none; padding: 14px; text-align: left")}><span style={S("display: block; font-size: 30px; letter-spacing: -0.02em")}>{f.n}</span><span style={S("display: block; font-size: 13px; color: var(--mid)")}>{f.label}</span></button>
</React.Fragment>))}
</div>
<p style={S("margin: 24px 0 14px; font-size: 15px")}>Open to full-time software and AI engineering roles.</p>
<div style={S("display: flex; gap: 8px")}>
<button type="button" className="sq" onClick={copyMail} aria-label="Copy email" title="click to copy"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><rect x="1.15" y="2.15" width="11.7" height="8.7" rx="1.35" stroke="currentColor" strokeWidth="1.3"></rect><path d="M1.08 4.4l4.85 2.9c.66.41 1.49.41 2.14 0l4.85-2.9" stroke="currentColor" strokeWidth="1.3"></path></svg></button>
<a className="sq" href="https://x.com/Knightswatch__" target="_blank" rel="noopener noreferrer" aria-label="X"><svg width="13" height="13" viewBox="0 0 13 12" fill="none" aria-hidden="true"><path d="M10.3507 0.286499H12.1908L8.17078 4.94599L12.9 11.2865H9.19706L6.29677 7.44101L2.97818 11.2865H1.13699L5.43681 6.30265L0.900024 0.286499H4.69699L7.3186 3.80142L10.3507 0.286499ZM9.70492 10.1696H10.7245L4.14297 1.34476H3.04882L9.70492 10.1696Z" fill="currentColor"></path></svg></a>
<a className="sq" href="https://www.linkedin.com/in/nallarahulteja/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M11.2971 0.000183105L0.900886 0.000183105C0.402878 0.000183105 0.000183105 0.393347 0.000183105 0.879441L0.000183105 11.3185C0.000183105 11.8046 0.402878 12.2002 0.900886 12.2002H11.2971C11.7951 12.2002 12.2002 11.8046 12.2002 11.3209V0.879441C12.2002 0.393347 11.7951 0.000183105 11.2971 0.000183105ZM3.61968 10.3964H1.80874V4.5728H3.61968V10.3964ZM2.71421 3.77932C2.1328 3.77932 1.66339 3.30991 1.66339 2.73089C1.66339 2.15186 2.1328 1.68245 2.71421 1.68245C3.29323 1.68245 3.76264 2.15186 3.76264 2.73089C3.76264 3.30753 3.29323 3.77932 2.71421 3.77932ZM10.3964 10.3964H8.58784V7.56561C8.58784 6.89128 8.57593 6.02155 7.64663 6.02155C6.70542 6.02155 6.56245 6.75784 6.56245 7.51796V10.3964H4.75628V4.5728H6.49096V5.36866H6.51479C6.75546 4.91116 7.3464 4.42745 8.22565 4.42745C10.058 4.42745 10.3964 5.63315 10.3964 7.20104V10.3964Z" fill="currentColor"></path></svg></a>
<a className="sq" href="https://github.com/rahul-1909" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fill="currentColor"></path></svg></a>
</div>
{toast && (<><p role="status" style={S("margin: 10px 0 0; font-size: 13px; color: var(--mid)")}>Email copied</p></>)}
</div>
</>)}
{hasCerts && (<>
<div style={S("display: flex; flex-direction: column; gap: 36px; padding: 20px 0")}>
{certs.map((x, i) => (<React.Fragment key={i}>
<div style={S("display: flex; flex-direction: column; gap: 12px")}>
<button type="button" onClick={x.zoom} aria-label={`Enlarge ${x.name}`} style={S("display: block; width: 100%; border: none; background: none; padding: 0")}><img src={x.img} alt={`${x.name} certificate`} style={S("display: block; margin: 0 auto; max-width: 100%; max-height: max(260px, calc(100vh - 380px)); width: auto; height: auto; border-radius: 10px; background: #fff")} /></button>
<div style={S("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 6px 16px")}>
<div style={S("font-size: 16px; font-weight: 600")}>{x.name}</div>
<div style={S("display: flex; gap: 16px; font-size: 14px; color: var(--mid)")}><span>{x.sub}</span>{x.links.map((l, i) => (<React.Fragment key={i}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></React.Fragment>))}</div>
</div>
</div>
</React.Fragment>))}
</div>
</>)}
{hasSkills && (<>
<div style={S("display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 12px; padding-top: 20px")}>
{skills.map((k, i) => (<React.Fragment key={i}>
<div style={S("border: 1px solid var(--line); border-radius: 14px; padding: 18px 6px 12px; display: flex; flex-direction: column; align-items: center; gap: 10px")}>
<span style={S("width: 52px; height: 52px; border-radius: 12px; background: #f4f4f4; display: flex; align-items: center; justify-content: center")}><img className="mono" src={k.icon} alt="" style={S("width: 32px; height: 32px; object-fit: contain")} /></span>
<span style={S("font-size: 12px; text-align: center")}>{k.name}</span>
</div>
</React.Fragment>))}
</div>
</>)}
{rows.map((r, i) => (<React.Fragment key={i}>
<div style={S("display: flex; flex-wrap: wrap; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line)")}>
{r.img && (<><img className="mono" src={r.img} alt="" style={S("width: 112px; height: 80px; object-fit: contain; background: #f8f8f8; border-radius: 8px")} /></>)}
{r.shot && <Cover name={r.shot} />}
<div style={S("flex: 1 1 240px; min-width: 0")}>
<h3 style={S("margin: 0; font-size: 17px; font-weight: 600; letter-spacing: -0.01em")}>{r.name}</h3>
<p style={S("margin: 4px 0 0; font-size: 14px; color: var(--soft)")}>{r.sub}</p>
{r.text && (<><p style={S("margin: 10px 0 0; font-size: 14px; line-height: 1.6")}>{r.text}</p></>)}
{r.points.map((pt, i) => (<React.Fragment key={i}><div style={S("display: flex; gap: 10px; margin-top: 10px; font-size: 14px; line-height: 1.6")}><span aria-hidden="true" style={S("width: 5px; height: 5px; flex: none; margin-top: 9px; border-radius: 50%; background: var(--ink)")}></span><span>{pt}</span></div></React.Fragment>))}
{r.tags && (<><p style={S("margin: 8px 0 0; font-size: 13px; color: var(--mid)")}>{r.tags}</p></>)}
<div style={S("display: flex; flex-wrap: wrap; gap: 18px; margin-top: 10px; font-size: 14px")}>
{r.links.map((l, i) => (<React.Fragment key={i}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></React.Fragment>))}
</div>
</div>
</div>
</React.Fragment>))}
{moreLabel && (<><button type="button" onClick={toggleAll} style={S("margin-top: 20px; height: 44px; padding: 0 20px; border: 1px solid var(--line); border-radius: 999px; background: none; font-size: 14px")}>{moreLabel}</button></>)}
</div>
</section>
</React.Fragment>))}
</div>
{dock && (<>
<div className="dock" style={S("display: flex; flex-wrap: wrap; align-items: center; gap: 12px; background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 10px 16px 10px 10px; animation: rise .35s both")}>
<button type="button" onClick={expand} aria-label="Open the assistant" style={S("border: none; background: none; padding: 0; border-radius: 50%")}><canvas ref={miniRef} data-mood={mood} style={S("display: block; width: 72px; height: 72px")}></canvas></button>
<p aria-live="polite" style={S("flex: 1 1 200px; margin: 0; font-size: 14px; line-height: 1.5")}>{caption}</p>
<button type="button" onClick={expand} style={S("border: 1px solid var(--line); border-radius: 999px; background: none; height: 44px; padding: 0 18px; font-size: 14px")}>Ask more</button>
</div>
</>)}
</div>
</div>

{zoomed && (<>
<button type="button" onClick={unzoom} aria-label="Close certificate" style={S("position: fixed; inset: 0; z-index: 40; border: none; background: rgba(0,0,0,.82); padding: 4vh 4vw; display: flex; align-items: center; justify-content: center")}><img src={zoomed} alt="Certificate" style={S("max-width: 100%; max-height: 92vh; background: #fff; border-radius: 12px")} /></button>
</>)}
</div>
    );
  }
}
