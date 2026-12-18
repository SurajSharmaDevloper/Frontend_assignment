import { useContext } from "react";
import { WorkContext } from "@/context/WorkContextValue";
import type { WorkContextType } from "@/context/WorkContextValue";

export const useWork = (): WorkContextType => {
  const context = useContext(WorkContext);
  if (!context) throw new Error("useWork must be used inside WorkProvider");
  return context;
};
