/* DEVORA FRONTEND PROTOTYPE
   Shared interactions, theme persistence, accessible modals, and simulated workflow. */
const STORAGE_KEY = "devora_projects_v1";
const PROFILE_KEY = "devora_profile_v1";
const SESSION_KEY = "devora_session_v1";
const THEME_KEY = "devora_theme_v1";

const ICONS = {
  folder: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
  arrowRight: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  external: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
  trash: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  planner: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
  designer: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-9 4.5 9 4.5 9-4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>`,
  coder: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  tester: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>`,
  debugger: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
  plus: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`
};

function getStoredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return "light";
  } catch (error) {
    return "light";
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.warn("Could not save localStorage key:", key, error);
    return false;
  }
}

function storageRemove(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn("Could not remove localStorage key:", key, error);
    return false;
  }
}

function applyTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", normalized === "dark" ? "#0B1220" : "#F6F8FC");
  }
  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    const label = toggleBtn.querySelector(".theme-toggle-label");
    if (label) label.textContent = normalized === "dark" ? "Dark" : "Light";
    toggleBtn.setAttribute("aria-pressed", normalized === "dark" ? "true" : "false");
    toggleBtn.setAttribute("aria-label", normalized === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

function initTheme() {
  applyTheme(getStoredTheme());
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;
  toggleBtn.addEventListener("click", () => {
    const nextTheme = getStoredTheme() === "dark" ? "light" : "dark";
    const saved = storageSet(THEME_KEY, nextTheme);
    if (!saved) {
      showToast("Theme applied for now, but could not be saved in this browser.");
    }
    applyTheme(nextTheme);
  });
}

applyTheme(getStoredTheme());

function readProjects() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Could not read saved projects:", error);
    return [];
  }
}

function saveProjects(projects) {
  return storageSet(STORAGE_KEY, JSON.stringify(projects));
}

function readProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (parsed === null) return null;
    if (typeof parsed !== "object" || Array.isArray(parsed)) {
      console.warn("Invalid demo profile data found. Clearing corrupted profile.");
      storageRemove(PROFILE_KEY);
      return null;
    }
    return parsed;
  } catch (error) {
    console.warn("Could not read saved demo profile:", error);
    // Corrupted/invalid JSON should not persist and break the demo experience.
    try {
      storageRemove(PROFILE_KEY);
    } catch (cleanupError) {
      console.warn("Could not clear corrupted demo profile:", cleanupError);
    }
    return null;
  }
}

function makeId() {
  return "DVR-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 5).toUpperCase();
}

function safeDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function safeTime(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function escapeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function showToast(message) {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

/* Accessible In-App Modals (keyboard focus trap, Escape key, focus restoration) */
function openModal({
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  danger = false,
  isPrompt = false,
  inputValue = "",
  inputPlaceholder = "",
  maxLength = 70
}) {
  return new Promise(resolve => {
    const previouslyFocused = document.activeElement;
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";

    const titleId = "modalTitle-" + Date.now();
    const descId = "modalDesc-" + Date.now();

    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="${titleId}" aria-describedby="${descId}">
        <div class="modal-header">
          <h3 id="${titleId}">${escapeText(title)}</h3>
          <p id="${descId}">${escapeText(message)}</p>
        </div>
        ${isPrompt ? `<input class="modal-input" type="text" value="${escapeText(inputValue)}" placeholder="${escapeText(inputPlaceholder)}" maxlength="${maxLength}" aria-label="${escapeText(title)}">` : ""}
        <div class="modal-footer">
          <button type="button" class="button button-quiet button-sm" data-modal-cancel>${escapeText(cancelText)}</button>
          <button type="button" class="button ${danger ? "button-danger" : "button-primary"} button-sm" data-modal-confirm>${escapeText(confirmText)}</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const dialog = backdrop.querySelector(".modal-dialog");
    const cancelBtn = backdrop.querySelector("[data-modal-cancel]");
    const confirmBtn = backdrop.querySelector("[data-modal-confirm]");
    const input = backdrop.querySelector(".modal-input");

    function getFocusable() {
      return [...dialog.querySelectorAll('button, input, [href], select, textarea, [tabindex]:not([tabindex="-1"])')];
    }

    function cleanup(result) {
      document.removeEventListener("keydown", onKeyDown);
      backdrop.remove();
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
      resolve(result);
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        cleanup(isPrompt ? null : false);
        return;
      }
      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) cleanup(isPrompt ? null : false);
    });
    cancelBtn.addEventListener("click", () => cleanup(isPrompt ? null : false));
    confirmBtn.addEventListener("click", () => {
      if (isPrompt) {
        const val = input.value.trim();
        cleanup(val || null);
      } else {
        cleanup(true);
      }
    });
    if (input) {
      input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          event.preventDefault();
          confirmBtn.click();
        }
      });
      input.focus();
      input.select();
    } else {
      (danger ? cancelBtn : confirmBtn).focus();
    }
  });
}

function openConfirmModal(options) {
  return openModal({ ...options, isPrompt: false });
}

function openPromptModal(options) {
  return openModal({ ...options, isPrompt: true });
}

function projectStatusClass(status) {
  return status === "Completed" ? "completed" : status === "Draft" ? "draft" : "";
}

function projectStatusLabel(status) {
  if (status === "Completed") return "Completed";
  if (status === "Draft") return "Draft";
  return "Active - In progress";
}

function projectCard(project, compact = false) {
  const rawStatus = project.status || "Draft";
  const statusLabel = escapeText(projectStatusLabel(rawStatus));
  const statusClass = projectStatusClass(rawStatus);
  return `<div class="${compact ? "recent-item" : "project-item"}">
    <span class="project-glyph">${ICONS.folder}</span>
    <div class="${compact ? "recent-item-main" : "project-item-main"}">
      <strong>${escapeText(project.name)}</strong>
      <small>${escapeText(project.type || "Web application")} - Updated ${safeDate(project.updatedAt)}</small>
    </div>
    <span class="status-pill ${statusClass}">${statusLabel}</span>
    ${compact
      ? `<a class="text-link" href="project.html?id=${encodeURIComponent(project.id)}">Open ${ICONS.arrowRight}</a>`
      : `<div class="item-actions">
          <a class="icon-button" href="project.html?id=${encodeURIComponent(project.id)}">Open project ${ICONS.external}</a>
          <button class="icon-button danger" data-delete="${escapeText(project.id)}" type="button">${ICONS.trash} Delete</button>
        </div>`}
  </div>`;
}

function initNavigation() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === page) link.classList.add("active");
  });

  // Mobile sidebar drawer
  const sidebar = document.getElementById("appSidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebarClose = document.getElementById("sidebarClose");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  function setSidebarOpen(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("open", open);
    sidebarOverlay?.classList.toggle("open", open);
    sidebarToggle?.setAttribute("aria-expanded", open ? "true" : "false");
  }

  sidebarToggle?.addEventListener("click", () => setSidebarOpen(!sidebar?.classList.contains("open")));
  sidebarClose?.addEventListener("click", () => setSidebarOpen(false));
  sidebarOverlay?.addEventListener("click", () => setSidebarOpen(false));
  sidebar?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setSidebarOpen(false));
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setSidebarOpen(false);
  });

  // Dynamic profile badge from local demo profile
  const profileButton = document.getElementById("profileButton");
  const profileMenu = document.getElementById("profileMenu");
  const profile = readProfile();

  if (profileButton) {
    const initial = profile?.name?.trim()?.charAt(0)?.toUpperCase() || "D";
    profileButton.textContent = initial;
  }
  const profileNameEl = document.getElementById("profileName");
  const profileEmailEl = document.getElementById("profileEmail");
  if (profileNameEl) profileNameEl.textContent = profile?.name?.trim() || "Demo Workspace";
  if (profileEmailEl) profileEmailEl.textContent = profile?.email?.trim() || "Local browser profile";

  if (profileButton && profileMenu) {
    profileButton.addEventListener("click", () => {
      const isHidden = profileMenu.classList.toggle("hidden");
      profileButton.setAttribute("aria-expanded", isHidden ? "false" : "true");
    });
    document.addEventListener("click", event => {
      if (!profileButton.contains(event.target) && !profileMenu.contains(event.target)) {
        profileMenu.classList.add("hidden");
        profileButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Logout clears ONLY the session key, preserving saved projects and profile data
  document.querySelectorAll('[data-action="logout"]').forEach(button => button.addEventListener("click", () => {
    storageRemove(SESSION_KEY);
    window.location.href = "login.html";
  }));
  document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());
}

function initChat() {
  const launcher = document.getElementById("chatLauncher");
  const panel = document.getElementById("chatPanel");
  const close = document.getElementById("chatClose");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  if (!launcher || !panel || !form || !messages) return;

  launcher.addEventListener("click", () => panel.classList.toggle("hidden"));
  close?.addEventListener("click", () => panel.classList.add("hidden"));

  function handleQuestion(question) {
    const trimmed = question.trim();
    if (!trimmed) return;
    addChatMessage(trimmed, "user");
    const lower = trimmed.toLowerCase();
    let reply = "I'm a frontend demo assistant. In this prototype, project data and workflow progress are simulated in your browser.";
    if (lower.includes("history") || lower.includes("project")) {
      reply = "Open History from the left sidebar to search, filter (Draft, Active, Completed), sort, or reopen your saved projects.";
    } else if (lower.includes("new") || lower.includes("requirement") || lower.includes("draft")) {
      reply = "Choose New project in the sidebar, describe what you want to build, and either Save as draft or Start AI workflow.";
    } else if (lower.includes("agent") || lower.includes("progress")) {
      reply = "The workspace simulates five specialized stages: Planner, Designer, Coder, Tester, and Debugger. No real AI API is connected yet.";
    } else if (lower.includes("data") || lower.includes("save") || lower.includes("storage")) {
      reply = "Your projects, theme, and demo profile are stored locally in your browser via localStorage. Nothing is sent to a remote server.";
    }
    setTimeout(() => addChatMessage(reply, "bot"), 320);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value;
    input.value = "";
    handleQuestion(question);
  });

  panel.querySelectorAll("[data-chat-prompt]").forEach(chip => {
    chip.addEventListener("click", () => handleQuestion(chip.dataset.chatPrompt || chip.textContent));
  });

  function addChatMessage(text, type) {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble " + type;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }
}

function initDashboard() {
  const total = document.getElementById("metricTotal");
  if (!total) return;

  const profile = readProfile();
  const welcomeName = document.getElementById("welcomeUserName");
  if (welcomeName && profile?.name?.trim()) {
    welcomeName.textContent = ", " + profile.name.trim();
  }

  const projects = readProjects();
  const completed = projects.filter(p => p.status === "Completed").length;
  const active = projects.filter(p => p.status === "In progress").length;
  const overallProgress = projects.length
    ? Math.round(projects.reduce((sum, p) => sum + (Number(p.progress) || 0), 0) / projects.length)
    : 0;

  total.textContent = projects.length;
  const completedEl = document.getElementById("metricCompleted");
  const activeEl = document.getElementById("metricActive");
  const overall = document.getElementById("metricOverallProgress");
  if (completedEl) completedEl.textContent = completed;
  if (activeEl) activeEl.textContent = active;
  if (overall) overall.textContent = overallProgress + "%";

  const recent = document.getElementById("recentProjects");
  if (!recent) return;
  recent.innerHTML = projects.length
    ? projects.slice().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 4).map(p => projectCard(p, true)).join("")
    : `<div class="empty-state empty-state-premium">
        <div class="empty-symbol">${ICONS.planner}</div>
        <p class="eyebrow">YOUR COMMAND STUDIO IS READY</p>
        <h3>No projects yet</h3>
        <p class="muted">Launch your first requirement and DEVORA will organize it into a clear, simulated multi-agent workflow - from planning to debugging.</p>
        <div class="empty-actions">
          <a class="button button-primary" href="new-project.html">Create your first project</a>
          <a class="button button-quiet" href="about.html">See how DEVORA works</a>
        </div>
        <div class="empty-guidance" aria-label="Getting started tips">
          <span><i></i>Name your idea</span>
          <span><i></i>Describe the requirement</span>
          <span><i></i>Watch the workflow simulation</span>
        </div>
      </div>`;
}

function initHistory() {
  const list = document.getElementById("historyList");
  if (!list) return;
  const search = document.getElementById("historySearch");
  const status = document.getElementById("historyStatus");
  const sort = document.getElementById("historySort");
  const empty = document.getElementById("historyEmpty");
  const resetBtn = document.getElementById("resetHistoryFilters");

  function render() {
    let projects = readProjects();
    const query = search.value.trim().toLowerCase();
    projects = projects.filter(p => ((p.name || "") + " " + (p.requirement || "") + " " + (p.technology || "")).toLowerCase().includes(query));
    if (status.value !== "all") projects = projects.filter(p => p.status === status.value);
    if (sort.value === "newest") projects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    else if (sort.value === "oldest") projects.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    else if (sort.value === "name") projects.sort((a, b) => a.name.localeCompare(b.name));
    else projects.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    const all = readProjects();
    document.getElementById("historyTotal").textContent = all.length;
    document.getElementById("historyCompleted").textContent = all.filter(p => p.status === "Completed").length;
    document.getElementById("historyActive").textContent = all.filter(p => p.status === "In progress").length;

    list.innerHTML = projects.map(p => projectCard(p)).join("");
    empty.classList.toggle("hidden", projects.length > 0);
    if (resetBtn) {
      const hasFilters = query.length > 0 || status.value !== "all";
      resetBtn.classList.toggle("hidden", !(all.length > 0 && hasFilters && projects.length === 0));
    }
  }

  [search, status, sort].forEach(control => control.addEventListener("input", render));
  resetBtn?.addEventListener("click", () => {
    search.value = "";
    status.value = "all";
    render();
  });

  list.addEventListener("click", async event => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    const id = button.dataset.delete;
    const target = readProjects().find(p => p.id === id);
    const confirmed = await openConfirmModal({
      title: "Delete project?",
      message: `This will permanently remove "${target?.name || "this project"}" from your browser's localStorage.`,
      confirmText: "Delete project",
      danger: true
    });
    if (!confirmed) return;
    saveProjects(readProjects().filter(p => p.id !== id));
    render();
    showToast("Project deleted.");
  });
  render();
}

