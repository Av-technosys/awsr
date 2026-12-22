import type { ComponentProps } from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent text-center text-sm font-semibold leading-snug transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border-primary bg-transparent text-primary hover:bg-primary-light active:bg-primary-light",
        "outline-inverse": "border-white/70 bg-transparent text-white hover:bg-white/10 active:bg-white/15 focus-visible:ring-white focus-visible:ring-offset-primary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-hover",
        ghost: "text-primary hover:bg-primary-light active:bg-primary-light",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        xs: "min-h-8 gap-1 px-2.5 py-1.5 text-xs",
        sm: "min-h-10 gap-1.5 px-4 py-2",
        lg: "min-h-12 gap-2.5 px-6 py-3 text-base",
        icon: "size-11",
        "icon-xs": "size-8",
        "icon-sm": "size-10",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> &
  (
    | { asChild?: false; loading?: boolean }
    | { asChild: true; loading?: never }
  );

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  disabled,
  children,
  type,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";

  return (
    <Component
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
      type={asChild ? undefined : type ?? "button"}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={asChild ? undefined : loading || undefined}
    >
      {asChild ? children : (
        <>
          {loading && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
          {children}
        </>
      )}
    </Component>
  );
}

function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link {...props} />
    </Button>
  );
}

export { Button, ButtonLink, buttonVariants };
export type { ButtonProps };
