import { useState, type JSX } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./App.css";
import {
  achievements,
  categories,
  categorySummaries,
  labs,
  profile,
  recommendations,
  recentActivity,
  topStats,
  type ActivityItem,
  type CategorySummary,
  type Lab,
} from "./data/dashboard";

type View = "overview" | "labs";
type CategoryFilter = "all" | string;
type DifficultyFilter = "all" | Lab["difficulty"];
type StatusFilter = "all" | Lab["status"];

const navigation: Array<{ id: View; label: string; icon: string }> = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "labs", label: "Mission Board", icon: "layers" },
];

export default function App() {
  const [view, setView] = useState<View>("overview");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [labsLayout, setLabsLayout] = useState<"grid" | "list">("grid");

  const filteredLabs = labs.filter((lab) => {
    const matchesCategory = categoryFilter === "all" || lab.category === categoryFilter;
    const matchesDifficulty =
      difficultyFilter === "all" || lab.difficulty === difficultyFilter;
    const matchesStatus = statusFilter === "all" || lab.status === statusFilter;
    return matchesCategory && matchesDifficulty && matchesStatus;
  });

  const activeCategories = categorySummaries.filter(
    (summary) => summary.solved > 0 || summary.inProgress > 0,
  );

  return (
    <div className="dashboard-shell">
      <Sidebar view={view} setView={setView} />
      <main className="dashboard-main">
        <TopBar />
        <AnimatePresence mode="wait">
          {view === "overview" ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <OverviewPanel activeCategories={activeCategories} />
            </motion.div>
          ) : (
            <motion.div
              key="labs"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <LabsPanel
                filteredLabs={filteredLabs}
                categoryFilter={categoryFilter}
                difficultyFilter={difficultyFilter}
                statusFilter={statusFilter}
                labsLayout={labsLayout}
                setCategoryFilter={setCategoryFilter}
                setDifficultyFilter={setDifficultyFilter}
                setStatusFilter={setStatusFilter}
                setLabsLayout={setLabsLayout}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function Sidebar({
  view,
  setView,
}: {
  view: View;
  setView: (view: View) => void;
}) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <div className="brand-mark">PG</div>
        <div>
          <p className="eyebrow">OWASP training</p>
          <h1 className="brand-name">PyGoat</h1>
        </div>
      </div>

      <nav className="nav-cluster" aria-label="Dashboard navigation">
        {navigation.map((item) => (
          <button
            key={item.id}
            className={view === item.id ? "nav-item active" : "nav-item"}
            onClick={() => setView(item.id)}
            type="button"
          >
            <span aria-hidden="true">{icons[item.icon]}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <section className="side-card">
        <p className="eyebrow">Current rank</p>
        <div className="rank-line">
          <strong>{profile.rank}</strong>
          <span>{profile.level}</span>
        </div>
        <p className="muted-copy">
          You cleared {profile.solvedLabs} labs and are strongest in {profile.strongestTrack}.
        </p>
      </section>

      <section className="side-card progress-card">
        <div className="side-card-header">
          <p className="eyebrow">Operator progress</p>
          <span>{profile.completion}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${profile.completion}%` }} />
        </div>
        <p className="muted-copy">
          {profile.solvedLabs}/{profile.totalLabs} labs completed
        </p>
      </section>

      <section className="side-card">
        <p className="eyebrow">Recent unlocks</p>
        <ul className="mini-list">
          {achievements.slice(0, 3).map((achievement) => (
            <li key={achievement.title}>
              <span className="mini-dot" />
              <div>
                <strong>{achievement.title}</strong>
                <p>{achievement.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Training command center</p>
        <h2 className="page-title">User Dashboard</h2>
      </div>
      <div className="topbar-actions">
        <span className="status-pill live">Live proposal mockup</span>
        <button className="ghost-button" type="button">
          Export snapshot
        </button>
      </div>
    </header>
  );
}

function OverviewPanel({
  activeCategories,
}: {
  activeCategories: CategorySummary[];
}) {
  return (
    <div className="content-grid">
      <motion.section
        className="hero-panel panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="hero-copy">
          <p className="eyebrow">Operator profile</p>
          <h3>{profile.name}</h3>
          <p className="hero-text">
            You are on a strong defensive learning run. Finish two more advanced labs to unlock
            the Architect tier and complete the A03 attack surface.
          </p>
          <div className="hero-metrics">
            <div>
              <span className="metric-value">{profile.points}</span>
              <span className="metric-label">points earned</span>
            </div>
            <div>
              <span className="metric-value">{profile.streak}d</span>
              <span className="metric-label">solve streak</span>
            </div>
            <div>
              <span className="metric-value">{profile.hintEfficiency}%</span>
              <span className="metric-label">hint efficiency</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-radar">
            <div className="radar-ring ring-one" />
            <div className="radar-ring ring-two" />
            <div className="hero-core">
              <span>{profile.completion}%</span>
              <small>mission completion</small>
            </div>
          </div>

          <article className="hero-signal">
            <span className="signal-label">Recommended next</span>
            <strong>{recommendations[0].title}</strong>
            <p>{recommendations[0].reason}</p>
            <button className="cta-button" type="button">
              {recommendations[0].action}
            </button>
          </article>
        </div>
      </motion.section>

      <section className="stats-grid">
        {topStats.map((stat) => (
          <article key={stat.label} className={`panel stat-card ${stat.tone}`}>
            <p className="eyebrow">{stat.label}</p>
            <strong>{stat.value}</strong>
            <span>{stat.meta}</span>
          </article>
        ))}
      </section>

      <section className="panel mastery-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OWASP mastery board</p>
            <h3>Track strength by category</h3>
          </div>
          <span className="status-pill">{activeCategories.length} active tracks</span>
        </div>

        <div className="mastery-grid">
          {categorySummaries.map((summary) => (
            <CategoryCard key={summary.id} summary={summary} />
          ))}
        </div>
      </section>

      <section className="panel difficulty-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Difficulty spread</p>
            <h3>Progress by challenge intensity</h3>
          </div>
        </div>

        <div className="difficulty-list">
          {profile.difficultyBreakdown.map((item) => (
            <div key={item.label} className="difficulty-row">
              <div>
                <strong>{item.label}</strong>
                <p>
                  {item.solved}/{item.total} solved
                </p>
              </div>
              <div className="difficulty-track">
                <div
                  className={`difficulty-fill ${item.tone}`}
                  style={{ width: `${Math.round((item.solved / item.total) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel mission-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recommended next</p>
            <h3>Priority labs to continue</h3>
          </div>
        </div>

        <div className="recommendation-list">
          {recommendations.map((item) => (
            <article key={item.title} className="recommendation-card">
              <div>
                <div className="tag-row">
                  <span className="status-pill">{item.category}</span>
                  <span className={`difficulty-badge ${item.difficulty.toLowerCase()}`}>
                    {item.difficulty}
                  </span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.reason}</p>
              </div>
              <button className="cta-button" type="button">
                {item.action}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="panel feed-panel">
        <FeedSection title="Recently solved" items={recentActivity.solved} tone="solved" />
        <FeedSection title="Active missions" items={recentActivity.active} tone="active" />
      </section>

      <section className="panel achievements-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Milestones</p>
            <h3>Achievement strip</h3>
          </div>
        </div>
        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <article key={achievement.title} className="achievement-card">
              <span className="achievement-icon">{achievement.icon}</span>
              <strong>{achievement.title}</strong>
              <p>{achievement.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function LabsPanel({
  filteredLabs,
  categoryFilter,
  difficultyFilter,
  statusFilter,
  labsLayout,
  setCategoryFilter,
  setDifficultyFilter,
  setStatusFilter,
  setLabsLayout,
}: {
  filteredLabs: Lab[];
  categoryFilter: CategoryFilter;
  difficultyFilter: DifficultyFilter;
  statusFilter: StatusFilter;
  labsLayout: "grid" | "list";
  setCategoryFilter: (value: CategoryFilter) => void;
  setDifficultyFilter: (value: DifficultyFilter) => void;
  setStatusFilter: (value: StatusFilter) => void;
  setLabsLayout: (value: "grid" | "list") => void;
}) {
  return (
    <div className="labs-layout">
      <section className="panel explorer-header">
        <div>
          <p className="eyebrow">Mission board</p>
          <h3>Browse all labs</h3>
          <p className="hero-text">
            Filter by category, difficulty, and current progress state. This keeps the structure
            from the reference dashboard but gives it a more premium browsing experience.
          </p>
        </div>
        <div className="filter-group">
          <div className="layout-toggle" aria-label="Mission board layout">
            <button
              className={labsLayout === "grid" ? "layout-button active" : "layout-button"}
              onClick={() => setLabsLayout("grid")}
              type="button"
            >
              Grid
            </button>
            <button
              className={labsLayout === "list" ? "layout-button active" : "layout-button"}
              onClick={() => setLabsLayout("list")}
              type="button"
            >
              List
            </button>
          </div>
          <FilterSelect
            label="Category"
            value={categoryFilter}
            onChange={(value) => setCategoryFilter(value as CategoryFilter)}
            options={[
              { value: "all", label: "All categories" },
              ...categories.map((category) => ({
                value: category.id,
                label: `${category.id} · ${category.name}`,
              })),
            ]}
          />
          <FilterSelect
            label="Difficulty"
            value={difficultyFilter}
            onChange={(value) => setDifficultyFilter(value as DifficultyFilter)}
            options={[
              { value: "all", label: "All difficulties" },
              { value: "Beginner", label: "Beginner" },
              { value: "Intermediate", label: "Intermediate" },
              { value: "Advanced", label: "Advanced" },
            ]}
          />
          <FilterSelect
            label="Status"
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as StatusFilter)}
            options={[
              { value: "all", label: "All statuses" },
              { value: "Solved", label: "Solved" },
              { value: "In Progress", label: "In Progress" },
              { value: "Not Started", label: "Not Started" },
            ]}
          />
        </div>
      </section>

      <motion.section
        className={labsLayout === "grid" ? "labs-grid" : "labs-grid list"}
        layout
        transition={{ duration: 0.24, ease: "easeOut" }}
      >
        <AnimatePresence mode="popLayout">
          {filteredLabs.map((lab) => (
            labsLayout === "grid" ? (
              <LabGridCard key={lab.slug} lab={lab} />
            ) : (
              <LabListCard key={lab.slug} lab={lab} />
            )
          ))}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <label className="filter-control">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function CategoryCard({ summary }: { summary: CategorySummary }) {
  const solvedPercent = Math.round((summary.solved / summary.total) * 100);

  return (
    <article className={`category-card ${summary.tone}`}>
      <div className="category-head">
        <div>
          <p className="category-id">{summary.id}</p>
          <h4>{summary.name}</h4>
        </div>
        <div className="category-percent">{solvedPercent}%</div>
      </div>
      <p>{summary.summary}</p>
      <div className="category-progress">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${solvedPercent}%` }} />
        </div>
        <div className="category-meta">
          <span>{summary.solved} solved</span>
          <span>{summary.inProgress} in progress</span>
          <span>{summary.total} total</span>
        </div>
      </div>
    </article>
  );
}

function FeedSection({
  title,
  items,
  tone,
}: {
  title: string;
  items: ActivityItem[];
  tone: "solved" | "active";
}) {
  return (
    <div>
      <div className="section-heading compact">
        <div>
          <p className="eyebrow">{title}</p>
          <h3>{title}</h3>
        </div>
      </div>
      <div className="feed-list">
        {items.map((item) => (
          <article key={item.title} className="feed-item">
            <span className={`feed-dot ${tone}`} />
            <div>
              <strong>{item.title}</strong>
              <p>{item.meta}</p>
            </div>
            <span className="feed-points">{item.points}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function LabGridCard({ lab }: { lab: Lab }) {
  return (
    <motion.article
      className={`panel lab-card accent-${lab.accent}`}
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="lab-card-head">
        <div>
          <div className="tag-row">
            <span className={`status-pill accent-pill ${lab.accent}`}>{lab.category}</span>
            <span className={`difficulty-badge ${lab.difficulty.toLowerCase()}`}>
              {lab.difficulty}
            </span>
          </div>
          <h4>{lab.title}</h4>
        </div>
        <span className={`status-badge ${lab.status.toLowerCase().replace(" ", "-")}`}>
          {lab.status}
        </span>
      </div>

      <p className="lab-description">{lab.description}</p>

      <dl className="lab-meta">
        <div>
          <dt>Attempts</dt>
          <dd>{lab.attempts}</dd>
        </div>
        <div>
          <dt>Points</dt>
          <dd>
            {lab.earned}/{lab.points}
          </dd>
        </div>
        <div>
          <dt>Est. time</dt>
          <dd>{lab.estimate}</dd>
        </div>
      </dl>

      <div className="lab-footer">
        <div className="lab-tags">
          {lab.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="cta-button" type="button">
          {lab.cta}
        </button>
      </div>
    </motion.article>
  );
}

function LabListCard({ lab }: { lab: Lab }) {
  return (
    <motion.article
      className={`panel lab-card list accent-${lab.accent}`}
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="lab-list-title">
        <div className="tag-row">
          <span className={`status-pill accent-pill ${lab.accent}`}>{lab.category}</span>
          <span className={`difficulty-badge ${lab.difficulty.toLowerCase()}`}>{lab.difficulty}</span>
          <span className={`status-badge ${lab.status.toLowerCase().replace(" ", "-")}`}>
            {lab.status}
          </span>
        </div>
        <h4>{lab.title}</h4>
      </div>

      <div className="lab-list-body">
        <p className="lab-description">{lab.description}</p>
        <div className="lab-tags">
          {lab.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <dl className="lab-meta">
        <div>
          <dt>Attempts</dt>
          <dd>{lab.attempts}</dd>
        </div>
        <div>
          <dt>Points</dt>
          <dd>
            {lab.earned}/{lab.points}
          </dd>
        </div>
        <div>
          <dt>Est. time</dt>
          <dd>{lab.estimate}</dd>
        </div>
      </dl>

      <div className="lab-list-action">
        <button className={`cta-button accent-${lab.accent}`} type="button">
          {lab.cta}
        </button>
      </div>
    </motion.article>
  );
}

const icons: Record<string, JSX.Element> = {
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m12 3 9 4.5-9 4.5L3 7.5 12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  ),
};
