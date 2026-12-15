const STORAGE_KEY = "kewl-theme";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme, persist: boolean) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;

  const meta = document.getElementById("theme-color");
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#0a1020" : "#f5f7fa");
  }

  document.querySelectorAll<HTMLButtonElement>("[data-theme-choice]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === theme));
  });

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* Storage can be blocked. The choice still applies for this view. */
    }
  }
}

function initTheme() {
  applyTheme(currentTheme(), false);
  document.querySelectorAll<HTMLButtonElement>("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice: Theme = btn.dataset.themeChoice === "dark" ? "dark" : "light";
      applyTheme(choice, true);
    });
  });
}

function initMenu() {
  const button = document.querySelector<HTMLButtonElement>("[data-menu-button]");
  const panel = document.querySelector<HTMLElement>("[data-menu-panel]");
  const label = document.querySelector<HTMLElement>("[data-menu-label]");
  if (!button || !panel || !label) return;

  const main = document.getElementById("main");
  const footer = document.querySelector("footer");

  const setOpen = (open: boolean) => {
    panel.classList.toggle("is-open", open);
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close" : "Menu";
    if (main) main.inert = open;
    if (footer) footer.inert = open;
  };

  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    setOpen(!open);
    if (!open) {
      panel.querySelector<HTMLElement>("a")?.focus();
    }
  });

  panel.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (button.getAttribute("aria-expanded") !== "true") return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!panel.contains(target) && !button.contains(target)) setOpen(false);
  });

  const desktop = window.matchMedia("(min-width: 1024px)");
  desktop.addEventListener("change", () => {
    if (desktop.matches) setOpen(false);
  });
}

initTheme();
initMenu();
