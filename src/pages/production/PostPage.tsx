import { useMemo } from "react";

import Heading from "@/components/common/Heading/Heading";
import WorkFilters from "@/components/work/WorkFilters/WorkFilters";
import WorkTable from "@/components/work/WorkTable/WorkTable";

import useWorkFilters from "@/hooks/useWorkFilters";
import { useWork } from "@/context/useWork";
import { getWorkByPage } from "@/utils/workHelpers";
import StatCard from "@/components/common/StatCard/StatCard";
import { FilmStrip, CirclesThreePlus, Eye, CheckCircle } from "@phosphor-icons/react";

import "./production.css";

const PostPage = () => {
  const { today } = useWork();

  // Get post-production work items
  const postItems = useMemo(() => getWorkByPage("post"), []);

  // Reuse existing filters
  const {
    filters,
    filteredItems,
    updateFilter,
    clearFilters,
    activeFilterCount,
  } = useWorkFilters();

  // Keep only post-production items
  const postWork = useMemo(() => {
    const postIds = new Set(postItems.map((item) => item.id));

    return filteredItems.filter((item) => postIds.has(item.id));
  }, [filteredItems, postItems]);

  // Summary statistics
  const summary = useMemo(
    () => ({
      total: postItems.length,
      inProgress: postItems.filter((item) => item.status === "in_progress")
        .length,
      inReview: postItems.filter((item) => item.status === "client_review")
        .length,
      completed: postItems.filter((item) => item.status === "done").length,
    }),
    [postItems],
  );

  const summaryCards = [
    {
      label: "Total post work",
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
      label: "In review",
      value: summary.inReview,
      color: "amber",
      progress: summary.total ? (summary.inReview / summary.total) * 100 : 0,
    },
    {
      label: "Completed",
      value: summary.completed,
      color: "teal",
      progress: summary.total ? (summary.completed / summary.total) * 100 : 0,
    },
  ];

  return (
    <div className="production-page post-page">
      <Heading
        title="Post Production"
        subtitle="Track editing, creative reviews and post-production deliveries."
        level={1}
      />

      {/* Summary cards */}
      <section className="dashboard-stat-grid">
        {summaryCards.map((card, index) => (
          <StatCard key={card.label} label={card.label} value={card.value} tone={card.color as "indigo" | "blue" | "amber" | "teal"} icon={[<FilmStrip size={19} />, <CirclesThreePlus size={19} />, <Eye size={19} />, <CheckCircle size={19} />][index]} progress={card.progress} />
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
        <h2>Post-production work</h2>
        <span>
          {postWork.length} of {postItems.length} items
        </span>
      </div>

      {/* Work table */}
      <WorkTable items={postWork} today={today} />
    </div>
  );
};

export default PostPage;
