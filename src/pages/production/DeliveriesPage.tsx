import { useMemo } from "react";

import Heading from "@/components/common/Heading/Heading";
import WorkFilters from "@/components/work/WorkFilters/WorkFilters";
import WorkTable from "@/components/work/WorkTable/WorkTable";

import useWorkFilters from "@/hooks/useWorkFilters";
import { useWork } from "@/context/useWork";
import { getWorkByPage } from "@/utils/workHelpers";
import StatCard from "@/components/common/StatCard/StatCard";
import { Package, CirclesThreePlus, Clock, CheckCircle } from "@phosphor-icons/react";

import "./production.css";

const DeliveriesPage = () => {
  const { today } = useWork();

  // Get final delivery items
  const deliveryItems = useMemo(() => getWorkByPage("deliveries"), []);

  // Reuse existing filters
  const {
    filters,
    filteredItems,
    updateFilter,
    clearFilters,
    activeFilterCount,
  } = useWorkFilters();

  // Keep only delivery items
  const deliveries = useMemo(() => {
    const deliveryIds = new Set(deliveryItems.map((item) => item.id));

    return filteredItems.filter((item) => deliveryIds.has(item.id));
  }, [filteredItems, deliveryItems]);

  // Summary statistics
  const summary = useMemo(
    () => ({
      total: deliveryItems.length,
      inProgress: deliveryItems.filter((item) => item.status === "in_progress")
        .length,
      inReview: deliveryItems.filter((item) => item.status === "client_review")
        .length,
      completed: deliveryItems.filter((item) => item.status === "done").length,
    }),
    [deliveryItems],
  );

  const summaryCards = [
    {
      label: "Total deliveries",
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
      label: "Awaiting approval",
      value: summary.inReview,
      color: "amber",
      progress: summary.total ? (summary.inReview / summary.total) * 100 : 0,
    },
    {
      label: "Delivered",
      value: summary.completed,
      color: "teal",
      progress: summary.total ? (summary.completed / summary.total) * 100 : 0,
    },
  ];

  return (
    <div className="production-page deliveries-page">
      <Heading
        title="Deliveries"
        subtitle="Monitor final assets, client approvals and delivery status."
        level={1}
      />

      {/* Summary cards */}
      <section className="dashboard-stat-grid">
        {summaryCards.map((card, index) => (
          <StatCard key={card.label} label={card.label} value={card.value} tone={card.color as "indigo" | "blue" | "amber" | "teal"} icon={[<Package size={19} />, <CirclesThreePlus size={19} />, <Clock size={19} />, <CheckCircle size={19} />][index]} progress={card.progress} />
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
        <h2>Final delivery work</h2>

        <span>
          {deliveries.length} of {deliveryItems.length} items
        </span>
      </div>

      {/* Work table */}
      <WorkTable items={deliveries} today={today} />
    </div>
  );
};

export default DeliveriesPage;
