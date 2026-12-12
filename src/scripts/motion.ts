/**
 * Coreografia de movimento do site (Motion — API vanilla).
 * - Re-inicializa a cada navegação (Astro View Transitions: astro:page-load)
 * - Limpa observers/scroll handlers antes do swap
 * - Respeita prefers-reduced-motion (sem reveals/parallax; trocas instantâneas)
 */
import { animate, inView, scroll, stagger, hover } from "motion";

type Cleanup = () => void;

const EASE = [0.16, 1, 0.3, 1] as const;
const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => reduceQuery.matches;

let cleanups: Cleanup[] = [];
const track = (fn: Cleanup | void) => {
  if (fn) cleanups.push(fn);
};

declare global {
  interface Window {
    __gpdMotion?: boolean;
  }
}
window.__gpdMotion = true;

/* ------------------------------------------------------------------ */
/* Reveals                                                             */
/* ------------------------------------------------------------------ */

const variants: Record<string, Record<string, number[]>> = {
  up: { opacity: [0, 1], y: [28, 0] },
  fade: { opacity: [0, 1] },
  left: { opacity: [0, 1], x: [-28, 0] },
  right: { opacity: [0, 1], x: [28, 0] },
  scale: { opacity: [0, 1], scale: [0.94, 1] },
};

const keyframesFor = (el: Element) =>
  variants[(el as HTMLElement).dataset.reveal || "up"] ?? variants.up;

function showAll() {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    el.style.opacity = "1";
  });
}

function initReveals() {
  if (reduced()) return showAll();

  // Grupos com stagger
  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
    track(
      inView(
        group,
        () => {
          const items = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
          items.forEach((el, i) => {
            animate(el, keyframesFor(el), {
              duration: 0.8,
              ease: EASE,
              delay: stagger(0.08, { startDelay: Number(group.dataset.stagger) || 0 })(i, items.length),
            });
          });
        },
        { amount: 0.15 },
      ),
    );
  });

  // Elementos avulsos
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (el.closest("[data-stagger]")) return;
    track(
      inView(
        el,
        () => {
          animate(el, keyframesFor(el), { duration: 0.85, ease: EASE });
        },
        { amount: 0.25 },
      ),
    );
  });
}

/* ------------------------------------------------------------------ */
/* Scroll choreography                                                 */
/* ------------------------------------------------------------------ */

function initScroll() {
  const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
  if (bar) {
    track(scroll(animate(bar, { scaleX: [0, 1] }, { ease: "linear" })));
  }

  if (reduced()) return;

  // Parallax na foto do hero
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const photo = document.querySelector<HTMLElement>("[data-parallax]");
  if (hero && photo) {
    track(
      scroll(animate(photo, { y: [0, 90], scale: [1, 1.04] }, { ease: "linear" }), {
        target: hero,
        offset: ["start start", "end start"],
      }),
    );
  }

  // Faixa da arte: entra com clip + escala e assenta conforme o scroll
  const banner = document.querySelector<HTMLElement>("[data-banner]");
  const bannerImg = document.querySelector<HTMLElement>("[data-banner-img]");
  if (banner && bannerImg) {
    track(
      scroll(
        animate(banner, { clipPath: ["inset(12% 8% 12% 8% round 24px)", "inset(0% 0% 0% 0% round 24px)"] }, { ease: "linear" }),
        { target: banner, offset: ["start end", "center 65%"] },
      ),
    );
    track(
      scroll(animate(bannerImg, { scale: [1.18, 1] }, { ease: "linear" }), {
        target: banner,
        offset: ["start end", "end start"],
      }),
    );
  }

  // Linha da timeline "desenhando" conforme o scroll
  const line = document.querySelector<HTMLElement>("[data-timeline-line]");
  const timeline = document.querySelector<HTMLElement>("[data-timeline]");
  if (line && timeline) {
    track(
      scroll(animate(line, { scaleY: [0, 1] }, { ease: "linear" }), {
        target: timeline,
        offset: ["start 75%", "end 60%"],
      }),
    );
  }
}

/* ------------------------------------------------------------------ */
/* Tilt (microinteração com Motion hover gesture)                       */
/* ------------------------------------------------------------------ */

