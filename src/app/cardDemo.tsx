import React from "react";
import {
  ExtendedCard,
  CardTitle,
  CardDescription,
} from "@/components/extended-card";

const CardDemo = () => {
  return (
    <div className="grid grid-cols-3 gap-6 container mx-auto max-w-7xl mt-12">
      <ExtendedCard tone="default" elev={0}>
        <CardTitle>Default Card</CardTitle>
        <CardDescription>This is a default card.</CardDescription>
      </ExtendedCard>

      <ExtendedCard tone="danger" elev={1}>
        <CardTitle>Danger Card</CardTitle>
        <CardDescription>This is a danger card.</CardDescription>
      </ExtendedCard>

      <ExtendedCard tone="success" elev={2}>
        <CardTitle>Success Card</CardTitle>
        <CardDescription>This is a success card.</CardDescription>
      </ExtendedCard>
      <ExtendedCard tone="warning" elev={2}>
        <CardTitle>Warning Card</CardTitle>
        <CardDescription>This is a warning card.</CardDescription>
      </ExtendedCard>
    </div>
  );
};

export default CardDemo;
