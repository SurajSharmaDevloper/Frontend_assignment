import { useMemo } from "react";
import {
  WarningCircleIcon,
  CalendarCheckIcon,
  ArrowUpRightIcon,
  PauseCircleIcon,
} from "@phosphor-icons/react";

import Card from "@/components/common/Card/Card";
import { useWork } from "@/context/useWork";
import { getDaysUntilDue } from "@/utils/dateHelpers";

import "./WorkAlerts.css";

interface WorkAlertsProps {
  onPriorityClick: () => void;
  onDueDateClick: () => void;
  onBlockedClick: () => void;
}

const WorkAlerts = ({
  onPriorityClick,
  onDueDateClick,
  onBlockedClick,
}: WorkAlertsProps) => {
  const { workItems, today } = useWork();

  const stats = useMemo(() => {
    const openItems = workItems.filter((item) => item.status !== "done");
    const highPriority = openItems.filter(
      (item) => item.priority === "urgent" || item.priority === "high",
    );
    const urgent = highPriority.filter((item) => item.priority === "urgent");
    const high = highPriority.filter((item) => item.priority === "high");
    const overdue = openItems.filter(
      (item) => getDaysUntilDue(item.due, today) < 0,
    );
    const dueToday = openItems.filter(
      (item) => getDaysUntilDue(item.due, today) === 0,
    );
    const dueSoon = openItems.filter((item) => {
      const days = getDaysUntilDue(item.due, today);
      return days >= 1 && days <= 7;
    });
    const blocked = openItems
      .filter((item) => item.status === "blocked")
      .sort(
        (a, b) =>
          getDaysUntilDue(a.due, today) - getDaysUntilDue(b.due, today),
      );

    return {
      highPriority,
      urgent,
      high,
      overdue,
      dueToday,
      dueSoon,
      blocked,
      attentionCount: overdue.length + dueToday.length + dueSoon.length,
    };
  }, [workItems, today]);

  return (
    <div className="work-alerts">
      <Card padding="md" className="work-alert-card work-alert-card--priority">
        <div className="work-alert-top">
          <div className="work-alert-icon work-alert-icon--priority">
            <WarningCircleIcon size={19} weight="duotone" />
          </div>
          <span className="work-alert-label">Priority attention</span>
          <ArrowUpRightIcon size={17} className="work-alert-arrow" />
        </div>

        <div className="work-alert-content">
          <div className="work-alert-number">{stats.highPriority.length}</div>
          <div>
            <h3>What needs focus first?</h3>
            <p>Urgent and high-priority open items</p>
          </div>
        </div>

        <div className="work-alert-footer">
          <span><strong>{stats.urgent.length}</strong> urgent</span>
          <span><strong>{stats.high.length}</strong> high priority</span>
        </div>

        <button
          type="button"
          className="work-alert-action"
          onClick={onPriorityClick}
          aria-label="Show high priority work"
        />
      </Card>

      <Card padding="md" className="work-alert-card work-alert-card--due">
        <div className="work-alert-top">
          <div className="work-alert-icon work-alert-icon--due">
            <CalendarCheckIcon size={19} weight="duotone" />
          </div>
          <span className="work-alert-label">Deadline attention</span>
          <ArrowUpRightIcon size={17} className="work-alert-arrow" />
        </div>

        <div className="work-alert-content">
          <div className="work-alert-number">{stats.attentionCount}</div>
          <div>
            <h3>What is due or overdue?</h3>
            <p>Open items due within the next 7 days</p>
          </div>
        </div>

        <div className="work-alert-footer">
          <span><strong>{stats.overdue.length}</strong> overdue</span>
          <span><strong>{stats.dueToday.length}</strong> today</span>
          <span><strong>{stats.dueSoon.length}</strong> upcoming</span>
        </div>

        <button
          type="button"
          className="work-alert-action"
          onClick={onDueDateClick}
          aria-label="Show work requiring deadline attention"
        />
      </Card>

      <Card padding="md" className="work-alert-card work-alert-card--blocked">
        <div className="work-alert-top">
          <div className="work-alert-icon work-alert-icon--blocked">
            <PauseCircleIcon size={19} weight="duotone" />
          </div>
          <span className="work-alert-label">Blocked work</span>
          <ArrowUpRightIcon size={17} className="work-alert-arrow" />
        </div>

        <div className="work-alert-content">
          <div className="work-alert-number">{stats.blocked.length}</div>
          <div>
            <h3>What is blocked?</h3>
            <p>Open work waiting on a dependency</p>
          </div>
        </div>

        <div className="work-alert-footer work-alert-blocked-preview">
          {stats.blocked.length ? (
            stats.blocked.slice(0, 2).map((item) => (
              <span key={item.id} title={`${item.title} · ${item.client}`}>
                {item.client} · {item.owners.length ? item.owners.join(", ") : "Unassigned"}
              </span>
            ))
          ) : (
            <span>No blocked work right now</span>
          )}
          {stats.blocked.length > 2 && (
            <span>+{stats.blocked.length - 2} more</span>
          )}
        </div>

        <button
          type="button"
          className="work-alert-action"
          onClick={onBlockedClick}
          aria-label="Show blocked work"
        />
      </Card>
    </div>
  );
};

export default WorkAlerts;
