import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-heading text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-brand-crimson to-brand-neon px-8 py-3 text-brand-text-primary shadow-[0_0_24px_rgba(255,61,127,0.35)] hover:shadow-[0_0_36px_rgba(255,61,127,0.6)] transition-shadow",
        outline:
          "border border-brand-neon/60 px-8 py-3 text-brand-neon hover:bg-brand-neon/10 hover:shadow-[0_0_24px_rgba(255,61,127,0.35)]",
        ghost: "text-brand-text-body hover:text-brand-text-primary",
        cta: "bg-gradient-to-r from-brand-crimson to-brand-neon px-8 py-3 text-brand-text-primary shadow-[0_0_24px_rgba(255,61,127,0.35)] hover:shadow-[0_0_36px_rgba(255,61,127,0.6)] transition-shadow",
        secondary:
          "border border-white/25 bg-white/[0.03] px-8 py-3 text-brand-text-primary backdrop-blur hover:border-white/60 hover:bg-white/10",
      },
      size: {
        default: "px-8 py-3",
        sm: "px-5 py-2.5 text-xs",
        lg: "px-10 py-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
