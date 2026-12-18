import type { WorkItem, WorkStatus, WorkPriority } from "@/types/work.types";

export interface WorkFilterOptions {
  search: string;
  client: string;
  brand: string;
  status: WorkStatus | "";
  priority: WorkPriority | "high_and_urgent" | "";
  owner: string;
}

export const filterWorkItems = (
  items: WorkItem[],
  filters: WorkFilterOptions,
): WorkItem[] => {
  return items.filter((item) => {
    const search = filters.search.trim().toLowerCase();

    const matchesSearch =
      !search ||
      [item.id, item.title, item.client, item.brand, item.type, ...item.owners]
        .join(" ")
        .toLowerCase()
        .includes(search);

    const matchesClient = !filters.client || item.client === filters.client;

    const matchesBrand = !filters.brand || item.brand === filters.brand;

    const matchesStatus = !filters.status || item.status === filters.status;

    const matchesPriority =
      !filters.priority ||
      (filters.priority === "high_and_urgent"
        ? item.priority === "high" || item.priority === "urgent"
        : item.priority === filters.priority);

    const matchesOwner = !filters.owner || item.owners.includes(filters.owner);

    return (
      matchesSearch &&
      matchesClient &&
      matchesBrand &&
      matchesStatus &&
      matchesPriority &&
      matchesOwner
    );
  });
};
