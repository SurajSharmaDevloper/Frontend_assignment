import SearchBar from "@/components/common/SearchBar/SearchBar";
import CustomSelect from "@/components/common/CustomSelect/CustomSelect";
import { clients, people } from "@/utils/workHelpers";
import "./WorkFilters.css";
import type { WorkFiltersState } from "@/hooks/useWorkFilters";

interface WorkFiltersProps {
  filters: WorkFiltersState;
  updateFilter: <K extends keyof WorkFiltersState>(
    key: K,
    value: WorkFiltersState[K],
  ) => void;
  clearFilters: () => void;
  activeFilterCount: number;
}

const WorkFilters = ({
  filters,
  updateFilter,
  clearFilters,
  activeFilterCount,
}: WorkFiltersProps) => {
  const availableBrands = filters.client
    ? (clients.find((client) => client.name === filters.client)?.brands ?? [])
    : [...new Set(clients.flatMap((client) => client.brands))];

  const handleClientChange = (value: string) => {
    updateFilter("client", value);
    updateFilter("brand", "");
  };

  const select = (
    value: string,
    onChange: (value: string) => void,
    label: string,
    values: string[],
  ) => (
    <CustomSelect
      aria-label={label}
      value={value}
      onChange={onChange}
      options={values.map((item) => {
        const [optionValue, optionLabel] = item.split("|");
        return {
          value: optionValue,
          label: optionLabel ?? optionValue,
        };
      })}
    />
  );

  return (
    <div className="work-filters">
      <div className="work-filters-search">
        <SearchBar
          value={filters.search}
          onChange={(value) => updateFilter("search", value)}
          placeholder="Search work..."
        />
      </div>

      <div className="work-filters-controls">
        {select(filters.client, handleClientChange, "Filter by client", [
          "|All clients",
          ...clients.map((client) => `${client.name}|${client.name}`),
        ])}

        {select(
          filters.brand,
          (value) => updateFilter("brand", value),
          "Filter by brand",
          [
            "|All brands",
            ...availableBrands.map((brand) => `${brand}|${brand}`),
          ],
        )}

        {select(
          filters.status,
          (value) =>
            updateFilter("status", value as WorkFiltersState["status"]),
          "Filter by status",
          [
            "|All statuses",
            "todo|To do",
            "in_progress|In progress",
            "client_review|Client review",
            "blocked|Blocked",
            "done|Done",
          ],
        )}

        {select(
          filters.priority,
          (value) =>
            updateFilter("priority", value as WorkFiltersState["priority"]),
          "Filter by priority",
          [
            "|All priorities",
            "urgent|Urgent",
            "high|High",
            "normal|Normal",
            "low|Low",
          ],
        )}

        {select(
          filters.owner,
          (value) => updateFilter("owner", value),
          "Filter by owner",
          [
            "|All owners",
            ...people.map((person) => `${person.initials}|${person.name}`),
          ],
        )}

        {select(
          filters.due,
          (value) => updateFilter("due", value as WorkFiltersState["due"]),
          "Filter by due date",
          [
            "all|Any due date",
            "overdue|Overdue",
            "today|Due today",
            "next7|Next 7 days",
          ],
        )}
      </div>

      <button
        type="button"
        className="work-filters-clear"
        onClick={clearFilters}
        disabled={activeFilterCount === 0}
      >
        Clear Filters
        {activeFilterCount > 0 && <span>{activeFilterCount}</span>}
      </button>
    </div>
  );
};

export default WorkFilters;
