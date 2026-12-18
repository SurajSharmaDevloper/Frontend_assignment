import { useMemo } from "react";
import { Link } from "react-router-dom";
import Heading from "@/components/common/Heading/Heading";
import { useWork } from "@/context/useWork";
import { clients, people } from "@/utils/workHelpers";
import StatCard from "@/components/common/StatCard/StatCard";
import { Briefcase, CirclesThreePlus, Eye, WarningCircle, CheckCircle, Pulse, Buildings, UsersThree } from "@phosphor-icons/react";
import "./admin.css";

const AdminPage = () => {
  const { workItems } = useWork();

  const stats = useMemo(
    () => ({
      total: workItems.length,
      inProgress: workItems.filter((item) => item.status === "in_progress")
        .length,
      inReview: workItems.filter((item) => item.status === "client_review")
        .length,
      blocked: workItems.filter((item) => item.status === "blocked").length,
      completed: workItems.filter((item) => item.status === "done").length,
    }),
    [workItems],
  );

  const teamWorkload = useMemo(() => {
    return people
      .map((person) => {
        const assigned = workItems.filter((item) =>
          item.owners.includes(person.initials),
        );

        return {
          ...person,
          total: assigned.length,
          active: assigned.filter(
            (item) =>
              item.status === "in_progress" || item.status === "blocked",
          ).length,
          completed: assigned.filter((item) => item.status === "done").length,
        };
      })
      .sort((a, b) => b.total - a.total);
  }, [workItems]);

  const maxWorkload = Math.max(
    ...teamWorkload.map((person) => person.total),
    1,
  );

  return (
    <div className="production-page admin-page">
      <Heading
        title="Admin overview"
        subtitle="Monitor production, team workload, and client activity."
        level={1}
      />

      <section className="admin-welcome">
        <div>
          <span className="admin-eyebrow">WORKSPACE CONTROL CENTER</span>
          <h2>Everything is moving in one place.</h2>
          <p>
            Track your team's workload and keep production running smoothly.
          </p>
        </div>
        <div className="admin-welcome-side">
          <div className="admin-welcome-live"><Pulse size={15} weight="bold" /> Workspace overview</div>
          <div className="admin-welcome-facts">
            <div><span className="admin-welcome-fact-icon admin-welcome-fact-icon--clients"><Buildings size={16} /></span><strong>{clients.length}</strong><span>Clients</span></div>
            <div><span className="admin-welcome-fact-icon admin-welcome-fact-icon--team"><UsersThree size={16} /></span><strong>{people.length}</strong><span>Team members</span></div>
          </div>
        </div>
      </section>

      <section className="admin-stats">
        <StatCard label="Total work items" value={stats.total} detail="Across all clients" tone="indigo" icon={<Briefcase size={19} />} />
        <StatCard label="In progress" value={stats.inProgress} tone="blue" icon={<CirclesThreePlus size={19} />} progress={stats.total ? (stats.inProgress / stats.total) * 100 : 0} />
        <StatCard label="Client review" value={stats.inReview} tone="amber" icon={<Eye size={19} />} progress={stats.total ? (stats.inReview / stats.total) * 100 : 0} />
        <StatCard label="Blocked" value={stats.blocked} tone="coral" icon={<WarningCircle size={19} />} progress={stats.total ? (stats.blocked / stats.total) * 100 : 0} />
        <StatCard label="Completed" value={stats.completed} tone="teal" icon={<CheckCircle size={19} />} progress={stats.total ? (stats.completed / stats.total) * 100 : 0} />
      </section>

      <div className="admin-content-grid">
        <section className="admin-panel admin-team-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Team workload</h2>
              <p>Work items assigned to each team member</p>
            </div>
            <span className="admin-count">{people.length} members</span>
          </div>

          <div className="admin-team-list">
            {teamWorkload.map((person) => (
              <div className="admin-team-row" key={person.initials}>
                <div className="admin-person">
                  <span className="admin-avatar">{person.initials}</span>
                  <div>
                    <strong>{person.name}</strong>
                    <small>{person.role}</small>
                  </div>
                </div>

                <div className="admin-workload">
                  <div className="admin-workload-track">
                    <span
                      style={{
                        width: `${(person.total / maxWorkload) * 100}%`,
                      }}
                    />
                  </div>
                  <strong>{person.total}</strong>
                </div>

                <span className="admin-person-completed">
                  {person.completed} done
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-panel admin-client-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Client directory</h2>
              <p>Production activity by client</p>
            </div>
            <span className="admin-count">{clients.length} clients</span>
          </div>

          <div className="admin-client-list">
            {clients.map((client) => {
              const count = workItems.filter(
                (item) => item.client === client.name,
              ).length;

              return (
                <Link
                  to={`/clients/${encodeURIComponent(client.name)}`}
                  className="admin-client-row"
                  key={client.name}
                >
                  <span className="admin-client-mark">
                    {client.name.charAt(0)}
                  </span>
                  <span className="admin-client-info">
                    <strong>{client.name}</strong>
                    <small>{client.brands.length} brands</small>
                  </span>
                  <strong className="admin-client-total">{count} jobs</strong>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <section className="admin-panel admin-status-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Production status</h2>
            <p>Distribution of all work items by status</p>
          </div>
        </div>

        <div className="admin-status-bars">
          {[
            { label: "Completed", value: stats.completed, color: "teal" },
            { label: "In progress", value: stats.inProgress, color: "blue" },
            { label: "Client review", value: stats.inReview, color: "amber" },
            { label: "Blocked", value: stats.blocked, color: "coral" },
          ].map((status) => (
            <div className="admin-status-item" key={status.label}>
              <div className="admin-status-label">
                <span>{status.label}</span>
                <strong>{status.value}</strong>
              </div>
              <div className="admin-status-track">
                <span
                  className={`admin-status-fill admin-status-fill--${status.color}`}
                  style={{
                    width: `${stats.total ? (status.value / stats.total) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminPage;
