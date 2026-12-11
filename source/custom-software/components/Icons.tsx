import { SI } from '@/lib/tech-icons';
import {
  Layers, LayoutDashboard, Smartphone, Sparkles, Building2, Workflow, Globe, MonitorSmartphone, Database, Cloud,
  BrainCircuit, Bell, CreditCard, RefreshCw, Braces, ShoppingCart, Smile, Rocket, CalendarDays, Star, ArrowRight,
  ArrowLeft, ArrowUpRight, Phone, Mail, Plus, Minus, X, Check, Clock, ChevronDown, ChevronLeft, ChevronRight, Globe2,
} from 'lucide-react';
import type { Tech } from '@/lib/data';

const MAP = {
  saas: Layers, web: LayoutDashboard, mobile: Smartphone, ai: Sparkles, enterprise: Building2, api: Workflow,
  smartphone: Smartphone, globe: Globe, devices: MonitorSmartphone, database: Database, cloud: Cloud, brain: BrainCircuit,
  bell: Bell, card: CreditCard, refresh: RefreshCw, cart: ShoppingCart, sparkles: Sparkles,
  smile: Smile, rocket: Rocket, calendar: CalendarDays, star: Star, arrow: ArrowRight, arrowL: ArrowLeft, arrowUR: ArrowUpRight,
  phone: Phone, mail: Mail, plus: Plus, minus: Minus, x: X, check: Check, clock: Clock, down: ChevronDown,
  left: ChevronLeft, right: ChevronRight, tz: Globe2, braces: Braces,
} as const;
export type IconName = keyof typeof MAP | 'api';

export function Icon({ name, size = 20, stroke = 1.75, className }: { name: IconName; size?: number; stroke?: number; className?: string }) {
  const C = name === 'api' ? Braces : MAP[name as keyof typeof MAP];
  return <C size={size} strokeWidth={stroke} className={className} aria-hidden />;
}

// Brand colours that would vanish on a dark chip are lifted to white.
function readable(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return l < 90 ? '#F2F2F2' : hex;
}

export function TechIcon({ t, size = 18 }: { t: Tech; size?: number }) {
  if (t.si) {
    const ic = SI[t.si];
    if (ic) {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill={readable(t.color || '#' + ic.hex)}>
          <path d={ic.path} />
        </svg>
      );
    }
  }
  return (
    <span style={{ color: t.color || '#9FC2FF', display: 'inline-flex' }}>
      <Icon name={(t.icon as IconName) || 'braces'} size={size} />
    </span>
  );
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="15" height="15" aria-hidden><path fill="currentColor" d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" /></svg>
      ))}
    </span>
  );
}

export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={'eyebrow' + (light ? ' eyebrow--light' : '')}>
      <svg viewBox="0 0 12 14" width="11" height="13" aria-hidden><path d="M12 0v14H0z" fill="url(#eg)" /><defs><linearGradient id="eg" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#4D71FB" /><stop offset="1" stopColor="#8565FC" /></linearGradient></defs></svg>
      {children}
    </p>
  );
}