function initNewProject() {
  const form = document.getElementById("projectForm");
  if (!form) return;

  const reqInput = document.getElementById("projectRequirement");
  const reqCounter = document.getElementById("reqCounter");
  const techInput = document.getElementById("projectTech");
  const draftBtn = document.getElementById("saveDraftBtn");

  function updateCounter() {
    if (!reqInput || !reqCounter) return;
    const len = reqInput.value.trim().length;
    reqCounter.textContent = `${len} / 20 min`;
    reqCounter.style.color = len >= 20 ? "var(--status-success-text)" : "var(--text-muted)";
  }

  reqInput?.addEventListener("input", updateCounter);
  updateCounter();

  document.querySelectorAll("[data-tech-chip]").forEach(chip => {
    chip.addEventListener("click", () => {
      const value = chip.dataset.techChip;
      if (!techInput || !value) return;
      const existing = techInput.value.split(",").map(s => s.trim()).filter(Boolean);
      if (!existing.includes(value)) {
        existing.push(value);
        techInput.value = existing.join(", ");
      }
      techInput.focus();
    });
  });

  function createAndSaveProject(asDraft) {
    const nameInput = document.getElementById("projectName");
    const name = nameInput ? nameInput.value.trim() : "";
    const requirement = reqInput ? reqInput.value.trim() : "";
    const minRequirementLength = 20;

    if (!name) {
      showToast("Please enter a project name.");
      if (nameInput) nameInput.focus();
      return;
    }

    if (asDraft) {
      // Drafts are flexible, but if the user started typing a requirement, require the same minimum length.
      if (requirement.length > 0 && requirement.length < minRequirementLength) {
        showToast(`Draft requirement is too short. Use at least ${minRequirementLength} characters, or leave it blank.`);
        if (reqInput) reqInput.focus();
        return;
      }
    } else {
      if (requirement.length < minRequirementLength) {
        showToast(`Please describe your requirement in at least ${minRequirementLength} characters before starting the workflow.`);
        if (reqInput) reqInput.focus();
        return;
      }
    }
    const now = new Date().toISOString();
    const project = {
      id: makeId(),
      name,
      requirement: requirement || "Draft requirement - add full project details before running the workflow.",
      type: document.getElementById("projectType").value,
      technology: techInput.value.trim(),
      notes: document.getElementById("projectNotes").value.trim(),
      status: asDraft ? "Draft" : "In progress",
      progress: 0,
      completedStages: 0,
      activeStage: -1,
      createdAt: now,
      updatedAt: now,
      currentAgent: asDraft ? "Not started (Draft)" : "Planner",
      outputs: {},
      activityLog: asDraft
        ? [{ time: now, agent: "Workspace", message: "Project saved as Draft (simulated workflow not started)." }]
        : []
    };
    const projects = readProjects();
    projects.unshift(project);
    const saved = saveProjects(projects);
    if (!saved) {
      showToast(asDraft ? "Draft could not be saved. Please try again." : "Project could not be created. Please try again.");
      return;
    }
    window.location.href = asDraft
      ? "project.html?id=" + encodeURIComponent(project.id)
      : "project.html?id=" + encodeURIComponent(project.id) + "&run=1";
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    createAndSaveProject(false);
  });

  draftBtn?.addEventListener("click", () => {
    // Skip native form "required" constraints for draft saves (drafts are intentionally flexible).
    createAndSaveProject(true);
  });
}

