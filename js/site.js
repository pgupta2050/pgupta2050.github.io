(function () {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector("#site-nav");

    function closeNav() {
        if (!nav || !toggle) return;
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
    }

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeNav);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeNav();
        });
    }

    var sideNav = document.querySelector(".side-nav");
    var sideLinks = sideNav ? Array.prototype.slice.call(sideNav.querySelectorAll("a[href^='#']")) : [];
    var sections = sideLinks.map(function (link) {
        return document.querySelector(link.getAttribute("href"));
    }).filter(Boolean);

    function updateSideNav() {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 6);
        if (!sideNav || !sections.length) return;

        sideNav.classList.toggle("is-visible", window.scrollY > 80);

        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        var line = Math.min(240, window.innerHeight * 0.34);
        var current = sections[0];
        if (atBottom) {
            current = sections[sections.length - 1];
        } else {
            sections.forEach(function (section) {
                if (section.getBoundingClientRect().top <= line) current = section;
            });
        }

        sideLinks.forEach(function (link) {
            link.classList.toggle("is-active", current && link.getAttribute("href") === "#" + current.id);
        });
    }

    updateSideNav();
    window.addEventListener("scroll", updateSideNav, { passive: true });
})();
