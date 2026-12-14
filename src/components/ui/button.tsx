import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono-ui text-xs font-medium uppercase tracking-wider transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:opacity-85 active:scale-[0.97]",
        accent:
          "bg-accent text-accent-foreground hover:opacity-85 active:scale-[0.97]",
        outline:
          "border border-foreground bg-transparent hover:bg-foreground hover:text-background active:scale-[0.97]",
        ghost: "hover:bg-surface-2 active:scale-[0.97]",
        link: "rounded-none text-foreground underline-offset-4 hover:underline",
        destructive:
          "bg-danger text-white hover:opacity-90 active:scale-[0.97]",
      },
      size: {
        default: "h-12 px-7 py-2 has-[>svg]:px-6",
        sm: "h-9 px-5 text-[11px] has-[>svg]:px-4",
        lg: "h-14 px-9 text-sm has-[>svg]:px-7",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
