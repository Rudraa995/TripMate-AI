import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-[#142B50] text-white shadow-sm hover:bg-[#0f2140] hover:shadow-md",
        secondary: "bg-[#2563EB] text-white shadow-sm hover:bg-[#1d4ed8] hover:shadow-md",
        accent: "bg-[#FFB938] text-[#142B50] shadow-sm hover:bg-[#f5a623] hover:shadow-md",
        ghost: "bg-transparent text-[#142B50] hover:bg-[#F5F7FC]",
        danger: "bg-red-500 text-white shadow-sm hover:bg-red-600 hover:shadow-md",
        outline: "border border-gray-200 bg-white text-[#142B50] shadow-sm hover:border-[#2563EB] hover:text-[#2563EB]",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-11 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;
export { Button, buttonVariants };
