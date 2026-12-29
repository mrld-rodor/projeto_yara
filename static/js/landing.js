/**
 * landing.js — Comportamentos da landing pública.
 */
(function () {
    "use strict";

    // ===== 1. Prevenir scroll automático para hash ao carregar =====
    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
        history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search,
        );
    }
    window.addEventListener("load", () => {
        const html = document.documentElement;
        const prevBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        html.style.scrollBehavior = prevBehavior;
    });

    // ===== 2. Menu mobile (modal) =====
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("landingNav");
    if (toggle && nav) {
        const closeNav = () => {
            nav.classList.remove("is-open");
            document.body.style.overflow = "";
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Abrir menu");
        };
        const openNav = () => {
            nav.classList.add("is-open");
            document.body.style.overflow = "hidden";
            toggle.setAttribute("aria-expanded", "true");
            toggle.setAttribute("aria-label", "Fechar menu");
        };

        toggle.addEventListener("click", () => {
            nav.classList.contains("is-open") ? closeNav() : openNav();
        });
        nav.addEventListener("click", (e) => {
            if (e.target.tagName === "A") closeNav();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && nav.classList.contains("is-open"))
                closeNav();
        });
        document.addEventListener("click", (e) => {
            if (!nav.classList.contains("is-open")) return;
            if (nav.contains(e.target) || toggle.contains(e.target)) return;
            closeNav();
        });

        // Botão de fechar dentro do modal
        const navClose = document.getElementById("navClose");
        if (navClose) navClose.addEventListener("click", closeNav);
    }

    // ===== 3. Scroll spy =====
    const sectionIds = ["servicos", "sobre", "contactos", "agendamento"];
    const navLinks = new Map();
    sectionIds.forEach((id) => {
        const link = document.querySelector(
            `#landingNav a[href="#${id}"]:not(.btn)`,
        );
        if (link) navLinks.set(id, link);
    });
    const inicioLink = document.querySelector('#landingNav a[href="#top"]');
    const ctaLinks = document.querySelectorAll(
        ".landing-nav-cta, .landing-header-cta",
    );

    function setActiveNav(activeId) {
        navLinks.forEach((link, id) => {
            link.classList.toggle("is-active", id === activeId);
        });
        ctaLinks.forEach((btn) => {
            btn.classList.toggle("is-active", activeId === "agendamento");
        });
        if (inicioLink) {
            inicioLink.classList.toggle("is-active", activeId === null);
        }
    }

    function updateActiveNav() {
        if (window.scrollY < 60) {
            setActiveNav(null);
            return;
        }

        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;
        if (atBottom) {
            setActiveNav(sectionIds[sectionIds.length - 1]);
            return;
        }

        const headerEl = document.getElementById("top");
        const headerHeight = headerEl ? headerEl.offsetHeight : 0;
        const triggerY = Math.max(window.innerHeight * 0.5, headerHeight + 60);

        let activeId = null;
        for (let i = sectionIds.length - 1; i >= 0; i--) {
            const el = document.getElementById(sectionIds[i]);
            if (el && el.getBoundingClientRect().top <= triggerY) {
                activeId = sectionIds[i];
                break;
            }
        }

        setActiveNav(activeId);
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => {
            const target = link.getAttribute("href").slice(1);
            if (target === "top") return;
            if (!sectionIds.includes(target)) return;
            setActiveNav(target);
        });
    });

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    window.addEventListener("resize", updateActiveNav);

    // ===== 4. Click em "Início" / logo → scroll suave ao topo =====
    document.querySelectorAll('a[href="#top"]').forEach((a) => {
        a.addEventListener("click", (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (nav && nav.classList.contains("is-open")) {
                nav.classList.remove("is-open");
                document.body.style.overflow = "";
                toggle.setAttribute("aria-expanded", "false");
            }
        });
    });

    // ===== 5. scroll-padding dinâmico =====
    function updateScrollPadding() {
        const header = document.getElementById("top");
        if (header) {
            document.documentElement.style.setProperty(
                "--scroll-pad",
                `${header.offsetHeight + 20}px`,
            );
        }
    }
    window.addEventListener("resize", updateScrollPadding);
    updateScrollPadding();

    updateActiveNav();

    // ===== 6. Header colapsa ao rolar (mobile) — direção + settling =====
    const header = document.getElementById("top");
    if (header) {
        const MOBILE_BP = 880;
        const MIN_Y_TO_HIDE = 60;
        const MIN_Y_TO_SHOW = 30;
        const DELTA_THRESHOLD = 6;
        const SETTLE_MS = 400;

        let lastY = window.scrollY;
        let rafScheduled = false;
        let settling = false;
        let settleTimer = null;

        function toggleHeader(hide) {
            header.classList.toggle("is-scrolled", hide);
            settling = true;
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
                settling = false;
                lastY = window.scrollY;
            }, SETTLE_MS);
        }

        function updateHeaderScroll() {
            rafScheduled = false;

            if (window.innerWidth > MOBILE_BP) {
                if (header.classList.contains("is-scrolled")) {
                    header.classList.remove("is-scrolled");
                }
                settling = false;
                clearTimeout(settleTimer);
                lastY = window.scrollY;
                return;
            }

            const y = window.scrollY;

            if (y < MIN_Y_TO_SHOW) {
                if (header.classList.contains("is-scrolled")) {
                    toggleHeader(false);
                }
                lastY = y;
                return;
            }

            if (settling) return;

            const dy = y - lastY;
            const wasHidden = header.classList.contains("is-scrolled");

            if (!wasHidden && dy > DELTA_THRESHOLD && y > MIN_Y_TO_HIDE) {
                toggleHeader(true);
            } else if (wasHidden && dy < -DELTA_THRESHOLD) {
                toggleHeader(false);
            } else {
                lastY = y;
            }
        }

        function onScrollOrResize() {
            if (rafScheduled) return;
            rafScheduled = true;
            requestAnimationFrame(updateHeaderScroll);
        }

        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize);
        updateHeaderScroll();
    }
})();
