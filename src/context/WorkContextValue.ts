import { createContext } from "react";
import type { WorkItem } from "@/types/work.types";

export interface WorkContextType {
  workItems: WorkItem[];
  today: string;
  addWorkItem: (item: WorkItem) => void;
  updateWorkItem: (id: string, updates: Partial<WorkItem>) => void;
  deleteWorkItem: (id: string) => void;
}

export const WorkContext = createContext<WorkContextType | undefined>(undefined);
