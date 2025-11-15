import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  "text-[#1F2128] flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm overflow-wrap font-medium font-fira-sans transition-all disabled:pointer-events-none disabled:bg-slate-500 disabled:text-slate-400 [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:cursor-pointer",
  {
    variants: {
        variant: {
            default:
                "bg-[#FFCE22] hover:bg-[#FFD84D] hover:text-[#1F2100]",
            variant2:
                "bg-[#FFD84D] hover:bg-[#FFCE22] hover:text-[#1F2100]",
            variant3:
                "bg-[#FFCE22] hover:bg-[#FFD84D] hover:text-[#1F2100]",
        },
        size: {
            default: "w-[340px] h-[40px] text-lg",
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
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    }) {
    const Comp = "button";

    return (
        <Comp
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
  );
}

export { Button, buttonVariants };