const AGENTS = [
  { name: "Planning", role: "Planner", icon: ICONS.planner, desc: "Understanding requirements and preparing a development roadmap.", output: "Requirement summary and milestone plan" },
  { name: "Design", role: "Designer", icon: ICONS.designer, desc: "Organizing the solution structure, data model and user experience.", output: "Architecture and interface outline" },
  { name: "Coding", role: "Coder", icon: ICONS.coder, desc: "Preparing a proposed source-code structure and implementation tasks.", output: "Source structure and implementation notes" },
  { name: "Testing", role: "Tester", icon: ICONS.tester, desc: "Preparing test scenarios and quality checks for the project.", output: "Test checklist and validation plan" },
  { name: "Debugging", role: "Debugger", icon: ICONS.debugger, desc: "Reviewing likely risks and suggesting fixes before handoff.", output: "Risk review and debugging notes" }
];

function buildSimulatedOutput(agentName, project) {
  const projName = project.name || "this project";
  const projType = project.type || "Web application";
  const tech = project.technology || "standard web stack";

  if (agentName === "Planning") {
    return {
      summary: `Simulated prototype plan prepared for "${projName}" (${projType}).`,
      bullets: [
        "Captured core user problem and functional goals from the requirement brief.",
        `Scoped initial MVP deliverables tailored for a ${projType.toLowerCase()}.`,
        "Defined 3 milestone checkpoints: Foundation, Core Features, and Verification."
      ]
    };
  }
  if (agentName === "Design") {
    return {
      summary: `Simulated architecture & UI outline drafted using ${tech}.`,
      bullets: [
        "Mapped primary user views, navigation flow, and component hierarchy.",
        "Outlined core data entities and state persistence boundaries.",
        "Planned responsive layout breakpoints for desktop and mobile viewports."
      ]
    };
  }
  if (agentName === "Coding") {
    return {
      summary: `Simulated implementation blueprint prepared (${tech}). No real source files are compiled in this frontend prototype.`,
      bullets: [
        "Proposed modular folder layout separating UI components, styles, and state.",
        "Outlined core feature handlers, form validation, and error states.",
        "Marked API integration points as mock/local adapters for prototype testing."
      ]
    };
  }
  if (agentName === "Testing") {
    return {
      summary: "Simulated QA checklist generated. No automated tests were executed in the browser.",
      bullets: [
        "Verify required form validation and empty-state rendering.",
        "Check responsive layout and keyboard navigation across viewports.",
        "Validate localStorage read/write persistence and edge-case inputs."
      ]
    };
  }
  return {
    summary: "Simulated risk review completed. No real code execution or automated patching was performed.",
    bullets: [
      "Flagged potential browser storage limits and missing input edge cases.",
      "Recommended adding backend authentication before any production rollout.",
      "Confirmed prototype disclaimers remain visible on simulated outputs."
    ]
  };
}

