import { useMemo, useState } from "react";

import { useWork } from "@/context/useWork";
import { filterWorkItems } from "@/utils/filterHelpers";
import { getDaysUntilDue } from "@/utils/dateHelpers";

import type { WorkItem, WorkStatus, WorkPriority } from "@/types/work.types";

export type DueFilter = "all" | "overdue" | "today" | "next7" | "attention";

export type PriorityFilter = WorkPriority | "high_and_urgent" | "";

export interface WorkFiltersState {
  search: string;
  client: string;
  brand: string;
  status: WorkStatus | "";
  priority: PriorityFilter;
  owner: string;
  due: DueFilter;
}

const initialFilters: WorkFiltersState = {
  search: "",
  client: "",
  brand: "",
  status: "",
  priority: "",
  owner: "",
  due: "all",
};

const priorityOrder: Record<WorkPriority, number> = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3,
};

const useWorkFilters = (sourceItems?: WorkItem[]) => {
  const { workItems, today } = useWork();

  const [filters, setFilters] = useState<WorkFiltersState>(initialFilters);

  const items = sourceItems ?? workItems;

  const filteredItems = useMemo(() => {
    const basicFilteredItems = filterWorkItems(items, filters);

    return basicFilteredItems
      .filter((item) => {
        if (filters.priority === "high_and_urgent" && item.status === "done") {
          return false;
        }

        const daysUntilDue = getDaysUntilDue(item.due, today);

        const isOpen = item.status !== "done";

        switch (filters.due) {
          case "overdue":
            return isOpen && daysUntilDue < 0;

          case "today":
            return isOpen && daysUntilDue === 0;

          case "next7":
            return isOpen && daysUntilDue >= 0 && daysUntilDue <= 7;

          case "attention":
            return isOpen && daysUntilDue <= 7;

          default:
            return true;
        }
      })
      .sort((a, b) => {
        const priorityDifference =
          priorityOrder[a.priority] - priorityOrder[b.priority];

        if (priorityDifference !== 0) {
          return priorityDifference;
        }

        return getDaysUntilDue(a.due, today) - getDaysUntilDue(b.due, today);
      });
  }, [items, filters, today]);

  const updateFilter = <K extends keyof WorkFiltersState>(
    key: K,
    value: WorkFiltersState[K],
  ) => {
    setFilters((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const activeFilterCount = Object.entries(filters).filter(([key, value]) =>
    key === "due" ? value !== "all" : value !== "",
  ).length;

  return {
    filters,
    filteredItems,
    updateFilter,
    clearFilters,
    activeFilterCount,
  };
};

export default useWorkFilters;
