import workData from "@/data/work-items.json";
import directoryData from "@/data/people-and-clients.json";

import type { WorkItem, WorkPageType } from "@/types/work.types";
import type { Client } from "@/types/client.types";
import type { Person } from "@/types/people.types";

// Main data
export const workItems: WorkItem[] = workData.items as unknown as WorkItem[];
export const referenceDate: string = workData.today;

export const clients: Client[] = directoryData.clients;
export const people: Person[] = directoryData.people;

// Get work according to production page
export const getWorkByPage = (page: WorkPageType): WorkItem[] => {
  switch (page) {
    case "shoots":
      return workItems.filter((item) => item.type === "Shoot Prep");

    case "post":
      return workItems.filter(
        (item) => item.type !== "Shoot Prep" && item.type !== "Final Delivery",
      );

    case "deliveries":
      return workItems.filter((item) => item.type === "Final Delivery");

    default:
      return workItems;
  }
};

// Get work for a specific client
export const getClientWork = (clientName: string): WorkItem[] => {
  return workItems.filter((item) => item.client === clientName);
};

// Get brands for a specific client
export const getClientBrands = (clientName: string): string[] => {
  return clients.find((client) => client.name === clientName)?.brands ?? [];
};

