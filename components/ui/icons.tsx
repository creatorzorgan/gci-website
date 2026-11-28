import {
  Ban,
  BadgeCheck,
  Building2,
  Cpu,
  Dna,
  Droplets,
  Factory,
  FlaskConical,
  Gauge,
  Globe2,
  Handshake,
  HardHat,
  HeartPulse,
  Landmark,
  Leaf,
  Link2,
  Lock,
  Megaphone,
  Microscope,
  Mountain,
  Orbit,
  Recycle,
  Scale,
  ShieldCheck,
  Sprout,
  Thermometer,
  TrainFront,
  Trees,
  Wallet,
  Waves,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** One fixed icon per council, by council key (content/briefing.ts). */
export const COUNCIL_ICON: Record<string, LucideIcon> = {
  materials: Building2,
  compute: Cpu,
  resilience: ShieldCheck,
  bio: Dna,
  energy: Zap,
  trade: Globe2,
};

/** Seven promises, in order. */
export const PROMISE_ICON: LucideIcon[] = [HardHat, HeartPulse, Lock, Orbit, Scale, Link2, Sprout];

/** Three jobs in "What we do", in order. */
export const JOB_ICON: LucideIcon[] = [Microscope, Trees, Factory];

/** "The old model" and "The GCI model" lines, in order. */
export const OLD_ICON: LucideIcon[] = [Megaphone, Handshake, Ban];
export const GCI_ICON: LucideIcon[] = [Factory, Building2, Cpu, ShieldCheck, Zap, TrainFront, Leaf, Wallet];

/** Restoring nature: sensor groups, clean-up products, and the six check points. */
export const SENSOR_ICON: LucideIcon[] = [Droplets, Wind, Mountain];
export const PRODUCT_ICON: LucideIcon[] = [Waves, FlaskConical, Recycle, Leaf];
export const CHECK_ICON: LucideIcon[] = [Gauge, Ban, Wallet, Link2, Thermometer, Recycle];
export const FLOW_ICON = { sensor: Gauge, verified: BadgeCheck, gate: Landmark, stopped: ShieldCheck };

/** Gold line icon at a consistent weight. */
export function GoldIcon({ icon: Icon, size = 22, className = "" }: { icon: LucideIcon; size?: number; className?: string }) {
  return <Icon aria-hidden size={size} strokeWidth={1.4} className={`shrink-0 text-gold-ink ${className}`} />;
}
