
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Command,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Sparkles,
  Sun,
  Moon,
  Target,
  Users,
  X,
  Zap,
  CheckCircle2,
  Circle,
  ArrowUpRight,
  PanelLeftClose,
  PanelLeftOpen,
  Paperclip,
  Bot,
  BarChart3,
  UserCircle,
  BellRing,
  Timer,
  Workflow,
  Video,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

type Task = {
  id: number;
  title: string;
  project: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
  due: string;
};

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Tasks", icon: ListTodo, count: "8" },
      { label: "Projects", icon: FolderKanban },
      { label: "Calendar", icon: CalendarDays },
      { label: "Meetings", icon: Video },
      { label: "Team Chat", icon: MessageSquare },
      { label: "Notes", icon: FileText },
      { label: "Files", icon: Paperclip },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { label: "AI Assistant", icon: Bot },
      { label: "Analytics & Reports", icon: BarChart3 },
      { label: "Automations", icon: Workflow },
    ],
  },
  {
    title: "PERSONAL",
    items: [
      { label: "My Profile", icon: UserCircle },
      { label: "Notifications", icon: BellRing },
      { label: "Focus & Productivity", icon: Timer },
      { label: "Settings", icon: Settings },
    ],
  },
];

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Finalize homepage design",
    project: "Website redesign",
    priority: "High",
    completed: false,
    due: "Today",
  },
  {
    id: 2,
    title: "Review project requirements",
    project: "CREWSPACE",
    priority: "Medium",
    completed: false,
    due: "Today",
  },
  {
    id: 3,
    title: "Prepare weekly progress report",
    project: "Operations",
    priority: "Low",
    completed: true,
    due: "Yesterday",
  },
  {
    id: 4,
    title: "Update team documentation",
    project: "CREWSPACE",
    priority: "Medium",
    completed: false,
    due: "Tomorrow",
  },
];

