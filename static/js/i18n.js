/**
 * i18n.js — Tradução PT/EN da landing.
 * Default: PT (fixo). Escolha guardada em localStorage ("lang").
 * Nomes próprios (Pausa Terapias, Yara Oliveira, Lagos, Algarve) não são traduzidos.
 */
(function () {
    "use strict";

    var STORAGE_KEY = "lang";
    var DEFAULT_LANG = "pt";

    var dict = {
        pt: {
            "meta.title":
                "Pausa Terapias — Massoterapeuta em Lagos, Algarve | Yara Oliveira",
            "meta.description":
                "Massagens terapêuticas e de relaxamento em Lagos, Algarve. Pausa Terapias por Yara Oliveira — um momento só seu, um cuidado que transforma.",

            "nav.mainAria": "Navegação principal",
            "nav.inicio": "Início",
            "nav.servicos": "Serviços",
            "nav.sobre": "Sobre mim",
            "nav.contactos": "Contactos",
            "nav.agendar": "Agendar sessão",
            "nav.close": "Fechar menu",
            "lang.group": "Idioma",

            "hero.titleHtml":
                "Um momento só seu.<br>Um cuidado que transforma.",
            "hero.subtitle":
                "Massagem terapêutica e bem-estar em Lagos, Algarve.",
            "hero.ctaPrimary": "Agendar agora",
            "hero.ctaSecondary": "Conhecer serviços",
            "hero.imageAlt":
                "Massagem terapêutica — Pausa Terapias, Yara Oliveira",

            "services.heading": "Nossos Serviços",
            "about.heading": "Quem sou eu",
            "contact.heading": "Contactos",

            "booking.heading": "Faça seu agendamento",
            "booking.step1": "1. Escolha o serviço",
            "booking.step2": "2. Escolha o profissional",
            "booking.selectService": "Selecione um serviço...",
            "booking.selectProfessional": "Selecione um profissional...",
            "booking.prev": "◀ Anterior",
            "booking.currentWeek": "Semana atual",
            "booking.next": "Próxima ▶",
            "booking.calendarPlaceholder":
                "Selecione um serviço e um profissional para ver os horários disponíveis",
            "booking.finishTitle": "Finalizar agendamento",
            "booking.name": "Nome completo",
            "booking.namePlaceholder": "João Silva",
            "booking.email": "Email",
            "booking.emailPlaceholder": "joao@email.com",
            "booking.phone": "Telefone",
            "booking.phonePlaceholder": "912 345 678",
            "booking.confirm": "Confirmar Agendamento",

            "footer.copy":
                "© 2026 Sistema de Agendamento. Todos os direitos reservados.",
        },

        en: {
            "meta.title":
                "Pausa Terapias — Massage Therapist in Lagos, Algarve | Yara Oliveira",
            "meta.description":
                "Therapeutic and relaxing massage in Lagos, Algarve. Pausa Terapias by Yara Oliveira — a moment just for you, care that transforms.",

            "nav.mainAria": "Main navigation",
            "nav.inicio": "Home",
            "nav.servicos": "Services",
            "nav.sobre": "About me",
            "nav.contactos": "Contact",
            "nav.agendar": "Book a session",
            "nav.close": "Close menu",
            "lang.group": "Language",

            "hero.titleHtml": "A moment just for you.<br>Care that transforms.",
            "hero.subtitle":
                "Therapeutic massage and wellness in Lagos, Algarve.",
            "hero.ctaPrimary": "Book now",
            "hero.ctaSecondary": "Explore services",
            "hero.imageAlt":
                "Therapeutic massage — Pausa Terapias, Yara Oliveira",

            "services.heading": "Our Services",
            "about.heading": "About me",
            "contact.heading": "Contact",

            "booking.heading": "Book your appointment",
            "booking.step1": "1. Choose the service",
            "booking.step2": "2. Choose the professional",
            "booking.selectService": "Select a service...",
            "booking.selectProfessional": "Select a professional...",
            "booking.prev": "◀ Previous",
            "booking.currentWeek": "Current week",
            "booking.next": "Next ▶",
            "booking.calendarPlaceholder":
                "Select a service and a professional to see available times",
            "booking.finishTitle": "Complete your booking",
            "booking.name": "Full name",
            "booking.namePlaceholder": "John Smith",
            "booking.email": "Email",
            "booking.emailPlaceholder": "john@email.com",
            "booking.phone": "Phone",
            "booking.phonePlaceholder": "912 345 678",
            "booking.confirm": "Confirm booking",

            "footer.copy": "© 2026 Booking System. All rights reserved.",
        },
    };

    function applyLang(lang, persist) {
        if (!dict[lang]) lang = DEFAULT_LANG;

        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var v = dict[lang][el.getAttribute("data-i18n")];
            if (v != null) el.textContent = v;
        });

        document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
            var v = dict[lang][el.getAttribute("data-i18n-html")];
            if (v != null) el.innerHTML = v;
        });

        document
            .querySelectorAll("[data-i18n-placeholder]")
            .forEach(function (el) {
                var v = dict[lang][el.getAttribute("data-i18n-placeholder")];
                if (v != null) el.setAttribute("placeholder", v);
            });

        document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
            var v = dict[lang][el.getAttribute("data-i18n-alt")];
            if (v != null) el.setAttribute("alt", v);
        });

        document
            .querySelectorAll("[data-i18n-aria-label]")
            .forEach(function (el) {
                var v = dict[lang][el.getAttribute("data-i18n-aria-label")];
                if (v != null) el.setAttribute("aria-label", v);
            });

        if (dict[lang]["meta.title"]) {
            document.title = dict[lang]["meta.title"];
        }
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict[lang]["meta.description"]) {
            metaDesc.setAttribute("content", dict[lang]["meta.description"]);
        }

        document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
            var active = btn.getAttribute("data-lang") === lang;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
        });

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch (e) {
                /* ignore */
            }
        }
    }

    var saved = null;
    try {
        saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
        /* ignore */
    }
    var initialLang = saved && dict[saved] ? saved : DEFAULT_LANG;

    document.addEventListener("DOMContentLoaded", function () {
        applyLang(initialLang, false);

        document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                applyLang(btn.getAttribute("data-lang"), true);
            });
        });
    });
})();
