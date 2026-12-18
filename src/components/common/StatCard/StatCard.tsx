import type { ReactNode } from "react";
import "./StatCard.css";

export type StatCardTone = "indigo" | "blue" | "teal" | "coral" | "amber" | "violet";

interface StatCardProps {
  label: string;
  value: ReactNode;
  icon: ReactNode;
  tone?: StatCardTone;
  detail?: string;
  progress?: number;
}

const StatCard = ({ label, value, icon, tone = "indigo", detail, progress }: StatCardProps) => (
  <article className={`stat-card stat-card--${tone}`}>
    <div className="stat-card-top">
      <span className="stat-card-label">{label}</span>
      <span className="stat-card-icon" aria-hidden="true">{icon}</span>
    </div>
    <strong className="stat-card-value">{value}</strong>
    {detail && <span className="stat-card-detail">{detail}</span>}
    {progress !== undefined && <div className="stat-card-progress-wrap">
      <div className="stat-card-progress" role="progressbar" aria-label={`${label} as a share of total`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.max(0, Math.min(100, progress))}>
        <span style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
      </div>
      <span className="stat-card-progress-label">{Math.round(progress)}% of total</span>
    </div>}
  </article>
);

export default StatCard;