const projects = [
  { name: "CREWSPACE", detail: "Unified workspace application", progress: 42, tasks: "12 / 28", color: "green" },
  { name: "Website redesign", detail: "Brand and interface refresh", progress: 68, tasks: "17 / 25", color: "blue" },
  { name: "Marketing launch", detail: "Launch preparation", progress: 24, tasks: "6 / 25", color: "brown" },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getDate() {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export default function Home() {
  const [activePage, setActivePage] = useState("Overview");
  const [dark, setDark] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [workspace, setWorkspace] = useState("Personal workspace");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const handleKeys = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((current) => !current);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setNewTaskOpen(false);
        setNotificationOpen(false);
        setWorkspaceOpen(false);
        setMobileMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, []);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;

  const searchResults = useMemo(() => {
    const pages = navigation.flatMap((section) =>
      section.items.map((item) => item.label)
    );
    return pages.filter((page) =>
      page.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function toggleTask(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function createTask() {
    if (!newTask.trim()) return;

    setTasks((current) => [
      {
        id: Date.now(),
        title: newTask.trim(),
        project: "Personal",
        priority: "Medium",
        completed: false,
        due: "Today",
      },
      ...current,
    ]);

    setNewTask("");
    setNewTaskOpen(false);
    showToast("Task created successfully");
  }

  function navigate(page: string) {
    setActivePage(page);
    setMobileMenu(false);
    setSearchOpen(false);
  }

  return (
    <main className="cs-app">
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            className="cs-mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenu(false)}
          />
        )}
      </AnimatePresence>

      <aside
        className={`cs-sidebar ${collapsed ? "is-collapsed" : ""} ${
          mobileMenu ? "mobile-open" : ""
        }`}
      >
        <div className="cs-brand">
          <div className="cs-brand-mark">
            <span>C</span>
          </div>
          {!collapsed && (
            <div className="cs-brand-copy">
              <strong>CREWSPACE</strong>
              <span>One space. Infinite possibilities.</span>
            </div>
          )}
          <button
            className="cs-icon-button cs-sidebar-collapse"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        <div className="cs-workspace-wrap">
          <button
            className="cs-workspace-switcher"
            onClick={() => setWorkspaceOpen(!workspaceOpen)}
          >
            <div className="cs-workspace-avatar">P</div>
            {!collapsed && (
              <>
                <span>
                  <strong>{workspace}</strong>
                  <small>Free workspace</small>
                </span>
                <ChevronDown size={16} />
              </>
            )}
          </button>

          <AnimatePresence>
            {workspaceOpen && !collapsed && (
              <motion.div
                className="cs-workspace-menu"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                {["Personal workspace", "Team workspace"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setWorkspace(item);
                      setWorkspaceOpen(false);
                      showToast(`${item} selected`);
                    }}
                  >
                    <Users size={15} /> {item}
                    {workspace === item && <Check size={15} />}
                  </button>
                ))}
                <button onClick={() => showToast("Workspace creation will be available in the workspace module")}>
                  <Plus size={15} /> Create workspace
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="cs-sidebar-scroll">
          {navigation.map((section) => (
            <div className="cs-nav-section" key={section.title}>
              {!collapsed && <p className="cs-nav-heading">{section.title}</p>}

              {section.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.label;

                return (
                  <button
                    key={item.label}
                    className={`cs-nav-item ${active ? "active" : ""}`}
                    onClick={() => navigate(item.label)}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    {!collapsed && <span>{item.label}</span>}
                    {!collapsed && "count" in item && (
                      <small className="cs-nav-count">{item.count}</small>
                    )}
                    {active && <span className="cs-nav-indicator" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="cs-sidebar-bottom">
          <div className="cs-upgrade-card">
            {!collapsed && (
              <>
                <div className="cs-upgrade-icon"><Sparkles size={17} /></div>
                <strong>Your space, elevated.</strong>
                <span>Discover more ways to work better.</span>
                <button onClick={() => showToast("Premium plans are coming soon")}>
                  Explore premium <ArrowUpRight size={14} />
                </button>
              </>
            )}
            {collapsed && <Sparkles size={19} />}
          </div>

          <button
            className="cs-profile-mini"
            onClick={() => navigate("My Profile")}
          >
            <div className="cs-user-avatar">J</div>
            {!collapsed && (
              <span>
                <strong>Jay Kishan Singh</strong>
                <small>Personal account</small>
              </span>
            )}
            {!collapsed && <MoreHorizontal size={18} />}
          </button>
        </div>
      </aside>

      <section className="cs-main">
        <header className="cs-topbar">
          <div className="cs-topbar-left">
            <button
              className="cs-icon-button cs-mobile-menu-button"
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="cs-breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="cs-topbar-actions">
            <button
              className="cs-search-trigger"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={16} />
              <span>Search anything...</span>
              <kbd>⌘ K</kbd>
            </button>

            <button
              className="cs-icon-button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              title={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="cs-notification-wrap">
              <button
                className="cs-icon-button cs-notification-button"
                onClick={() => setNotificationOpen(!notificationOpen)}
                aria-label="Notifications"
              >
                <Bell size={18} />
                <i />
              </button>

              <AnimatePresence>
                {notificationOpen && (
                  <motion.div
                    className="cs-notification-popover"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <div className="cs-popover-heading">
                      <strong>Notifications</strong>
                      <span>2 new</span>
                    </div>
                    <div className="cs-notification-item">
                      <div className="cs-notification-symbol"><ListTodo size={16} /></div>
                      <span><strong>Task reminder</strong><small>You have tasks due today.</small></span>
                    </div>
                    <div className="cs-notification-item">
                      <div className="cs-notification-symbol"><Users size={16} /></div>
                      <span><strong>Workspace update</strong><small>Your workspace is ready.</small></span>
                    </div>
                    <button className="cs-popover-footer" onClick={() => navigate("Notifications")}>
                      View all notifications <ArrowUpRight size={14} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              className="cs-user-avatar cs-topbar-avatar"
              onClick={() => navigate("My Profile")}
              aria-label="Open profile"
            >
              J
            </button>
          </div>
        </header>

        <div className="cs-page-content">
          {activePage === "Overview" ? (
            <>
              <section className="cs-welcome-row">
                <div>
                  <div className="cs-eyebrow"><Sparkles size={14} /> YOUR WORKSPACE</div>
                  <h1>{getGreeting()}, Jay <span>✦</span></h1>
                  <p>Make room for great work. Here's what's happening today.</p>
                  <div className="cs-date-line"><CalendarDays size={14} /> {getDate()}</div>
                </div>

                <div className="cs-welcome-actions">
                  <button className="cs-button-secondary" onClick={() => showToast("Dashboard customization will be available soon")}>
                    <Settings size={16} /> Customize
                  </button>
                  <button className="cs-button" onClick={() => setNewTaskOpen(true)}>
                    <Plus size={17} /> Create new
                  </button>
                </div>
              </section>

              <section className="cs-stat-grid">
                <StatCard
                  icon={<ListTodo size={18} />}
                  label="Total tasks"
                  value={String(tasks.length).padStart(2, "0")}
                  detail={`${pendingTasks} remaining`}
                  trend="Your task list"
                />
                <StatCard
                  icon={<CheckCircle2 size={18} />}
                  label="Completed"
                  value={String(completedTasks).padStart(2, "0")}
                  detail="Tasks finished"
                  trend="Keep it going"
                />
                <StatCard
                  icon={<FolderKanban size={18} />}
                  label="Active projects"
                  value="03"
                  detail="Across your workspace"
                  trend="2 in progress"
                />
                <StatCard
                  icon={<Clock3 size={18} />}
                  label="Focus time"
                  value="02h 40m"
                  detail="This week"
                  trend="Focus on what matters"
                />
              </section>

              <section className="cs-dashboard-grid">
                <div className="cs-panel cs-task-panel">
                  <div className="cs-panel-header">
                    <div>
                      <div className="cs-section-kicker">STAY ON TRACK</div>
                      <h2>My tasks</h2>
                      <p>Your priorities, all in one place.</p>
                    </div>
                    <button className="cs-text-action" onClick={() => navigate("Tasks")}>
                      View all <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="cs-task-list">
                    {tasks.slice(0, 5).map((task) => (
                      <div className="cs-task-row" key={task.id}>
                        <button
                          className={`cs-task-check ${task.completed ? "done" : ""}`}
                          onClick={() => toggleTask(task.id)}
                          aria-label={task.completed ? "Mark incomplete" : "Complete task"}
                        >
                          {task.completed && <Check size={13} />}
                        </button>
                        <div className="cs-task-info">
                          <strong className={task.completed ? "completed" : ""}>{task.title}</strong>
                          <span>{task.project} <i /> {task.due}</span>
                        </div>
                        <span className={`cs-priority ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                        <button
                          className="cs-icon-button cs-task-more"
                          onClick={() => showToast("Task actions will be available in the Tasks module")}
                          aria-label="Task options"
                        >
                          <MoreHorizontal size={17} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button className="cs-add-task" onClick={() => setNewTaskOpen(true)}>
                    <Plus size={16} /> Add a task
                  </button>
                </div>

                <div className="cs-panel cs-focus-panel">
                  <div className="cs-panel-header">
                    <div>
                      <div className="cs-section-kicker">MAKE TIME COUNT</div>
                      <h2>Focus session</h2>
                      <p>Give your best work your full attention.</p>
                    </div>
                    <div className="cs-panel-icon"><Target size={19} /></div>
                  </div>

                  <div className="cs-focus-display">
                    <div className="cs-focus-ring">
                      <div className="cs-focus-inner">
                        <span>25:00</span>
                        <small>FOCUS TIME</small>
                      </div>
                    </div>
                  </div>

                  <button
                    className="cs-focus-button"
                    onClick={() => navigate("Focus & Productivity")}
                  >
                    <Zap size={16} /> Start focus session
                  </button>
                  <div className="cs-focus-footer">
                    <span><Clock3 size={14} /> 25 min focus</span>
                    <span><Timer size={14} /> 5 min break</span>
                  </div>
                </div>
              </section>

              <section className="cs-bottom-grid">
                <div className="cs-panel cs-project-panel">
                  <div className="cs-panel-header">
                    <div>
                      <div className="cs-section-kicker">YOUR WORK</div>
                      <h2>Active projects</h2>
                    </div>
                    <button className="cs-text-action" onClick={() => navigate("Projects")}>
                      All projects <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="cs-project-list">
                    {projects.map((project) => (
                      <div className="cs-project-row" key={project.name}>
                        <div className={`cs-project-symbol ${project.color}`}>
                          <FolderKanban size={18} />
                        </div>
                        <div className="cs-project-main">
                          <div className="cs-project-title">
                            <strong>{project.name}</strong>
                            <span>{project.tasks}</span>
                          </div>
                          <small>{project.detail}</small>
                          <div className="cs-progress-track">
                            <div
                              className={`cs-progress-fill ${project.color}`}
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>
                        <strong className="cs-project-percent">{project.progress}%</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cs-panel cs-activity-panel">
                  <div className="cs-panel-header">
                    <div>
                      <div className="cs-section-kicker">LATEST UPDATES</div>
                      <h2>Recent activity</h2>
                    </div>
                    <button className="cs-icon-button" onClick={() => showToast("Activity history will be available soon")}>
                      <MoreHorizontal size={18} />
                    </button>
                  </div>

                  <div className="cs-activity-list">
                    <ActivityItem icon={<CheckCircle2 size={16} />} title="Task completed" detail="Prepare weekly progress report" time="Just now" />
                    <ActivityItem icon={<FolderKanban size={16} />} title="Project updated" detail="Website redesign · Progress changed" time="2 hours ago" />
                    <ActivityItem icon={<FileText size={16} />} title="Workspace created" detail="Your personal workspace is ready" time="Today" />
                  </div>
                </div>
              </section>

              <footer className="cs-footer">
                <span>CREWSPACE © {new Date().getFullYear()}</span>
                <span>Designed for better work <span className="cs-footer-star">✦</span></span>
              </footer>
            </>
          ) : (
            <section className="cs-module-placeholder">
              <div className="cs-module-icon">
                {(() => {
                  const found = navigation.flatMap((section) => section.items).find((item) => item.label === activePage);
                  const Icon = found?.icon ?? CircleHelp;
                  return <Icon size={28} />;
                })()}
              </div>
              <div className="cs-eyebrow">CREWSPACE WORKSPACE</div>
              <h1>{activePage}</h1>
              <p>
                This module is part of the CREWSPACE build. Its complete
                functionality will be added in the upcoming implementation batches.
              </p>
              <button className="cs-button" onClick={() => navigate("Overview")}>
                <ChevronLeft size={16} /> Back to overview
              </button>
            </section>
          )}
        </div>
      </section>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="cs-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSearchOpen(false);
            }}
          >
            <motion.div
              className="cs-search-modal"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <div className="cs-search-input-wrap">
                <Search size={20} />
                <input
                  autoFocus
                  placeholder="Search pages and workspace..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                <button className="cs-escape-key" onClick={() => setSearchOpen(false)}>ESC</button>
              </div>
              <div className="cs-search-results">
                <span className="cs-search-label">PAGES</span>
                {searchResults.length ? searchResults.map((result) => (
                  <button key={result} onClick={() => navigate(result)}>
                    <LayoutDashboard size={16} />
                    {result}
                    <ArrowUpRight size={14} />
                  </button>
                )) : <p>No matching pages found.</p>}
              </div>
              <div className="cs-search-hint"><Command size={13} /> K to open search <span>·</span> ESC to close</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {newTaskOpen && (
          <motion.div
            className="cs-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setNewTaskOpen(false);
            }}
          >
            <motion.div
              className="cs-create-modal"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <div className="cs-modal-heading">
                <div>
                  <span className="cs-section-kicker">QUICK CREATE</span>
                  <h2>Create a task</h2>
                </div>
                <button className="cs-icon-button" onClick={() => setNewTaskOpen(false)}><X size={18} /></button>
              </div>
              <label className="cs-field-label" htmlFor="new-task">Task name</label>
              <input
                id="new-task"
                className="cs-modal-input"
                placeholder="What needs to get done?"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") createTask();
                }}
                autoFocus
              />
              <div className="cs-modal-actions">
                <button className="cs-button-secondary" onClick={() => setNewTaskOpen(false)}>Cancel</button>
                <button className="cs-button" onClick={createTask} disabled={!newTask.trim()}>
                  <Plus size={16} /> Create task
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="cs-toast"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <CheckCircle2 size={17} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
  detail,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
  trend: string;
}) {
  return (
    <motion.div
      className="cs-stat-card"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
    >
      <div className="cs-stat-top">
        <span className="cs-stat-icon">{icon}</span>
        <span className="cs-stat-trend">{trend}</span>
      </div>
      <span className="cs-stat-label">{label}</span>
      <strong className="cs-stat-value">{value}</strong>
      <span className="cs-stat-detail">{detail}</span>
    </motion.div>
  );
}

function ActivityItem({
  icon,
  title,
  detail,
  time,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
  time: string;
}) {
  return (
    <div className="cs-activity-item">
      <div className="cs-activity-icon">{icon}</div>
      <div className="cs-activity-copy">
        <strong>{title}</strong>
        <span>{detail}</span>
        <small>{time}</small>
      </div>
    </div>
  );
}
