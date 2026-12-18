import { useMemo, useState, type ReactNode } from "react";

import {
  workItems as initialWorkItems,
  referenceDate,
} from "@/utils/workHelpers";

import type { WorkItem } from "@/types/work.types";
import { WorkContext } from "@/context/WorkContextValue";

interface WorkProviderProps {
  children: ReactNode;
}

export const WorkProvider = ({ children }: WorkProviderProps) => {
  const [workItems, setWorkItems] = useState<WorkItem[]>(initialWorkItems);

  const addWorkItem = (item: WorkItem) => {
    setWorkItems((current) => [item, ...current]);
  };

  const updateWorkItem = (id: string, updates: Partial<WorkItem>) => {
    setWorkItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  };

  const deleteWorkItem = (id: string) => {
    setWorkItems((current) => current.filter((item) => item.id !== id));
  };

  const value = useMemo(
    () => ({
      workItems,
      today: referenceDate,
      addWorkItem,
      updateWorkItem,
      deleteWorkItem,
    }),
    [workItems],
  );

  return <WorkContext.Provider value={value}>{children}</WorkContext.Provider>;
};

