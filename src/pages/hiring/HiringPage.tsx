import { useMemo, useState } from "react";
import Heading from "@/components/common/Heading/Heading";
import StatCard from "@/components/common/StatCard/StatCard";
import { UserList, PaperPlaneTilt, VideoCamera, CheckCircle, Briefcase, Palette, PencilLine, Plus, X } from "@phosphor-icons/react";
import "./hiring.css";

type CandidateStage =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Selected"
  | "Rejected";

type Candidate = {
  id: number;
  name: string;
  role: string;
  email: string;
  stage: CandidateStage;
  initials: string;
};

const initialCandidates: Candidate[] = [
  {
    id: 1,
    name: "Aarav Mehta",
    role: "Frontend Developer",
    email: "aarav@example.com",
    stage: "Applied",
    initials: "AM",
  },
  {
    id: 2,
    name: "Isha Kapoor",
    role: "UI/UX Designer",
    email: "isha@example.com",
    stage: "Screening",
    initials: "IK",
  },
  {
    id: 3,
    name: "Kabir Malhotra",
    role: "Frontend Developer",
    email: "kabir@example.com",
    stage: "Interview",
    initials: "KM",
  },
  {
    id: 4,
    name: "Meera Joshi",
    role: "Motion Designer",
    email: "meera@example.com",
    stage: "Selected",
    initials: "MJ",
  },
  {
    id: 5,
    name: "Rohan Sethi",
    role: "Content Writer",
    email: "rohan@example.com",
    stage: "Applied",
    initials: "RS",
  },
  {
    id: 6,
    name: "Ananya Rao",
    role: "UI/UX Designer",
    email: "ananya@example.com",
    stage: "Screening",
    initials: "AR",
  },
];

const stages: CandidateStage[] = [
  "Applied",
  "Screening",
  "Interview",
  "Selected",
  "Rejected",
];

const openings = [
  {
    title: "Frontend Developer",
    department: "Engineering",
    type: "Full-time",
    color: "indigo",
  },
  {
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time",
    color: "blue",
  },
  {
    title: "Motion Designer",
    department: "Creative",
    type: "Contract",
    color: "teal",
  },
  {
    title: "Content Writer",
    department: "Content",
    type: "Full-time",
    color: "amber",
  },
];

