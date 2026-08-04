import React from "react";
import { Compass } from "lucide-react";

const LoadingSpinner = ({ fullScreen = false, label = "Loading..." }) => {
  const content = (
    <div className="flex flex-col items-center gap-3">
      <Compass className="h-9 w-9 animate-spin text-ocean-600" />
      <p className="text-sm font-medium text-slate-500 dark:text-slate-300">{label}</p>
    </div>
  );

  if (fullScreen) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-ocean-950">{content}</div>;
  }
  return <div className="flex items-center justify-center py-12">{content}</div>;
};

export default LoadingSpinner;
