/**
 * landing.js — Comportamentos específicos da landing pública.
 * (Não substitui index.js — complementa com header mobile, scroll spy etc.)
 */
(function () {
    "use strict";

    // ----- Menu mobile -----
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("landingNav");
    if (toggle && nav) {
        const closeNav = () => {
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Abrir menu");
        };
        const openNav = () => {
            nav.classList.add("is-open");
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
    }

    // ----- Scroll spy: marca o link ativo conforme a seção visível -----
    const sectionIds = ["servicos", "sobre", "agendamento"];
    const navLinks = new Map();
    sectionIds.forEach((id) => {
        const link = document.querySelector(`#landingNav a[href="#${id}"]`);
        if (link) navLinks.set(id, link);
    });
    const inicioLink = document.querySelector('#landingNav a[href="#top"]');

    if (navLinks.size && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    navLinks.forEach((link) =>
                        link.classList.remove("is-active"),
                    );
                    if (inicioLink) inicioLink.classList.remove("is-active");

                    const active = navLinks.get(entry.target.id);
                    if (active) active.classList.add("is-active");
                });
            },
            { rootMargin: "-40% 0px -55% 0px" },
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        // Volta o "Início" a ativo quando estamos no topo
        window.addEventListener(
            "scroll",
            () => {
                if (window.scrollY < 200 && inicioLink) {
                    navLinks.forEach((link) =>
                        link.classList.remove("is-active"),
                    );
                    inicioLink.classList.add("is-active");
                }
            },
            { passive: true },
        );
    }
})();
