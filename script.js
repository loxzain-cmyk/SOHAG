
/* ==========================================
   SOHAG PORTFOLIO - PREMIUM JAVASCRIPT
   Mobile Menu | Scroll Reveal | Animations
   Scroll Progress | Active Navigation
   Auto Year | Smooth Scroll
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // 1. MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");

    if (menuToggle && navigation) {

        function closeMenu() {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            navigation.classList.remove("is-open");
            document.body.classList.remove("menu-open");
        }

        menuToggle.addEventListener("click", function () {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute("aria-expanded", String(!isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Open navigation menu" : "Close navigation menu"
            );

            navigation.classList.toggle("is-open", !isOpen);
            document.body.classList.toggle("menu-open", !isOpen);
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (
                isOpen &&
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 820) closeMenu();
        });
    }


    // 2. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if (prefersReducedMotion) {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    } else if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element, index) {
            element.style.setProperty(
                "--reveal-delay",
                Math.min(index % 5, 4) * 100 + "ms"
            );

            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }


    // 3. HEADER SCROLL EFFECT
    const header = document.querySelector(".site-header");

    function updateHeader() {
        if (!header) return;

        header.classList.toggle("is-scrolled", window.scrollY > 40);
    }

    updateHeader();


    // 4. SCROLL PROGRESS BAR
    let progressBar = document.querySelector(".scroll-progress");

    if (!progressBar) {
        progressBar = document.createElement("div");
        progressBar.className = "scroll-progress";
        progressBar.setAttribute("aria-hidden", "true");
        document.body.appendChild(progressBar);
    }

    function updateScrollProgress() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }


    // 5. ACTIVE NAVIGATION LINK
    const navLinks = document.querySelectorAll(
        '#primary-navigation a[href^="#"]'
    );

    const pageSections = document.querySelectorAll("section[id]");

    if ("IntersectionObserver" in window && navLinks.length) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        navLinks.forEach(function (link) {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") ===
                                "#" + entry.target.id
                            );
                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        pageSections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }


    // 6. AUTOMATIC COPYRIGHT YEAR
    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 7. SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });
            }

        });
    });


    // 8. BACK TO TOP BUTTON
    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        backToTop.addEventListener("click", function (event) {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });

        function updateBackToTop() {
            backToTop.classList.toggle("is-visible", window.scrollY > 400);
        }

        updateBackToTop();
        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });
    }


    // 9. COMBINED SCROLL UPDATES
    let ticking = false;

    window.addEventListener("scroll", function () {

        if (!ticking) {

            window.requestAnimationFrame(function () {
                updateHeader();
                updateScrollProgress();
                ticking = false;
            });

            ticking = true;
        }

    }, { passive: true });

    updateScrollProgress();

});
