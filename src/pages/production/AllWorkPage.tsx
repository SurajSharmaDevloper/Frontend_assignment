import Heading from "@/components/common/Heading/Heading";
import "@/pages/production/production.css";
import "@/pages/production/all-work.css";

import WorkFilters from "@/components/work/WorkFilters/WorkFilters";
import WorkAlerts from "@/components/work/WorkAlerts/WorkAlerts";
import WorkTable from "@/components/work/WorkTable/WorkTable";

import useWorkFilters from "@/hooks/useWorkFilters";
import { useWork } from "@/context/useWork";
import { FunnelSimple } from "@phosphor-icons/react";

const AllWorkPage = () => {
  const { workItems, today } = useWork();
  const clientCount = new Set(workItems.map((item) => item.client)).size;

  const {
    filters,
    filteredItems,
    updateFilter,
    clearFilters,
    activeFilterCount,
  } = useWorkFilters();

  const showHighPriority = () => {
    updateFilter("priority", "high_and_urgent");
    updateFilter("due", "all");
    updateFilter("status", "");
  };

  const showDeadlineAttention = () => {
    updateFilter("due", "attention");
    updateFilter("priority", "");
    updateFilter("status", "");
  };

  const showBlockedWork = () => {
    updateFilter("status", "blocked");
    updateFilter("priority", "");
    updateFilter("due", "all");
  };

  return (
    <div className="production-page all-work-page">
      <div className="all-work-eyebrow">PRODUCTION</div>
      <Heading
        title="All Work"
        subtitle={`${workItems.length} work items across ${clientCount} clients`}
        level={1}
      />

      <WorkAlerts
        onPriorityClick={showHighPriority}
        onDueDateClick={showDeadlineAttention}
        onBlockedClick={showBlockedWork}
      />

      <details className="all-work-filters">
        <summary>
          <span className="all-work-filter-title"><FunnelSimple size={15} /> Search and filters</span>
          <span className="all-work-filter-count">
            {activeFilterCount ? `${activeFilterCount} active` : "Optional"}
          </span>
        </summary>
        <div className="all-work-filter-panel">
          <WorkFilters
            filters={filters}
            updateFilter={updateFilter}
            clearFilters={clearFilters}
            activeFilterCount={activeFilterCount}
          />
        </div>
      </details>

      <div className="work-results-header">
        <h2>All work items</h2>
        <span>
          {filteredItems.length} of {workItems.length} items
        </span>
      </div>

      <WorkTable items={filteredItems} today={today} />
    </div>
  );
};

export default AllWorkPage;