function initProject() {
  const title = document.getElementById("projectTitle");
  if (!title) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  let projects = readProjects();
  let project = projects.find(p => p.id === id);

  if (!project) {
    title.textContent = "Project not found";
    const descriptionEl = document.getElementById("projectDescription");
    const workflowStepsEl = document.getElementById("workflowSteps");
    const outputSectionsEl = document.getElementById("outputSections");
    if (descriptionEl) descriptionEl.textContent = "This project may have been deleted or is not saved in this browser.";
    if (workflowStepsEl) workflowStepsEl.innerHTML = "";
    if (outputSectionsEl) outputSectionsEl.innerHTML = `<p class="muted">Return to <a class="text-link" href="history.html">Project History</a>.</p>`;
    return;
  }

  let activeTimer = null;
  let runToken = 0;

  function normalizeInterruptedWorkflow() {
    if (!project || project.status !== "In progress") return false;

    const completedCount = typeof project.completedStages === "number" ? project.completedStages : 0;
    const progressVal = Number(project.progress) || 0;
    const isIncomplete = progressVal < 100 || completedCount < AGENTS.length;
    const hasActiveStage = typeof project.activeStage === "number" && project.activeStage >= 0;
    const hasRunEvidence =
      progressVal > 0 ||
      completedCount > 0 ||
      hasActiveStage ||
      (Array.isArray(project.activityLog) && project.activityLog.length > 0) ||
      (project.outputs && typeof project.outputs === "object" && Object.keys(project.outputs).length > 0);

    if (!isIncomplete || !hasRunEvidence) return false;

    const now = new Date().toISOString();
    const message = "Workflow paused because the page was refreshed before the simulated run finished. Click Restart demo to run it again.";
    const activityLog = Array.isArray(project.activityLog) ? project.activityLog : [];
    const lastEntry = activityLog[activityLog.length - 1];
    const alreadyNormalized =
      project.activeStage === -1 &&
      project.currentAgent === "Paused (page refreshed)" &&
      lastEntry?.message === message;

    if (alreadyNormalized) return false;

    project.activeStage = -1;
    project.currentAgent = "Paused (page refreshed)";
    project.updatedAt = now;
    project.activityLog = activityLog;

    if (!lastEntry || lastEntry.message !== message) {
      project.activityLog.push({ time: now, agent: "Studio", message });
    }

    const saved = saveProjects(projects);
    if (!saved) {
      showToast("Workflow state could not be saved in this browser.");
    }
    return true;
  }

  function refreshProject() {
    projects = readProjects();
    project = projects.find(p => p.id === id);
    if (!project) return;

    title.textContent = project.name;
    document.getElementById("projectId").textContent = project.id;
    document.getElementById("projectDescription").textContent = (project.type || "Web application") + " - " + (project.technology || "Technology not specified");

    const status = document.getElementById("projectStatus");
    const rawStatus = project.status || "Draft";
    status.textContent = projectStatusLabel(rawStatus);
    status.className = "status-pill " + projectStatusClass(rawStatus);

    document.getElementById("fullRequirement").textContent = project.requirement;
    const notesEl = document.getElementById("detailNotes");
    if (notesEl) {
      notesEl.textContent = project.notes?.trim() || "No additional notes provided.";
    }
    document.getElementById("detailType").textContent = project.type || "Web application";
    document.getElementById("detailTech").textContent = project.technology || "Not specified";
    document.getElementById("detailCreated").textContent = safeDate(project.createdAt);
    document.getElementById("detailUpdated").textContent = safeDate(project.updatedAt);

    const progressVal = project.progress || 0;
    document.getElementById("progressPercent").textContent = progressVal + "%";
    document.getElementById("progressLabel").textContent =
      rawStatus === "Completed"
        ? "Simulated workflow completed"
        : rawStatus === "Draft"
        ? "Saved as Draft - workflow not started yet"
        : "Current agent: " + (project.currentAgent || "Planner");
    document.getElementById("overallProgress").style.width = progressVal + "%";

    const restartBtn = document.getElementById("restartWorkflow");
    if (restartBtn) {
      if (rawStatus === "Draft") {
        restartBtn.textContent = "Start AI workflow";
        restartBtn.className = "button button-primary";
      } else {
        restartBtn.textContent = "Restart demo";
        restartBtn.className = "button button-outline";
      }
    }

    const completedCount = typeof project.completedStages === "number"
      ? project.completedStages
      : rawStatus === "Completed" ? AGENTS.length : 0;
    const activeIdx = typeof project.activeStage === "number" ? project.activeStage : -1;

    document.getElementById("workflowSteps").innerHTML = AGENTS.map((agent, index) => {
      const state = index < completedCount ? "done" : index === activeIdx ? "active" : "";
      const label = state === "done" ? "Completed" : state === "active" ? "Working now (Simulated)" : "Waiting";
      return `<div class="workflow-step ${state}">
        <span class="step-icon">${agent.icon}</span>
        <strong>${agent.name}</strong>
        <small>${label}</small>
      </div>`;
    }).join("");

    document.getElementById("outputSections").innerHTML = AGENTS.map((agent, index) => {
      const ready = index < completedCount;
      const storedOutput = project.outputs?.[agent.name];
      let bodyHtml = "";
      if (storedOutput && typeof storedOutput === "object") {
        const bullets = Array.isArray(storedOutput.bullets)
          ? `<ul class="output-preview-list">${storedOutput.bullets.map(b => `<li>${escapeText(b)}</li>`).join("")}</ul>`
          : "";
        bodyHtml = `<p>${escapeText(storedOutput.summary || "")}</p>${bullets}`;
      } else {
        const text = typeof storedOutput === "string"
          ? storedOutput
          : "This section will be prepared when the " + agent.name.toLowerCase() + " stage completes.";
        bodyHtml = `<p>${escapeText(text)}</p>`;
      }
      return `<div class="output-card ${ready ? "ready" : ""}">
        <div class="output-card-head">
          <h4>${agent.output}</h4>
          <span class="output-state">${ready ? "Ready (Simulated)" : "Pending"}</span>
        </div>
        ${bodyHtml}
      </div>`;
    }).join("");

    const logList = document.getElementById("activityLogList");
    if (logList) {
      const logs = Array.isArray(project.activityLog) ? project.activityLog : [];
      logList.innerHTML = logs.length
        ? logs.map(entry => `<div class="log-entry">
            <span class="log-time">${safeTime(entry.time)}</span>
            <span class="log-agent">[${escapeText(entry.agent)}]</span>
            <span class="log-msg">${escapeText(entry.message)}</span>
          </div>`).join("")
        : `<div class="log-entry"><span class="log-msg">No simulated workflow events recorded yet.</span></div>`;
      logList.scrollTop = logList.scrollHeight;
    }
  }

  function runWorkflow() {
    if (activeTimer) clearTimeout(activeTimer);
    const currentRun = ++runToken;
    let stage = 0;

    project.status = "In progress";
    project.progress = 0;
    project.completedStages = 0;
    project.activeStage = 0;
    project.currentAgent = AGENTS[0].role;
    project.outputs = {};
    project.activityLog = [
      { time: new Date().toISOString(), agent: "Studio", message: `Initialized simulated multi-agent pipeline for "${project.name}".` }
    ];
    project.updatedAt = new Date().toISOString();
    saveProjects(projects);
    refreshProject();

    const stepStart = () => {
      if (currentRun !== runToken) return;
      if (stage >= AGENTS.length) {
        project.status = "Completed";
        project.progress = 100;
        project.completedStages = AGENTS.length;
        project.activeStage = -1;
        project.currentAgent = "All agents completed";
        project.updatedAt = new Date().toISOString();
        project.activityLog.push({
          time: project.updatedAt,
          agent: "Studio",
          message: "Simulated workflow completed. Review generated prototype previews below."
        });
        saveProjects(projects);
        refreshProject();
        return;
      }

      const agent = AGENTS[stage];
      const now = new Date().toISOString();
      project.activeStage = stage;
      project.currentAgent = agent.role;
      project.completedStages = stage;
      project.progress = Math.round((stage / AGENTS.length) * 100);
      project.updatedAt = now;
      project.activityLog.push({
        time: now,
        agent: agent.role,
        message: `${agent.role} started ${agent.name.toLowerCase()} stage (simulated)...`
      });
      saveProjects(projects);
      refreshProject();

      activeTimer = window.setTimeout(() => {
        if (currentRun !== runToken) return;
        const doneTime = new Date().toISOString();
        project.outputs[agent.name] = buildSimulatedOutput(agent.name, project);
        project.completedStages = stage + 1;
        project.progress = Math.round(((stage + 1) / AGENTS.length) * 100);
        project.updatedAt = doneTime;
        project.activityLog.push({
          time: doneTime,
          agent: agent.role,
          message: `${agent.role} finished ${agent.output.toLowerCase()}.`
        });
        stage++;
        if (stage >= AGENTS.length) {
          stepStart();
        } else {
          saveProjects(projects);
          refreshProject();
          activeTimer = window.setTimeout(stepStart, 350);
        }
      }, 1100);
    };

    stepStart();
  }

  const wasInterrupted = normalizeInterruptedWorkflow();
  refreshProject();
  if (!wasInterrupted && params.get("run") === "1" && project.status !== "Draft" && (project.progress || 0) === 0) {
    runWorkflow();
  }

  const restartWorkflowBtn = document.getElementById("restartWorkflow");
  const renameProjectBtn = document.getElementById("renameProject");
  const deleteProjectBtn = document.getElementById("deleteProject");

  restartWorkflowBtn?.addEventListener("click", async () => {
    if (project.status === "Draft") {
      runWorkflow();
      showToast("Simulated workflow started.");
      return;
    }
    const confirmed = await openConfirmModal({
      title: "Restart simulated workflow?",
      message: "This will reset and re-run the 5 simulated agent stages for this project.",
      confirmText: "Restart workflow"
    });
    if (confirmed) runWorkflow();
  });

  renameProjectBtn?.addEventListener("click", async () => {
    const newName = await openPromptModal({
      title: "Rename project",
      message: "Enter a new name for this project:",
      inputValue: project.name,
      inputPlaceholder: "Project name",
      confirmText: "Save name"
    });
    if (!newName) return;
    project.name = newName.slice(0, 70);
    project.updatedAt = new Date().toISOString();
    const saved = saveProjects(projects);
    if (!saved) {
      showToast("Project rename could not be saved. Please try again.");
      return;
    }
    refreshProject();
    showToast("Project renamed.");
  });

  deleteProjectBtn?.addEventListener("click", async () => {
    const confirmed = await openConfirmModal({
      title: "Delete project?",
      message: `Are you sure you want to permanently delete "${project.name}" from this browser?`,
      confirmText: "Delete project",
      danger: true
    });
    if (!confirmed) return;
    if (activeTimer) clearTimeout(activeTimer);
    const saved = saveProjects(readProjects().filter(p => p.id !== id));
    if (!saved) {
      showToast("Project could not be deleted. Please try again.");
      return;
    }
    window.location.href = "history.html";
  });
}

