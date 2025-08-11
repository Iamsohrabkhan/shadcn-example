"use client";
import React, { createContext, useContext } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle as BaseTitle,
  CardAction,
  CardDescription as BaseDescription,
  CardContent,
} from "@/components/ui/card";

const cardVariants = cva(
  "flex flex-col gap-6 rounded-xl border-4 p-6 transition-all",
  {
    variants: {
      tone: {
        default: "bg-card text-card-foreground border-border",
        success: "bg-success text-success-foreground border-success-border",
        warning: "bg-warning text-warning-foreground border-warning-border",
        danger: "bg-danger text-danger-foreground border-danger-border",
      },
      elev: {
        0: "shadow-none",
        1: "shadow-lg",
        2: "shadow-xl",
        3: "shadow-2xl",
      },
    },
    defaultVariants: {
      tone: "default",
      elev: 0,
    },
  }
);

type CardVariantProps = VariantProps<typeof cardVariants>;

const CardVariantContext = createContext<{ tone?: CardVariantProps["tone"] }>(
  {}
);

export const useCardVariant = () => useContext(CardVariantContext);

interface ExtendedCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    CardVariantProps {}

const ExtendedCard = ({
  tone,
  elev,
  className,
  children,
  ...props
}: ExtendedCardProps) => {
  return (
    <CardVariantContext.Provider value={{ tone }}>
      <Card className={cn(cardVariants({ tone, elev, className }))} {...props}>
        {children}
      </Card>
    </CardVariantContext.Provider>
  );
};
const CardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const { tone } = useCardVariant();
  return (
    <BaseDescription
      className={cn(
        "text-sm",
        tone === "warning" && "text-warning-foreground",
        tone === "success" && "text-success-foreground",
        tone === "danger" && "text-danger-foreground",
        tone === "default" && "text-muted-foreground",
        className
      )}
      {...props}
    />
  );
};

const CardTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const { tone } = useCardVariant();
  return (
    <BaseTitle
      className={cn(
        "text-lg",
        tone === "warning" && "text-warning-foreground",
        tone === "success" && "text-success-foreground",
        tone === "danger" && "text-danger-foreground",
        tone === "default" && "text-muted-foreground",
        className
      )}
      {...props}
    />
  );
};

export {
  ExtendedCard,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
