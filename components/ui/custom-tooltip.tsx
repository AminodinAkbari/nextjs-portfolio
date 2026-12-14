import React from "react";

import { Icons } from "@/components/common/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CustomTooltipProps {
  children: React.ReactNode;
  text: string;
  icon?: React.ComponentType<{ className?: string }>;
  textDir?: "ltr" | "rtl" | "auto";
}

export default function CustomTooltip({
  children,
  text,
  icon,
  textDir = "auto",
}: CustomTooltipProps) {
  const IconComponent = icon ? icon : Icons.infoMark;
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent className="flex text-muted-foreground items-center">
          <IconComponent className="w-4 h-4 me-2 shrink-0" />
          <span dir={textDir}>{text}</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
