import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";

import Heading from "@/components/common/Heading/Heading";
import WorkFilters from "@/components/work/WorkFilters/WorkFilters";
import WorkTable from "@/components/work/WorkTable/WorkTable";

import useWorkFilters from "@/hooks/useWorkFilters";
import { useWork } from "@/context/useWork";

import { clients, getClientWork, getClientBrands } from "@/utils/workHelpers";
import StatCard from "@/components/common/StatCard/StatCard";
import { Briefcase, CirclesThreePlus, Eye, CheckCircle } from "@phosphor-icons/react";

import "./ClientPage.css";

const normalize = (value: string) =>
  decodeURIComponent(value)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const ClientPage = () => {
  const { clientId = "" } = useParams();
  const { today } = useWork();

  const client = clients.find(
    (item) => normalize(item.name) === normalize(clientId),
  );

  const clientWork = useMemo(
    () => (client ? getClientWork(client.name) : []),
    [client],
  );

  const brands = client ? getClientBrands(client.name) : [];

  const {
    filters,
    filteredItems,
    updateFilter,
    clearFilters,
    activeFilterCount,
  } = useWorkFilters();

  // Only show work belonging to the selected client
  const filteredClientWork = useMemo(() => {
    const clientIds = new Set(clientWork.map((item) => item.id));

    return filteredItems.filter((item) => clientIds.has(item.id));
  }, [filteredItems, clientWork]);

  // Client summary
  const summary = useMemo(
    () => ({
      total: clientWork.length,
      inProgress: clientWork.filter((item) => item.status === "in_progress")
        .length,
      inReview: clientWork.filter((item) => item.status === "client_review")
        .length,
      completed: clientWork.filter((item) => item.status === "done").length,
    }),
    [clientWork],
  );

  if (!client) {
    return (
      <div className="client-not-found">
        <h2>Client not found</h2>
        <p>The requested client workspace does not exist.</p>
        <Link to="/work">Back to all work</Link>
      </div>
    );
  }

  const summaryCards = [
    {
      label: "Total work",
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
    <div className="production-page client-page">
      <Heading
        title={client.name}
        subtitle="Client workspace and production overview."
        level={1}
      />

      {/* Brand information */}
      <section className="client-brands">
        <div className="client-section-heading">
          <div>
            <h2>Brands</h2>
            <p>Brands associated with this client</p>
          </div>

          <span>{brands.length} brands</span>
        </div>

        <div className="client-brand-list">
          {brands.map((brand) => (
            <div className="client-brand-chip" key={brand}>
              <span className="client-brand-dot" />
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* Summary */}
      <section className="client-summary dashboard-stat-grid">
        {summaryCards.map((card, index) => (
          <StatCard key={card.label} label={card.label} value={card.value} tone={card.color as "indigo" | "blue" | "amber" | "teal"} icon={[<Briefcase size={19} />, <CirclesThreePlus size={19} />, <Eye size={19} />, <CheckCircle size={19} />][index]} progress={card.progress} />
        ))}
      </section>

      {/* Filters */}
      <WorkFilters
        filters={filters}
        updateFilter={updateFilter}
        clearFilters={clearFilters}
        activeFilterCount={activeFilterCount}
      />

      {/* Work table */}
      <div className="work-results-header">
        <h2>Client work</h2>
        <span>
          {filteredClientWork.length} of {clientWork.length} items
        </span>
      </div>

      <WorkTable items={filteredClientWork} today={today} />
    </div>
  );
};

export default ClientPage;