const HiringPage = () => {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("All roles");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Frontend Developer",
  });

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesSearch =
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        selectedRole === "All roles" || candidate.role === selectedRole;

      return matchesSearch && matchesRole;
    });
  }, [candidates, search, selectedRole]);

  const stageCounts = useMemo(() => candidates.reduce<Record<CandidateStage, number>>((counts, candidate) => {
    counts[candidate.stage] += 1;
    return counts;
  }, { Applied: 0, Screening: 0, Interview: 0, Selected: 0, Rejected: 0 }), [candidates]);

  const handleAddCandidate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();

    if (!name || !email) return;

    const initials = name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

    const newCandidate: Candidate = {
      id: Date.now(),
      name,
      email,
      role: form.role,
      stage: "Applied",
      initials,
    };

    setCandidates((current) => [newCandidate, ...current]);
    setForm({
      name: "",
      email: "",
      role: "Frontend Developer",
    });
    setShowForm(false);
  };

  const updateStage = (id: number, stage: CandidateStage) => {
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.id === id ? { ...candidate, stage } : candidate,
      ),
    );
  };

  return (
    <div className="production-page hiring-page">
      <Heading
        title="Hiring"
        subtitle="Manage open positions and follow your candidate pipeline."
        level={1}
      />

      <section className="hiring-hero">
        <div>
          <span className="hiring-eyebrow">TALENT & RECRUITMENT</span>
          <h2>Find the people who move great work forward.</h2>
          <p>
            Keep your hiring process organised, from application to selection.
          </p>
        </div>

        <button
          className="hiring-add-button"
          onClick={() => setShowForm((value) => !value)}
        >
          <Plus size={16} weight="bold" /> Add candidate
        </button>
      </section>

      {showForm && (
        <form className="hiring-form" onSubmit={handleAddCandidate}>
          <div className="hiring-form-heading">
            <div>
              <h2>Add a candidate</h2>
              <p>New candidates will be added to the Applied stage.</p>
            </div>
            <button
              type="button"
              className="hiring-close-button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={17} weight="bold" />
            </button>
          </div>

          <div className="hiring-form-grid">
            <label>
              Candidate name
              <input
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Enter full name"
                required
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                placeholder="name@example.com"
                required
              />
            </label>

            <label>
              Position
              <select
                value={form.role}
                onChange={(event) =>
                  setForm({ ...form, role: event.target.value })
                }
              >
                {openings.map((opening) => (
                  <option key={opening.title} value={opening.title}>
                    {opening.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="hiring-form-actions">
            <button
              type="button"
              className="hiring-cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="hiring-submit-button">
              Add candidate
            </button>
          </div>
        </form>
      )}

      <section className="hiring-stats">
        <StatCard label="Total candidates" value={candidates.length} tone="indigo" icon={<UserList size={19} />} />
        <StatCard label="Applied" value={stageCounts.Applied} tone="blue" icon={<PaperPlaneTilt size={19} />} progress={candidates.length ? (stageCounts.Applied / candidates.length) * 100 : 0} />
        <StatCard label="In interview" value={stageCounts.Interview} tone="amber" icon={<VideoCamera size={19} />} progress={candidates.length ? (stageCounts.Interview / candidates.length) * 100 : 0} />
        <StatCard label="Selected" value={stageCounts.Selected} tone="teal" icon={<CheckCircle size={19} />} progress={candidates.length ? (stageCounts.Selected / candidates.length) * 100 : 0} />
      </section>

      <section className="hiring-openings">
        <div className="hiring-section-heading">
          <div>
            <h2>Open positions</h2>
            <p>Roles currently listed in this demo workspace</p>
          </div>
          <span>{openings.length} positions</span>
        </div>

        <div className="hiring-opening-grid">
          {openings.map((opening) => (
            <article
              className={`hiring-opening hiring-opening--${opening.color}`}
              key={opening.title}
            >
              <div className="hiring-opening-icon">
                {opening.color === "indigo" ? <Briefcase size={20} /> : opening.color === "blue" ? <Palette size={20} /> : opening.color === "teal" ? <VideoCamera size={20} /> : <PencilLine size={20} />}
              </div>
              <div>
                <h3>{opening.title}</h3>
                <p>{opening.department}</p>
              </div>
              <span className="hiring-opening-type">{opening.type}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="hiring-candidates">
        <div className="hiring-section-heading">
          <div>
            <h2>Candidate pipeline</h2>
            <p>Review candidates and update their recruitment stage</p>
          </div>
          <span>{filteredCandidates.length} candidates</span>
        </div>

        <div className="hiring-toolbar">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search candidates..."
            aria-label="Search candidates"
          />

          <select
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
            aria-label="Filter by position"
          >
            <option>All roles</option>
            {openings.map((opening) => (
              <option key={opening.title}>{opening.title}</option>
            ))}
          </select>
        </div>

        <div className="hiring-table-wrapper">
          <table className="hiring-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Position</th>
                <th>Email</th>
                <th>Stage</th>
              </tr>
            </thead>

            <tbody>
              {filteredCandidates.map((candidate) => (
                <tr key={candidate.id}>
                  <td>
                    <div className="hiring-candidate-person">
                      <span>{candidate.initials}</span>
                      <strong>{candidate.name}</strong>
                    </div>
                  </td>
                  <td>{candidate.role}</td>
                  <td>{candidate.email}</td>
                  <td>
                    <select
                      className={`hiring-stage-select hiring-stage-select--${candidate.stage.toLowerCase()}`}
                      value={candidate.stage}
                      onChange={(event) =>
                        updateStage(
                          candidate.id,
                          event.target.value as CandidateStage,
                        )
                      }
                      aria-label={`Update ${candidate.name}'s stage`}
                    >
                      {stages.map((stage) => (
                        <option key={stage} value={stage}>
                          {stage}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {filteredCandidates.length === 0 && (
                <tr>
                  <td colSpan={4} className="hiring-empty">
                    No candidates match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default HiringPage;
