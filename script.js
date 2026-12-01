// =====================================================
// SYAHIDATUL ATIKAH SAHARUDDIN — PORTFOLIO INTERACTIONS
// =====================================================

(function () {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;

    // 1. Theme Persistence
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
        root.setAttribute("data-theme", savedTheme);
        if (themeIcon) {
            themeIcon.textContent = savedTheme === "dark" ? "☀" : "☾";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const current = root.getAttribute("data-theme") || "light";
            const next = current === "light" ? "dark" : "light";
            root.setAttribute("data-theme", next);
            localStorage.setItem("portfolio-theme", next);
            if (themeIcon) {
                themeIcon.textContent = next === "dark" ? "☀" : "☾";
            }
        });
    }

    // 2. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. Active Section Highlighting
    const navLinks = document.querySelectorAll("#navMenu a[href^='#']");
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 120;
        let activeId = "";

        sections.forEach(function (section) {
            if (scrollPosition >= section.offsetTop) {
                activeId = section.id;
            }
        });

        navLinks.forEach(function (link) {
            const target = link.getAttribute("href").slice(1);
            link.classList.toggle("active", target === activeId);
        });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // 4. Certificate Issuer Filtering
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const certCards = document.querySelectorAll("#certGrid .cert-card");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                const isSelected = btn === button;
                btn.classList.toggle("active", isSelected);
                btn.setAttribute("aria-selected", String(isSelected));
            });

            certCards.forEach(function (card) {
                const issuer = card.getAttribute("data-issuer");
                const show = filter === "all" || issuer === filter;
                card.classList.toggle("is-hidden", !show);
            });
        });
    });

    // 5. Copy Contact Detail Helpers
    document.querySelectorAll(".copy-btn[data-copy]").forEach(function (button) {
        button.addEventListener("click", async function () {
            const value = button.getAttribute("data-copy");
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                const original = button.textContent;
                button.textContent = "Copied!";
                setTimeout(function () {
                    button.textContent = original;
                }, 1800);
            } catch (_err) {
                button.textContent = "Select & Copy";
            }
        });
    });

    // 6. Dynamic Footer Year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();
