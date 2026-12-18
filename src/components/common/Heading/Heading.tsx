import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { CaretRight } from "@phosphor-icons/react";
import "./Heading.css";

interface HeadingProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  level?: 1 | 2 | 3 | 4;
  className?: string;
}

const Heading = ({
  title,
  subtitle,
  action,
  level = 2,
  className = "",
}: HeadingProps) => {
  const TitleTag = `h${level}` as const;
  const { pathname } = useLocation();
  const titleWords = title.trim().split(/\s+/);
  const segments = pathname.split("/").filter(Boolean);
  const route = segments[0] ?? "work";
  const routeLabels: Record<string, string> = {
    work: "All Work",
    shoots: "Shoots",
    post: "Post Production",
    deliveries: "Deliveries",
    admin: "Admin",
    hiring: "Hiring",
  };
  const crumbs =
    route === "clients"
      ? [
          { label: "Workspace", href: "/work" },
          { label: "Clients" },
          { label: title },
        ]
      : [
          { label: "Workspace", href: "/work" },
          { label: routeLabels[route] ?? title },
        ];

  return (
    <div className={`section-heading ${className}`}>
      <div className="section-heading-content">
        <nav className="section-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            {crumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`}>
                {index > 0 && (
                  <CaretRight size={12} weight="bold" aria-hidden="true" />
                )}
                {crumb.href && index !== crumbs.length - 1 ? (
                  <Link to={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span
                    aria-current={
                      index === crumbs.length - 1 ? "page" : undefined
                    }
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <TitleTag className="section-heading-title">
          <span className="section-heading-title-primary">{titleWords[0]}</span>
          {titleWords.length > 1 && (
            <>
              {" "}
              <span className="section-heading-title-accent">
                {titleWords.slice(1).join(" ")}
              </span>
            </>
          )}
        </TitleTag>

        {subtitle && <p className="section-heading-subtitle">{subtitle}</p>}
      </div>

      {action && <div className="section-heading-action">{action}</div>}
    </div>
  );
};

export default Heading;
