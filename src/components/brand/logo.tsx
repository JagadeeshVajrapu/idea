import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  showTagline?: boolean;
  variant?: "light" | "dark";
  className?: string;
}

const sizes = {
  sm: { icon: "h-9 w-9", text: "text-[15px]", sub: "text-[10px]" },
  md: { icon: "h-10 w-10", text: "text-lg", sub: "text-xs" },
  lg: { icon: "h-12 w-12", text: "text-xl", sub: "text-xs" },
};

export function Logo({
  size = "md",
  showText = true,
  showTagline = false,
  variant = "dark",
  className,
}: LogoProps) {
  const s = sizes[size];
  const textColor = variant === "light" ? "text-white" : "text-[#0F172A]";
  const subColor = variant === "light" ? "text-white/60" : "text-[#64748B]";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className={cn(s.icon, "relative rounded-xl gradient-primary flex items-center justify-center shadow-md shrink-0")}>
        <svg viewBox="0 0 32 32" fill="none" className="h-[55%] w-[55%]" aria-hidden>
          <path d="M16 4L26 9V17C26 23 21 27 16 28C11 27 6 23 6 17V9L16 4Z" fill="white" fillOpacity="0.9" />
          <path d="M16 10L21 13V18C21 21 18.5 23 16 23.5C13.5 23 11 21 11 18V13L16 10Z" fill="#C5A572" />
          <circle cx="16" cy="17" r="2" fill="white" />
        </svg>
      </div>
      {showText && (
        <div className="leading-tight">
          <span className={cn(s.text, "font-bold tracking-tight", textColor)}>{BRAND.name}</span>
          {showTagline && (
            <span className={cn(s.sub, "block font-medium", subColor)}>{BRAND.tagline}</span>
          )}
        </div>
      )}
    </div>
  );
}
