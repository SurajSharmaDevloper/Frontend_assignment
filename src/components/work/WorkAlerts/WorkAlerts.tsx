import { useMemo } from "react";
import {
  WarningCircleIcon,
  CalendarCheckIcon,
  ArrowUpRightIcon,
} from "@phosphor-icons/react";

import Card from "@/components/common/Card/Card";
import { useWork } from "@/context/useWork";
import { getDaysUntilDue } from "@/utils/dateHelpers";

import "./WorkAlerts.css";

interface WorkAlertsProps {
  onPriorityClick: () => void;
  onDueDateClick: () => void;
}

const WorkAlerts = ({ onPriorityClick, onDueDateClick }: WorkAlertsProps) => {
  const { workItems, today } = useWork();

  const stats = useMemo(() => {
    const openItems = workItems.filter((item) => item.status !== "done");

    const highPriority = openItems.filter(
      (item) => item.priority === "urgent" || item.priority === "high",
    );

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

    return {
      highPriority,
      overdue,
      dueToday,
      dueSoon,
      attentionCount: overdue.length + dueToday.length + dueSoon.length,
    };
  }, [workItems, today]);

  return (
    <div className="work-alerts">
      <Card padding="md" className="work-alert-card">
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
            <h3>High priority work</h3>
            <p>Urgent and high-priority open items</p>
          </div>
        </div>

        <div className="work-alert-footer">
          <span>
            {
              stats.highPriority.filter((item) => item.priority === "urgent")
                .length
            }{" "}
            urgent
          </span>

          <span>
            {
              stats.highPriority.filter((item) => item.priority === "high")
                .length
            }{" "}
            high priority
          </span>
        </div>

        <button
          type="button"
          className="work-alert-action"
          onClick={onPriorityClick}
          aria-label="Show high priority work"
        />
      </Card>

      <Card padding="md" className="work-alert-card">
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
            <h3>Due date overview</h3>
            <p>Overdue and due within the next 7 days</p>
          </div>
        </div>

        <div className="work-alert-footer">
          <span>{stats.overdue.length} overdue</span>
          <span>{stats.dueToday.length} today</span>
          <span>{stats.dueSoon.length} upcoming</span>
        </div>

        <button
          type="button"
          className="work-alert-action"
          onClick={onDueDateClick}
          aria-label="Show work requiring deadline attention"
        />
      </Card>
    </div>
  );
};

export default WorkAlerts;
