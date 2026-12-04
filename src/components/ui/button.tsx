import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const navy =
  "bg-[linear-gradient(180deg,#1b3a6b,#0b2150)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_10px_22px_-14px_rgb(11_33_80/0.75)] hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_16px_28px_-14px_rgb(11_33_80/0.8)] active:translate-y-0";

// Botones CRISIL: redondeados, en minúsculas y con un brillo suave arriba, como la luz en el vidrio.
const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 motion-reduce:transform-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: navy,
        default: navy,
        outline:
          "border border-primary/20 bg-white/70 text-primary backdrop-blur hover:border-primary/60 hover:bg-white",
        light:
          "bg-white text-primary shadow-[0_10px_22px_-14px_rgb(0_0_0/0.6)] hover:-translate-y-px hover:bg-white/95",
        glass: "border border-white/45 bg-white/10 text-white backdrop-blur hover:bg-white/20",
        ghost: "bg-transparent text-foreground hover:bg-primary/5",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-6 py-3",
        sm: "h-9 px-4 text-[13px]",
        lg: "min-h-13 px-7 py-3.5 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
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
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
