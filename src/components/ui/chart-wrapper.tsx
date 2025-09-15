import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

interface ChartWrapperProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function ChartWrapper({ title, children, className }: ChartWrapperProps) {
  return (
    <Card className={`shadow-card ${className}`}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}