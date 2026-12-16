import {
  Award,
  BarChart3,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Film,
  Globe,
  Globe2,
  Layers,
  Lock,
  Megaphone,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Globe2,
  Code2,
  Palette,
  Megaphone,
  Film,
  TrendingUp,
  ShieldCheck,
  Compass,
  Layers,
  Lock,
  Sparkles,
  Rocket,
  BarChart3,
  Cpu,
  Zap,
  Award,
  CheckCircle2,
};

export default function ServiceIcon({ name = 'Code2', className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} />;
}

