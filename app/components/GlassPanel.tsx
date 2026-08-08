import { cn } from "@/app/lib/cn";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
};

/** Controlled glass surface — use sparingly per design system. */
export function GlassPanel({ children, className, dark }: GlassPanelProps) {
  return (
    <div className={cn(dark ? "glass-dark" : "glass", "rounded-2xl", className)}>
      {children}
    </div>
  );
}
