/* ==========================================================================
   LNU Dormitory Portal — shared behaviours + motion layer
   - Works with zero dependencies. GSAP 3.12 (+ScrollTrigger) and Lenis 1.1
     are optional enhancements loaded from CDN (see assets/DESIGN.md).
   - Load this file in <head> WITHOUT defer (after the deferred CDN scripts)
     so the single hero entrance starts from a hidden state with no flash.
     Loaded at the end of <body> it still works; the entrance is then skipped.
   - prefers-reduced-motion: no Lenis, no entrance, no count-up.
   ========================================================================== */
(function () {
  "use strict";

  if (window.Portal && window.Portal.__init) return; // included twice: run once
  const doc = document;
  const root = doc.documentElement;
  const mq = (q) =>
    window.matchMedia ? window.matchMedia(q) : { matches: false };
  const reduced = mq("(prefers-reduced-motion: reduce)").matches;
  const loadedInHead = !doc.body;

  /* ---------- Theme (runs before first paint: this file is loaded in <head>) ---------- */
  const THEME_KEY = "lnu-theme";
  const darkMq = mq("(prefers-color-scheme: dark)");
  const savedTheme = () => {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (e) {
      return null;
    }
  };
  const themeMeta = doc.querySelector('meta[name="theme-color"]');
  const lightMetaColor = themeMeta ? themeMeta.getAttribute("content") : null;
  let themeButton = null;
  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeMeta)
      themeMeta.setAttribute(
        "content",
        theme === "dark" ? "#0a101e" : lightMetaColor,
      );
    if (themeButton) {
      const dark = theme === "dark";
      themeButton.setAttribute("aria-pressed", String(dark));
      themeButton.setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode",
      );
      themeButton.title = themeButton.getAttribute("aria-label");
      themeButton.innerHTML = dark // sun in dark mode, moon in light mode
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    }
  }
  applyTheme(savedTheme() || (darkMq.matches ? "dark" : "light"));
  if (darkMq.addEventListener)
    darkMq.addEventListener("change", (e) => {
      if (!savedTheme()) applyTheme(e.matches ? "dark" : "light");
    });
  function themeToggle() {
    if (doc.querySelector(".theme-toggle")) return;
    themeButton = doc.createElement("button");
    themeButton.type = "button";
    themeButton.className = "theme-toggle";
    applyTheme(root.dataset.theme);
    themeButton.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      if (!reduced) {
        root.classList.add("theme-anim");
        clearTimeout(themeToggle.t);
        themeToggle.t = setTimeout(
          () => root.classList.remove("theme-anim"),
          250,
        );
      }
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* private mode: theme lasts this page only */
      }
    });
    doc.body.appendChild(themeButton);
  }

  // Hide reveal targets before first paint; portal.css has a 2.5s failsafe.
  if (loadedInHead && !reduced) root.classList.add("motion");

  // One authored moment per page: the hero block's children rise in.
  const EASE = "expo.out"; // closest GSAP core ease to cubic-bezier(.16,1,.3,1)

  const qsa = (sel, ctx) =>
    Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  const onReady = (fn) =>
    doc.readyState === "loading"
      ? doc.addEventListener("DOMContentLoaded", fn)
      : fn();

  const Portal = (window.Portal = window.Portal || {});
  Portal.__init = true;
  Portal.lenis = null;

  /* ---------- Existing behaviour ---------- */
  function currentYear() {
    qsa("[data-current-year]").forEach((node) => {
      node.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Toast ---------- */
  let toastStack = null;
  Portal.toast = function (message, opts) {
    const o = opts || {};
    if (!toastStack) {
      toastStack = doc.createElement("div");
      toastStack.className = "toast-stack";
      toastStack.setAttribute("role", "status");
      toastStack.setAttribute("aria-live", "polite");
      doc.body.appendChild(toastStack);
    }
    const t = doc.createElement("div");
    t.className = "toast" + (o.type ? " toast-" + o.type : "");
    t.textContent = String(message);
    toastStack.appendChild(t);
    while (toastStack.children.length > 3)
      toastStack.removeChild(toastStack.firstChild);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => t.classList.add("is-visible")),
    );
    const dismiss = () => {
      t.classList.add("is-leaving");
      setTimeout(() => t.remove(), 180);
    };
    setTimeout(dismiss, o.duration || 3200);
    return dismiss;
  };

  /* ---------- Dialog (<dialog class="dialog">) ---------- */
  Portal.openDialog = function (dialog) {
    const d = typeof dialog === "string" ? doc.getElementById(dialog) : dialog;
    if (!d || d.open) return;
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
    if (Portal.lenis) Portal.lenis.stop();
  };
  Portal.closeDialog = function (dialog) {
    const d = typeof dialog === "string" ? doc.getElementById(dialog) : dialog;
    if (!d || !d.open || d.classList.contains("is-closing")) return;
    const finish = () => {
      d.classList.remove("is-closing");
      if (typeof d.close === "function") d.close();
      else d.removeAttribute("open");
    };
    if (reduced) return finish();
    d.classList.add("is-closing");
    setTimeout(finish, 150);
  };
  function wireDialogs() {
    doc.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-dialog-open]");
      if (opener) {
        e.preventDefault();
        Portal.openDialog(opener.getAttribute("data-dialog-open"));
        return;
      }
      const closer = e.target.closest("[data-dialog-close]");
      if (closer) {
        Portal.closeDialog(closer.closest("dialog"));
        return;
      }
      if (e.target.matches && e.target.matches("dialog.dialog[open]"))
        Portal.closeDialog(e.target); // backdrop click
    });
    qsa("dialog.dialog").forEach((d) => {
      d.addEventListener("cancel", (e) => {
        e.preventDefault();
        Portal.closeDialog(d);
      });
      d.addEventListener("close", () => {
        if (Portal.lenis) Portal.lenis.start();
      });
    });
  }

  /* ---------- Sidebar: shared accent hover indicator ---------- */
  function navIndicator() {
    qsa(".sidebar .nav").forEach((nav) => {
      const links = qsa("a", nav);
      if (!links.length) return;
      const bar = doc.createElement("span");
      bar.className = "nav-indicator";
      bar.setAttribute("aria-hidden", "true");
      nav.appendChild(bar);
      nav.classList.add("has-indicator");
      const current = () => nav.querySelector('a[aria-current="page"]');
      const moveTo = (link, instant) => {
        if (!link) {
          bar.classList.remove("is-visible");
          return;
        }
        if (instant) bar.style.transition = "none";
        bar.style.transform =
          "translateY(" +
          (link.offsetTop + (link.offsetHeight - 22) / 2) +
          "px)";
        bar.classList.add("is-visible");
        if (instant) {
          void bar.offsetWidth;
          bar.style.transition = "";
        }
      };
      moveTo(current(), true);
      links.forEach((a) => {
        a.addEventListener("pointerenter", () => moveTo(a));
        a.addEventListener("focus", () => moveTo(a));
      });
      nav.addEventListener("pointerleave", () => moveTo(current()));
      nav.addEventListener("focusout", (e) => {
        if (!nav.contains(e.relatedTarget)) moveTo(current());
      });
      window.addEventListener("resize", () => moveTo(current(), true), {
        passive: true,
      });
    });
  }

  /* ---------- Count-up ---------- */
  function countUp(gsap, el) {
    const raw = el.getAttribute("data-count") || el.textContent;
    const target = parseFloat(String(raw).replace(/[^0-9.\-]/g, ""));
    if (!isFinite(target)) return;
    const decimals = el.hasAttribute("data-count-decimals")
      ? parseInt(el.getAttribute("data-count-decimals"), 10) || 0
      : (String(raw).split(".")[1] || "").replace(/\D/g, "").length;
    const prefix = el.getAttribute("data-count-prefix") || "";
    const suffix = el.getAttribute("data-count-suffix") || "";
    const fmt = new Intl.NumberFormat(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    const finalText = prefix + fmt.format(target) + suffix;
    el.textContent = finalText;
    // Lock width at the final value so the roll never shifts layout.
    if (getComputedStyle(el).display === "inline")
      el.style.display = "inline-block";
    el.style.minWidth = el.getBoundingClientRect().width + "px";
    el.style.fontVariantNumeric = "tabular-nums";
    const state = { v: 0 };
    const run = () =>
      gsap.to(state, {
        v: target,
        duration: 0.8,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = prefix + fmt.format(state.v) + suffix;
        },
        onComplete: () => {
          el.textContent = finalText;
        },
      });
    el.textContent = prefix + fmt.format(0) + suffix;
    if (window.ScrollTrigger)
      window.ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: run,
      });
    else run();
  }

  /* ---------- Lenis smooth scroll ---------- */
  function smoothScroll(gsap) {
    if (!window.Lenis) return;
    qsa(
      ".modal, .modal-content, .history-content, dialog, [data-scroll-container]",
    ).forEach((n) => n.setAttribute("data-lenis-prevent", ""));
    let lenis;
    try {
      lenis = new window.Lenis({
        lerp: 0.12,
        smoothWheel: true,
        autoRaf: false,
      });
    } catch (err) {
      return;
    }
    Portal.lenis = lenis;
    if (gsap) {
      if (window.ScrollTrigger) lenis.on("scroll", window.ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const loop = (t) => {
        lenis.raf(t);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  /* ---------- Entrance: one authored moment per page (hero children) ---------- */
  function entrances(gsap) {
    qsa("[data-hero]").forEach((hero) => {
      const kids = Array.prototype.slice.call(hero.children);
      if (!kids.length) return;
      const tl = gsap.timeline({ defaults: { ease: EASE } });
      kids.forEach((kid, i) => {
        gsap.set(kid, { opacity: 0, y: 8 });
        tl.to(
          kid,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            clearProps: "opacity,transform",
          },
          i * 0.05,
        );
      });
    });
  }

  /* ---------- Init ---------- */
  function revealAll() {
    root.classList.remove("motion");
  }

  onReady(() => {
    currentYear();
    themeToggle();
    wireDialogs();
    navIndicator();

    const gsap = window.gsap;
    const ownsEntrance = root.classList.contains("motion");
    const late = performance.now() > 2200; // CSS failsafe already revealed content

    if (reduced || !gsap) {
      revealAll();
      if (!reduced) smoothScroll(null);
      return;
    }
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    smoothScroll(gsap);

    try {
      if (ownsEntrance && !late) {
        entrances(gsap);
        qsa("[data-count]").forEach((el) => countUp(gsap, el));
      }
    } catch (err) {
      gsap.set(qsa("[data-hero] > *"), { clearProps: "opacity,transform" });
    }
    revealAll();
    if (window.ScrollTrigger)
      window.addEventListener("load", () => window.ScrollTrigger.refresh(), {
        once: true,
      });
  });

  Portal.refresh = () => {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
})();
