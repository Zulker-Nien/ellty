"use client"
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useState } from "react";

const checkboxVariants = cva(
  "flex items-center justify-center rounded-md border-2 border-[#E2E4E9] bg-white transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-6 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:cursor-pointer shrink-0",
  {
    variants: {
      variant: {
        default:
          "data-[state=checked]:bg-[#FFFFFF] data-[state=checked]:border-[#FFCE22] data-[state=checked]:text-[#1F2128] hover:border-[#FFD84D]",
        variant2:
          "data-[state=checked]:bg-[#FFD84D] data-[state=checked]:border-[#FFD84D] data-[state=checked]:text-[#1F2100]",
        variant3:
          "data-[state=checked]:bg-[#FFCE22] data-[state=checked]:border-[#FFCE22] data-[state=checked]:text-[#1F2100]",
        variant4:
          "rounded-md border-[#5087F8] hover:bg-[#2563EB] data-[state=checked]:bg-[#3B82F6] data-[state=checked]:border-[#3B82F6] data-[state=checked]:text-white hover:border-[#2563EB]",
        variant5:
          "rounded-md border-[#3B82F6] data-[state=checked]:bg-[#3B82F6] data-[state=checked]:border-[#3B82F6] data-[state=checked]:text-white hover:bg-[#2469F6]",
        variant6:
          "data-[state=checked]:bg-white data-[state=checked]:border-[#1F2128] data-[state=checked]:text-[#1F2128] hover:border-[#1F2128]",
        variant7:
          "data-[state=checked]:bg-white data-[state=checked]:border-[#6B7280] data-[state=checked]:text-[#6B7280] hover:border-[#6B7280]",
      },
      size: {
        default: "h-[40px] w-[40px]",
        lg: "h-[48px] w-[48px]",
        sm: "h-[32px] w-[32px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface CheckboxProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof checkboxVariants> {
  asChild?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const Checkbox = React.forwardRef<HTMLDivElement, CheckboxProps>(
  ({
    className,
    variant,
    size,
    asChild = false,
    checked: controlledChecked,
    defaultChecked = false,
    onCheckedChange,
    ...props
  }, ref) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);

    const isChecked = controlledChecked ?? internalChecked;

    const handleToggle = () => {
      const newChecked = !isChecked;
      if (controlledChecked === undefined) {
        setInternalChecked(newChecked);
      }
      onCheckedChange?.(newChecked);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleToggle();
      }
    };

    const Comp = "div";

    return (
      <Comp
        ref={ref}
        role="checkbox"
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        data-slot="checkbox"
        tabIndex={0}
        className={cn(checkboxVariants({ variant, size, className }))}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        {...props}
      >
        <svg
          className={cn(
            "size-6 stroke-current stroke-[4px] transition-all duration-200",
            isChecked ? "opacity-100 scale-100" : "opacity-0 scale-90"
          )}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </Comp>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox, checkboxVariants };