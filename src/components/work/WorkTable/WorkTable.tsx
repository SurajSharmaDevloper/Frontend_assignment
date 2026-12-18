import { CalendarBlank, DotsThree, Users } from "@phosphor-icons/react";

import type { WorkItem } from "@/types/work.types";
import { people } from "@/utils/workHelpers";
import { formatDueDate, getDaysUntilDue } from "@/utils/dateHelpers";

import "./WorkTable.css";

interface WorkTableProps {
  items: WorkItem[];
  today: string;
  onRowClick?: (item: WorkItem) => void;
}

const statusLabels: Record<string, string> = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Completed",
};

const priorityLabels: Record<string, string> = {
  urgent: "Urgent",
  high: "High",
  normal: "Normal",
  low: "Low",
};

const WorkTable = ({ items, today, onRowClick }: WorkTableProps) => {
  const getOwner = (initials: string) =>
    people.find((person) => person.initials === initials);

  const getDueClass = (item: WorkItem) => {
    if (item.status === "done") return "due-completed";

    const days = getDaysUntilDue(item.due, today);

    if (days < 0) return "due-overdue";
    if (days === 0) return "due-today";
    if (days <= 7) return "due-soon";

    return "due-normal";
  };

  return (
    <div className="work-table-wrapper">
      <div className="work-table-scroll">
        <table className="work-table">
          <thead>
            <tr>
              <th>Work item</th>
              <th>Client / Brand</th>
              <th>Type</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Owners</th>
              <th>Due date</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>

          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onRowClick?.(item)}
                  className={onRowClick ? "work-table-clickable" : ""}
                >
                  <td>
                    <div className="work-title-cell">
                      <span className="work-id">{item.id}</span>
                      <span className="work-title">{item.title}</span>
                    </div>
                  </td>

                  <td>
                    <div className="work-client-cell">
                      <span className="work-client">{item.client}</span>
                      <span className="work-brand">{item.brand}</span>
                    </div>
                  </td>

                  <td>
                    <span className="work-type">{item.type}</span>
                  </td>

                  <td>
                    <span className={`work-status status-${item.status}`}>
                      <span className="status-dot" />
                      {statusLabels[item.status] ?? item.status}
                    </span>
                  </td>

                  <td>
                    <span className={`work-priority priority-${item.priority}`}>
                      {priorityLabels[item.priority] ?? item.priority}
                    </span>
                  </td>

                  <td>
                    <div className="work-owners">
                      {item.owners.length > 0 ? (
                        item.owners.map((initials) => {
                          const owner = getOwner(initials);

                          return (
                            <span
                              key={initials}
                              className="owner-avatar"
                              title={owner?.name ?? initials}
                            >
                              {initials}
                            </span>
                          );
                        })
                      ) : (
                        <span className="unassigned">
                          <Users size={15} />
                          Unassigned
                        </span>
                      )}
                    </div>
                  </td>

                  <td>
                    <span className={`work-due-date ${getDueClass(item)}`}>
                      <CalendarBlank size={15} />
                      {formatDueDate(item.due, today)}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="work-row-action"
                      aria-label={`More options for ${item.title}`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <DotsThree size={20} weight="bold" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8}>
                  <div className="work-table-empty">
                    <h3>No work items found</h3>
                    <p>Try changing or clearing your filters.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="work-table-footer">
        <span>
          Showing <strong>{items.length}</strong> work items
        </span>
      </div>
    </div>
  );
};

export default WorkTable;
