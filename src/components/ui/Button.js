import { cn } from "@/lib/utils";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) {
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-terra-moss focus:ring-offset-2 active:scale-[0.98]";

  const variants = {
    primary: "bg-terra-green text-white hover:bg-terra-soil shadow-md hover:shadow-lg",
    secondary: "bg-terra-cream text-terra-soil border border-terra-sand hover:bg-terra-sand/70",
    outline: "border-2 border-terra-green text-terra-green hover:bg-terra-green/10",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4 text-lg",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}