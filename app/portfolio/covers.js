// Simple illustrations of what each project does, drawn from its repository.
const T = ({ x, y, c = '#b4b4b4', s = 13, a = 'start', children }) => <text x={x} y={y} fill={c} fontSize={s} textAnchor={a}>{children}</text>;
const Box = ({ x, y, w, h, on, r = 9 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={on ? '#f2f2f2' : '#1d1d1d'} stroke="#333" />;
const Bar = ({ x, y, w, c = '#3a3a3a' }) => <rect x={x} y={y} width={w} height="7" rx="3.5" fill={c} />;
const Pill = ({ x, y, w, label, on }) => <g><Box x={x} y={y} w={w} h={28} r={14} on={on} /><T x={x + w / 2} y={y + 18} a="middle" c={on ? '#111' : '#b4b4b4'} s={12}>{label}</T></g>;

export const COVERS = {
  NexusAI: ['Question answered with citations, after routing, retrieval, grading and a grounding check', <>
    <Box x={28} y={22} w={504} h={38} /><T x={44} y={46}>Ask a question about your documents</T><circle cx="510" cy="41" r="9" fill="#f2f2f2" />
    <path d="M60 94H500" stroke="#444" />
    {['Route', 'Retrieve', 'Grade', 'Answer', 'Verify'].map((l, i) => <Pill key={l} x={28 + i * 106} y={80} w={80} label={l} on={i === 4} />)}
    <Box x={28} y={128} w={504} h={92} /><Bar x={46} y={148} w={420} c="#777" /><Bar x={46} y={168} w={452} /><Bar x={46} y={188} w={190} />
    <Pill x={250} y={180} w={40} label="[1]" /><Pill x={298} y={180} w={40} label="[2]" /><T x={514} y={198} a="end" c="#f2f2f2" s={12}>Grounded</T>
  </>],
  'Faultline Simulator': ['A service map with a network partition, and latency over time', <>
    <path d="M84 70L180 120L84 176M180 120L286 70" stroke="#666" fill="none" />
    <path d="M180 120L286 176" stroke="#777" strokeDasharray="5 6" /><path d="M226 140l14 14m0-14l-14 14" stroke="#f2f2f2" strokeWidth="2.5" />
    {[[84, 70, 'client'], [84, 176, 'client'], [180, 120, 'gateway'], [286, 70, 'orders'], [286, 176, 'payments']].map(([x, y, l], i) => <g key={i}><circle cx={x} cy={y} r="16" fill="#1d1d1d" stroke={i === 4 ? '#f2f2f2' : '#555'} /><circle cx={x} cy={y} r="4" fill="#f2f2f2" /><T x={x} y={y + 34} a="middle" s={11}>{l}</T></g>)}
    <Box x={344} y={30} w={188} h={180} /><T x={360} y={54} c="#f2f2f2">p99 latency</T>
    <path d="M360 170l22-4 22 3 20-6 18-62 20-22 20 14 18 44 16 4" stroke="#f2f2f2" strokeWidth="2" fill="none" />
    <path d="M360 186h156" stroke="#444" /><T x={360} y={202} s={11}>Same seed, same run</T>
  </>],
  'Star Finance': ['Gold loan valuation by karat, and the steps from verification to payout', <>
    <Box x={28} y={24} w={238} h={192} /><T x={46} y={50} c="#f2f2f2" s={14}>Loan estimate</T><T x={46} y={78} s={12}>Purity</T>
    {['24K', '22K', '18K'].map((k, i) => <Pill key={k} x={46 + i * 66} y={88} w={56} label={k} on={i === 1} />)}
    <T x={46} y={142} s={12}>Gold weight</T><path d="M46 158H248" stroke="#444" strokeWidth="4" /><path d="M46 158H160" stroke="#f2f2f2" strokeWidth="4" /><circle cx="160" cy="158" r="8" fill="#f2f2f2" />
    <T x={46} y={198} s={12}>Loan to value</T><T x={248} y={198} a="end" c="#f2f2f2" s={18}>75%</T>
    <Box x={282} y={24} w={250} h={192} /><path d="M310 60V180" stroke="#555" />
    {['KYC verified', 'Gold appraised', 'Offer accepted', 'Amount paid out'].map((l, i) => <g key={l}><circle cx="310" cy={60 + i * 40} r="8" fill={i < 3 ? '#f2f2f2' : '#1d1d1d'} stroke="#888" /><T x={332} y={65 + i * 40} c={i < 3 ? '#f2f2f2' : '#8e8e8e'}>{l}</T></g>)}
  </>],
  AgentAssure: ['Regression tests for an AI agent, with the release blocked by the quality gate', <>
    <Box x={28} y={24} w={316} h={192} /><T x={46} y={50} c="#f2f2f2" s={14}>Regression tests</T>
    {['Quotes the right amount', 'Follows compliance script', 'Handles an angry caller', 'Understands Hinglish'].map((l, i) => <g key={l}><path d={`M46 ${68 + i * 36}H326`} stroke="#2c2c2c" /><T x={46} y={91 + i * 36}>{l}</T><T x={326} y={91 + i * 36} a="end" c={i === 1 ? '#f2f2f2' : '#8e8e8e'} s={12}>{i === 1 ? 'Failed' : 'Passed'}</T></g>)}
    <Box x={360} y={24} w={172} h={192} /><T x={446} y={56} a="middle" s={12}>Release gate</T>
    <circle cx="446" cy="112" r="34" fill="none" stroke="#333" strokeWidth="8" /><path d="M446 78a34 34 0 1 1-32 22" fill="none" stroke="#f2f2f2" strokeWidth="8" />
    <Pill x={396} y={168} w={100} label="Blocked" on />
  </>],
};

export function Cover({ name }) {
  const [label, art] = COVERS[name];
  return <svg viewBox="0 0 560 240" role="img" aria-label={`Illustration: ${label}`} style={{ display: 'block', width: '100%', height: 'auto', background: '#101010', border: '1px solid #2a2a2a', borderRadius: 14, fontFamily: 'inherit' }}>{art}</svg>;
}
