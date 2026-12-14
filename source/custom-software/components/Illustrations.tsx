'use client';
import { useEffect, useRef, useState } from 'react';

// The six "Solutions & Expertise" illustrations from the Figma canvas, rebuilt as live UI
// so they stay sharp at any size and animate when their tab opens.
function Scale({ children, active }: { children: React.ReactNode; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / 560));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={'il' + (active ? ' is-on' : '')} ref={ref} style={{ height: 300 * s }}>
      <div className="il__stage" style={{ transform: `scale(${s})` }}>{children}</div>
    </div>
  );
}

const Dots = () => <span className="il-dots"><i /><i /><i /></span>;

function Count({ to, active, prefix = '', suffix = '', dec = 0 }: { to: number; active: boolean; prefix?: string; suffix?: string; dec?: number }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const f = (t: number) => { const p = Math.min(1, (t - t0) / 1100); setV(to * (1 - (1 - p) ** 3)); if (p < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);
  return <>{prefix}{v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}{suffix}</>;
}

function Saas({ on }: { on: boolean }) {
  return (
    <Scale active={on}>
      <div className="g il-win" style={{ left: 84, top: 44, width: 424, height: 256 }}>
        <div className="il-bar"><Dots /></div>
        <div className="il-side"><i className="b" /><i /><i /><i /><i /></div>
        <p className="il-lab" style={{ left: 92, top: 58 }}>Monthly recurring revenue</p>
        <div className="il-kpi" style={{ left: 92, top: 76 }}><p className="il-big"><Count to={48240} active={on} prefix="$" /></p><span className="il-pill il-pill--cyan">+12.4%</span></div>
        <span className="il-pill" style={{ left: 334, top: 52 }}>30 days</span>
        <svg className="il-chart" viewBox="0 0 330 120" style={{ left: 76, top: 112, width: 330, height: 120 }}>
          <defs>
            <linearGradient id="saasL" x1="0" x2="1"><stop stopColor="#6B6BFF" /><stop offset="1" stopColor="#24D5F6" /></linearGradient>
            <linearGradient id="saasA" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#24D5F6" stopOpacity=".35" /><stop offset="1" stopColor="#24D5F6" stopOpacity="0" /></linearGradient>
          </defs>
          <path className="il-area" d="M0 104 C40 96 60 84 90 78 S140 80 170 64 210 46 240 52 290 28 330 18 L330 120 L0 120Z" fill="url(#saasA)" />
          <path className="il-draw" d="M0 104 C40 96 60 84 90 78 S140 80 170 64 210 46 240 52 290 28 330 18" fill="none" stroke="url(#saasL)" strokeWidth="2.5" pathLength={1} />
          <circle className="il-endpt" cx="326" cy="19" r="5" />
          <line x1="0" x2="330" y1="60" y2="60" className="il-grid" /><line x1="0" x2="330" y1="90" y2="90" className="il-grid" />
        </svg>
      </div>
      <div className="g il-float" style={{ left: 378, top: 18, width: 178, height: 58 }}>
        <span className="il-orb" /><p className="il-t1">New subscriber</p><p className="il-t2">Pro plan · $49/mo</p>
      </div>
      <div className="g il-float il-float--2" style={{ left: 38, top: 230, width: 170, height: 64 }}>
        <p className="il-t2" style={{ left: 14, top: 10 }}>Active users</p>
        <p className="il-mid" style={{ left: 14, top: 28 }}><Count to={12480} active={on} /></p>
        <span className="il-minibars"><i style={{ height: 10 }} /><i style={{ height: 14 }} /><i style={{ height: 12 }} /><i style={{ height: 20 }} /><i style={{ height: 26 }} /></span>
      </div>
    </Scale>
  );
}

function Web({ on }: { on: boolean }) {
  return (
    <Scale active={on}>
      <div className="g il-win" style={{ left: 30, top: 18, width: 440, height: 282 }}>
        <div className="il-bar"><Dots /><span className="il-url">app.yourproduct.com</span></div>
        <i className="il-sk" style={{ left: 24, top: 66, width: 180, height: 14 }} />
        <i className="il-sk il-sk--2" style={{ left: 24, top: 88, width: 130, height: 14 }} />
        <i className="il-sk il-sk--3" style={{ left: 24, top: 114, width: 180, height: 6 }} />
        <i className="il-sk il-sk--3" style={{ left: 24, top: 128, width: 146, height: 6 }} />
        <span className="il-btn" style={{ left: 24, top: 146 }}>Get started</span>
        <span className="il-cursor" style={{ left: 140, top: 158 }} />
        <div className="il-grad" style={{ left: 226, top: 62, width: 104, height: 112 }}><i /><i /><i /></div>
        {[24, 128, 232].map((x, i) => <div key={x} className={'g il-tile' + (i === 1 ? ' is-c' : '')} style={{ left: x, top: 194, width: 96, height: 72 }}><i /><b /><b /></div>)}
      </div>
      <div className="g il-signin" style={{ left: 370, top: 70, width: 184, height: 200 }}>
        <p className="il-t1">Welcome back</p>
        <p className="il-t2">Sign in to your workspace</p>
        <span className="il-in">sara@company.com</span>
        <span className="il-in il-in--focus">••••••••<i className="il-caret" /></span>
        <span className="il-btn il-btn--wide">Continue</span>
      </div>
    </Scale>
  );
}

function Mobile({ on }: { on: boolean }) {
  return (
    <Scale active={on}>
      <div className="g il-toast" style={{ left: 0, top: 36, width: 206, height: 66 }}>
        <span className="il-check">✓</span><p className="il-t1">Payment received</p><p className="il-t2">Just now · $1,240.00</p>
      </div>
      <div className="il-phone" style={{ left: 218, top: 4, width: 168, height: 292 }}>
        <span className="il-notch" />
        <p className="il-t1" style={{ left: 18, top: 44, fontSize: 14 }}>Good morning, Sara</p>
        <p className="il-t2" style={{ left: 18, top: 64 }}>2 orders in progress</p>
        <div className="il-order"><p>Order #2049</p><span>On the way · 12 min</span><i><b /></i></div>
        {[['Flat white', '$4.50', 1], ['Croissant', '$3.20', 0], ['Cold brew', '$5.00', 0]].map(([n, p, c], i) => (
          <div key={n as string} className="il-row" style={{ top: 178 + i * 34 }}><span className={c ? 'c' : ''} /><p>{n}</p><em>{p}</em><b /></div>
        ))}
      </div>
      <div className="il-phone il-phone--2" style={{ left: 396, top: 34, width: 146, height: 262 }}>
        <span className="il-notch" />
        <p className="il-t1" style={{ left: 18, top: 44 }}>Analytics</p>
        <div className="il-ret"><p><Count to={38} active={on} prefix="+" suffix="%" /></p><span>Retention</span></div>
        {[0, 1, 2].map((i) => <div key={i} className="il-row il-row--sk" style={{ top: 160 + i * 30 }}><span /><b /><b /></div>)}
      </div>
      <span className="il-pill il-pill--plain" style={{ left: 0, top: 246 }}>iOS · Android · Cross-platform</span>
    </Scale>
  );
}

function AI({ on }: { on: boolean }) {
  return (
    <Scale active={on}>
      <div className="il-orbits">
        <span className="o1" /><span className="o2" /><span className="o3" />
        <i className="p p1" /><i className="p p2" /><i className="p p3" />
      </div>
      <div className="il-core" style={{ top: 108 }}><svg viewBox="0 0 24 24" width="28" height="28"><path fill="#fff" d="M12 2c.6 4.6 2.4 7.4 7 8-4.6.6-6.4 3.4-7 8-.6-4.6-2.4-7.4-7-8 4.6-.6 6.4-3.4 7-8z" /></svg></div>
      <div className="g il-chat" style={{ left: 40, top: 30, width: 222, height: 48 }}><span className="il-av" /><p className="il-t1">Summarize this week’s tickets</p><p className="il-t2">You · 9:41</p></div>
      <span className="il-pill il-pill--violet" style={{ left: 326, top: 30 }}>RAG · Agents · Automations</span>
      <div className="g il-asst" style={{ left: 270, top: 178, width: 216, height: 90 }}>
        <span className="il-spark">✦</span><p className="il-t1">Assistant</p><span className="il-pill il-pill--cyan il-pill--sm">Streaming</span>
        <i className="l1" /><i className="l2" /><i className="l3" />
      </div>
      <span className="il-pill il-pill--cyan" style={{ left: 40, top: 232 }}>Connected to your data</span>
    </Scale>
  );
}

function Enterprise({ on }: { on: boolean }) {
  const rows: [string, string, string, string, number][] = [
    ['Vendor payout', 'Finance · #1042', 'Approved', '$12,400', 1], ['Laptop refresh', 'IT · #1043', 'Pending', '$8,960', 0],
    ['Travel budget', 'Sales · #1044', 'In review', '$3,150', 1], ['SaaS licenses', 'Ops · #1045', 'Approved', '$2,480', 0],
  ];
  return (
    <Scale active={on}>
      <div className="g il-table" style={{ left: 30, top: 6, width: 340, height: 290 }}>
        <p className="il-t1 il-th">Approvals</p><span className="il-pill" style={{ right: 16, top: 14 }}>This week</span>
        <div className="il-thead"><span>Request</span><span>Status</span><span>Amount</span></div>
        <div className="il-tbody">
        {rows.map(([n, s, st, a, c], i) => (
          <div key={n} className="il-tr" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
            <span className={'il-dot' + (c ? ' c' : '')} /><p>{n}<small>{s}</small></p>
            <span className={'il-st il-st--' + st.split(' ')[0].toLowerCase()}>{st}</span><em>{a}</em>
          </div>
        ))}
        </div>
      </div>
      <div className="g il-cap" style={{ left: 386, top: 18, width: 158, height: 140 }}>
        <p className="il-t2">Capacity</p>
        <svg viewBox="0 0 100 100" width="84" height="84"><circle cx="50" cy="50" r="38" className="il-ring-bg" /><circle cx="50" cy="50" r="38" className="il-ring" pathLength={100} /></svg>
        <p className="il-ring-v"><Count to={72} active={on} suffix="%" /></p>
      </div>
      <div className="g il-thru" style={{ left: 386, top: 170, width: 158, height: 118 }}>
        <p className="il-t2">Throughput</p><p className="il-mid">1.2k / day</p>
        <span className="il-minibars il-minibars--lg">{[14, 18, 12, 26, 20, 32, 28, 36].map((h, i) => <i key={i} style={{ height: h, animationDelay: `${i * 0.06}s` }} />)}</span>
      </div>
    </Scale>
  );
}

function Api({ on }: { on: boolean }) {
  const nodes = [['CRM', 36, 36], ['Payments', 346, 36], ['Analytics', 36, 222], ['Mobile app', 346, 222]] as const;
  return (
    <Scale active={on}>
      <svg className="il-wires" viewBox="0 0 560 300" width="560" height="300">
        {[['M140 58 C190 58 200 110 236 128'], ['M346 58 C300 58 296 110 262 128'], ['M140 244 C190 244 200 186 236 172'], ['M346 244 C300 244 296 186 262 172']].map(([d], i) => (
          <g key={i}><path d={d} className="il-wire" /><circle r="3.5" className="il-packet"><animateMotion dur={`${1.8 + i * 0.3}s`} repeatCount="indefinite" path={d} keyPoints={i % 2 ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" /></circle></g>
        ))}
        <path d="M249 30 V106" className="il-wire il-wire--dash" />
      </svg>
      <span className="il-legacy">Legacy system</span>
      <div className="il-hub">{'{ }'}</div>
      {nodes.map(([n, x, y]) => <div key={n} className="g il-node" style={{ left: x, top: y }}><span className="il-orb il-orb--sm" />{n}</div>)}
      <span className="il-pill il-pill--cyan" style={{ left: 200, top: 268 }}>200 OK · <Count to={84} active={on} /> ms</span>
    </Scale>
  );
}

const MAP: Record<string, (p: { on: boolean }) => React.ReactElement> = { saas: Saas, web: Web, mobile: Mobile, ai: AI, enterprise: Enterprise, api: Api };
export default function Illustration({ kind, on }: { kind: string; on: boolean }) {
  const C = MAP[kind];
  return <C on={on} />;
}