function initTilt() {
  if (reduced() || !window.matchMedia("(hover: hover)").matches) return;

  track(
    hover("[data-tilt]", (el) => {
      const target = el as HTMLElement;
      const max = Number(target.dataset.tilt) || 6;
      const onMove = (e: PointerEvent) => {
        const r = target.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        animate(
          target,
          { rotateY: px * max, rotateX: -py * max, y: -4, transformPerspective: 900 },
          { type: "spring", stiffness: 260, damping: 22 },
        );
      };
      target.addEventListener("pointermove", onMove);
      return () => {
        target.removeEventListener("pointermove", onMove);
        animate(target, { rotateY: 0, rotateX: 0, y: 0 }, { type: "spring", stiffness: 200, damping: 20 });
      };
    }),
  );
}

/* Spotlight dos cards (delegação global, registrada uma única vez). */
document.addEventListener(
  "pointermove",
  (e) => {
    const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
  { passive: true },
);

/* ------------------------------------------------------------------ */
/* Tabs (estado animado + indicador deslizante + teclado)              */
/* ------------------------------------------------------------------ */

function moveIndicator(indicator: HTMLElement | null, btn: HTMLElement, instant = false) {
  if (!indicator) return;
  const kf = { x: btn.offsetLeft, width: btn.offsetWidth };
  if (instant || reduced()) {
    animate(indicator, kf, { duration: 0 });
    return;
  }
  animate(indicator, kf, { type: "spring", stiffness: 380, damping: 32 });
}

function initTabs() {
  document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    const indicator = root.querySelector<HTMLElement>("[data-tab-indicator]");
    const active = tabs.find((t) => t.getAttribute("aria-selected") === "true") ?? tabs[0];
    if (!active) return;

    requestAnimationFrame(() => moveIndicator(indicator, active, true));

    let busy = false;
    const select = async (btn: HTMLButtonElement) => {
      if (busy || btn.getAttribute("aria-selected") === "true") return;
      busy = true;
      const current = panels.find((p) => !p.hidden);
      const next = panels.find((p) => p.id === btn.getAttribute("aria-controls"));

      tabs.forEach((t) => {
        const on = t === btn;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      moveIndicator(indicator, btn);

      if (current && !reduced()) {
        await animate(current, { opacity: 0, y: -8 }, { duration: 0.18, ease: "easeIn" });
      }
      if (current) current.hidden = true;
      if (next) {
        next.hidden = false;
        if (!reduced()) {
          animate(next, { opacity: [0, 1], y: [10, 0] }, { duration: 0.45, ease: EASE });
          const items = next.querySelectorAll("li, [data-tab-item]");
          animate(items, { opacity: [0, 1], x: [-10, 0] }, { duration: 0.4, delay: stagger(0.05), ease: EASE });
        }
      }
      busy = false;
    };

    tabs.forEach((btn, i) => {
      btn.addEventListener("click", () => select(btn));
      btn.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const nextBtn = tabs[(i + dir + tabs.length) % tabs.length];
        nextBtn.focus();
        select(nextBtn);
      });
    });

    const onResize = () => {
      const cur = tabs.find((t) => t.getAttribute("aria-selected") === "true");
      if (cur) moveIndicator(indicator, cur, true);
    };
    window.addEventListener("resize", onResize);
    track(() => window.removeEventListener("resize", onResize));
  });
}

/* ------------------------------------------------------------------ */
/* Filtro da Stack (FLIP leve com Motion)                              */
/* ------------------------------------------------------------------ */