function initPasswordToggles() {
  document.querySelectorAll("[data-password-toggle]").forEach(button => {
    const input = document.getElementById(button.dataset.passwordToggle);
    if (!input) return;
    button.addEventListener("click", () => {
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      button.textContent = isHidden ? "Hide" : "Show";
      button.setAttribute("aria-pressed", isHidden ? "true" : "false");
      button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
  });
}

function initAuth() {
  const login = document.getElementById("loginForm");
  const signup = document.getElementById("signupForm");

  if (signup) {
    signup.addEventListener("submit", event => {
      event.preventDefault();
      const nameInput = document.getElementById("signupName");
      const emailInput = document.getElementById("signupEmail");
      const profile = {
        name: nameInput ? nameInput.value.trim() : "",
        email: emailInput ? emailInput.value.trim() : ""
      };
      const profileSaved = storageSet(PROFILE_KEY, JSON.stringify(profile));
      const sessionSaved = storageSet(SESSION_KEY, "demo");
      if (!profileSaved || !sessionSaved) {
        showToast("Could not save your demo account in this browser. Please try again.");
        return;
      }
      window.location.href = "dashboard.html";
    });
  }

  if (login) {
    const alertBox = document.getElementById("loginAlert");
    const clearProfileBtn = document.getElementById("clearDemoProfile");

    function updateClearButton() {
      if (!clearProfileBtn) return;
      const existing = readProfile();
      clearProfileBtn.classList.toggle("hidden", !existing);
    }
    updateClearButton();

    clearProfileBtn?.addEventListener("click", async () => {
      const confirmed = await openConfirmModal({
        title: "Clear demo profile?",
        message: "This removes only your saved demo profile and session. All saved projects will be preserved.",
        confirmText: "Clear profile",
        danger: true
      });
      if (!confirmed) return;
      const profileRemoved = storageRemove(PROFILE_KEY);
      const sessionRemoved = storageRemove(SESSION_KEY);
      if (!profileRemoved || !sessionRemoved) {
        showToast("Could not fully clear the demo profile. Please try again.");
        return;
      }
      if (alertBox) {
        alertBox.classList.add("hidden");
        alertBox.textContent = "";
      }
      updateClearButton();
      showToast("Demo profile cleared. Saved projects were kept.");
    });

    login.addEventListener("submit", event => {
      event.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const profile = readProfile();
      if (profile && profile.email.toLowerCase() !== email.toLowerCase()) {
        const msg = `This browser has a saved demo profile for "${profile.email}". Use that email or clear the demo profile below.`;
        if (alertBox) {
          alertBox.textContent = msg;
          alertBox.classList.remove("hidden");
        }
        showToast("Demo profile email mismatch.");
        return;
      }
      if (alertBox) alertBox.classList.add("hidden");
      const sessionSaved = storageSet(SESSION_KEY, "demo");
      if (!sessionSaved) {
        showToast("Could not start the demo session in this browser. Please try again.");
        return;
      }
      window.location.href = "dashboard.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initChat();
  initDashboard();
  initHistory();
  initNewProject();
  initProject();
  initPasswordToggles();
  initAuth();
});
