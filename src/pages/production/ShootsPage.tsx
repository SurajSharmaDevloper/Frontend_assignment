import { useMemo } from "react";

import Heading from "@/components/common/Heading/Heading";
import WorkFilters from "@/components/work/WorkFilters/WorkFilters";
import WorkTable from "@/components/work/WorkTable/WorkTable";

import useWorkFilters from "@/hooks/useWorkFilters";
import { useWork } from "@/context/useWork";
import { getWorkByPage } from "@/utils/workHelpers";
import StatCard from "@/components/common/StatCard/StatCard";
import { Camera, CirclesThreePlus, WarningCircle, CheckCircle } from "@phosphor-icons/react";

import "./production.css";

const ShootsPage = () => {
  const { today } = useWork();

  // Only shoot preparation items
  const shootItems = useMemo(() => getWorkByPage("shoots"), []);

  // Reuse the existing filtering system
  const {
    filters,
    filteredItems,
    updateFilter,
    clearFilters,
    activeFilterCount,
  } = useWorkFilters();

  // Restrict filtered results to shoots
  const shoots = useMemo(() => {
    const shootIds = new Set(shootItems.map((item) => item.id));

    return filteredItems.filter((item) => shootIds.has(item.id));
  }, [filteredItems, shootItems]);

  // Summary statistics
  const summary = useMemo(
    () => ({
      total: shootItems.length,
      inProgress: shootItems.filter((item) => item.status === "in_progress")
        .length,
      blocked: shootItems.filter((item) => item.status === "blocked").length,
      completed: shootItems.filter((item) => item.status === "done").length,
    }),
    [shootItems],
  );

  const summaryCards = [
    {
      label: "Total shoots",
      value: summary.total,
      color: "indigo",
      progress: undefined,
    },
    {
      label: "In progress",
      value: summary.inProgress,
      color: "blue",
      progress: summary.total ? (summary.inProgress / summary.total) * 100 : 0,
    },
    {
      label: "Blocked",
      value: summary.blocked,
      color: "coral",
      progress: summary.total ? (summary.blocked / summary.total) * 100 : 0,
    },
    {
      label: "Completed",
      value: summary.completed,
      color: "teal",
      progress: summary.total ? (summary.completed / summary.total) * 100 : 0,
    },
  ];

  return (
    <div className="production-page shoots-page">
      <Heading
        title="Shoots"
        subtitle="Manage shoot preparation and production activities."
        level={1}
      />

      {/* Summary */}
      <section className="dashboard-stat-grid">
        {summaryCards.map((card, index) => (
          <StatCard key={card.label} label={card.label} value={card.value} tone={card.color as "indigo" | "blue" | "coral" | "teal"} icon={[<Camera size={19} />, <CirclesThreePlus size={19} />, <WarningCircle size={19} />, <CheckCircle size={19} />][index]} progress={card.progress} />
        ))}
      </section>

      {/* Filters */}
      <WorkFilters
        filters={filters}
        updateFilter={updateFilter}
        clearFilters={clearFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Results heading */}
      <div className="work-results-header">
        <h2>Shoot preparation</h2>
        <span>
          {shoots.length} of {shootItems.length} shoots
        </span>
      </div>

      {/* Work table */}
      <WorkTable items={shoots} today={today} />
    </div>
  );
};

export default ShootsPage;