function initFilters() {
  document.querySelectorAll<HTMLElement>("[data-filter-root]").forEach((root) => {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-filter]"));
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-category]"));
    const indicator = root.querySelector<HTMLElement>("[data-tab-indicator]");
    const counter = root.querySelector<HTMLElement>("[data-filter-count]");
    const initial = buttons.find((b) => b.getAttribute("aria-pressed") === "true") ?? buttons[0];
    if (!initial) return;
    requestAnimationFrame(() => moveIndicator(indicator, initial, true));

    let busy = false;
    const apply = async (btn: HTMLButtonElement) => {
      if (busy || btn.getAttribute("aria-pressed") === "true") return;
      busy = true;
      const filter = btn.dataset.filter!;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      moveIndicator(indicator, btn);

      const match = (el: HTMLElement) => filter === "all" || el.dataset.category === filter;
      const leaving = items.filter((el) => !el.hidden && !match(el));
      const entering = items.filter((el) => el.hidden && match(el));
      const staying = items.filter((el) => !el.hidden && match(el));

      if (counter) counter.textContent = String(items.filter(match).length).padStart(2, "0");

      if (reduced()) {
        leaving.forEach((el) => (el.hidden = true));
        entering.forEach((el) => (el.hidden = false));
        busy = false;
        return;
      }

      if (leaving.length) {
        await animate(leaving, { opacity: 0, scale: 0.92 }, { duration: 0.2, ease: "easeIn" });
      }

      const first = new Map(staying.map((el) => [el, el.getBoundingClientRect()]));
      leaving.forEach((el) => (el.hidden = true));
      entering.forEach((el) => {
        el.hidden = false;
        el.style.opacity = "0";
      });

      staying.forEach((el) => {
        const a = first.get(el)!;
        const b = el.getBoundingClientRect();
        const dx = a.left - b.left;
        const dy = a.top - b.top;
        if (dx || dy) {
          animate(el, { x: [dx, 0], y: [dy, 0] }, { type: "spring", stiffness: 300, damping: 30 });
        }
      });

      if (entering.length) {
        animate(
          entering,
          { opacity: [0, 1], scale: [0.9, 1], y: [12, 0] },
          { duration: 0.45, delay: stagger(0.035, { startDelay: 0.05 }), ease: EASE },
        );
      }
      // garante estado final limpo nos que saíram
      leaving.forEach((el) => {
        el.style.transform = "";
      });
      busy = false;
    };

    buttons.forEach((b) => b.addEventListener("click", () => apply(b)));

    const onResize = () => {
      const cur = buttons.find((b) => b.getAttribute("aria-pressed") === "true");
      if (cur) moveIndicator(indicator, cur, true);
    };
    window.addEventListener("resize", onResize);
    track(() => window.removeEventListener("resize", onResize));
  });
}

/* ------------------------------------------------------------------ */
/* Navegação: estado ativo, fundo ao rolar, menu mobile                 */
/* ------------------------------------------------------------------ */

function initNav() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  if (!nav) return;

  const onScroll = () => nav.toggleAttribute("data-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  track(() => window.removeEventListener("scroll", onScroll));

  // Seção ativa
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
  const sections = links
    .map((l) => document.getElementById(l.dataset.navLink!))
    .filter((s): s is HTMLElement => !!s);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => {
          const on = l.dataset.navLink === entry.target.id;
          l.toggleAttribute("data-active", on);
          if (on) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => io.observe(s));
  track(() => io.disconnect());

  // Menu mobile
  const toggle = nav.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = nav.querySelector<HTMLElement>("[data-menu]");
  if (toggle && menu) {
    const setOpen = (open: boolean) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector("[data-icon-open]")?.classList.toggle("hidden", open);
      toggle.querySelector("[data-icon-close]")?.classList.toggle("hidden", !open);
      if (open) {
        menu.hidden = false;
        if (!reduced()) {
          animate(menu, { opacity: [0, 1], y: [-8, 0] }, { duration: 0.3, ease: EASE });
          animate(menu.querySelectorAll("a"), { opacity: [0, 1], x: [-12, 0] }, { delay: stagger(0.04), duration: 0.35 });
        }
      } else {
        menu.hidden = true;
      }
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }
}

/* ------------------------------------------------------------------ */
/* Copiar para a área de transferência                                 */
/* ------------------------------------------------------------------ */

function initCopy() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy!);
      } catch {
        return;
      }
      const label = btn.querySelector<HTMLElement>("[data-copy-label]");
      const original = label?.textContent;
      btn.setAttribute("data-copied", "");
      if (label) label.textContent = "Copiado!";
      if (!reduced()) animate(btn, { scale: [0.94, 1] }, { type: "spring", stiffness: 500, damping: 18 });
      setTimeout(() => {
        btn.removeAttribute("data-copied");
        if (label && original) label.textContent = original;
      }, 1800);
    });
  });
}

function initPrint() {
  document.querySelectorAll<HTMLButtonElement>("[data-print]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });
}

/* ------------------------------------------------------------------ */
/* Ciclo de vida com View Transitions                                  */
/* ------------------------------------------------------------------ */

function init() {
  initReveals();
  initScroll();
  initTilt();
  initTabs();
  initFilters();
  initNav();
  initCopy();
  initPrint();
}

document.addEventListener("astro:page-load", init);

document.addEventListener("astro:before-swap", () => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
});

// O swap substitui os atributos do <html>; reaplica a flag de motion.
document.addEventListener("astro:after-swap", () => {
  if (!reduced()) document.documentElement.classList.add("motion-ready");
});
