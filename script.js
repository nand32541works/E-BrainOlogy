function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    const menuButton = document.querySelector(".menu-toggle");

    if (!navLinks) return;

    const isOpen = navLinks.classList.toggle("show");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", String(isOpen));

        const icon = menuButton.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.getElementById("navLinks");
    const menuButton = document.querySelector(".menu-toggle");

    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                if (
                    link.nextElementSibling?.classList.contains("dropdown-menu")
                ) {
                    return;
                }

                navLinks.classList.remove("show");

                menuButton?.setAttribute("aria-expanded", "false");

                const icon = menuButton?.querySelector("i");

                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }

    initializeCareerFilters();

    // Accessible FAQ and job-details accordion states
    document.querySelectorAll("details > summary").forEach(summary => {

        summary.setAttribute(
            "aria-expanded",
            String(summary.parentElement.open)
        );

        summary.parentElement.addEventListener("toggle", () => {

            summary.setAttribute(
                "aria-expanded",
                String(summary.parentElement.open)
            );

        });
    });

});

function openSearch() {

    const query = prompt(
        "Search E-BrainOlogy for courses, skills, career roles or topics:"
    );

    if (!query || !query.trim()) return;

    const term = query.trim().toLowerCase();

    const careerSearch = document.getElementById("jobSearch");

    if (careerSearch) {

        careerSearch.value = query.trim();

        careerSearch.dispatchEvent(new Event("input"));

        const visibleCard = document.querySelector(
            "#jobGrid .career-job-card:not([hidden])"
        );

        if (visibleCard) {

            visibleCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            highlightSearchMatch(visibleCard);

        } else {

            alert(`No career positions found for "${query}".`);

        }

        return;
    }

    const cards = Array.from(
        document.querySelectorAll(
            ".technical-course-card, " +
            ".career-job-card, " +
            ".business-course-card, " +
            ".professional-course-card"
        )
    );

    const matchingCard = cards.find(card =>
        card.textContent.toLowerCase().includes(term)
    );

    if (matchingCard) {
        matchingCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
        highlightSearchMatch(matchingCard);
        return;
    }
    const textElements = Array.from(
        document.querySelectorAll(
            "main h1, main h2, main h3, main p, main li"
        )
    );

    const found = textElements.find(element =>
        element.textContent.toLowerCase().includes(term)
    );

    if (found) {
        found.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
        highlightSearchMatch(found);
    } else {

        alert(`No matching text found for "${query}" on this page.`);

    }
}

function highlightSearchMatch(element) {
    if (!element) return;
    element.classList.add("search-highlight");
    window.setTimeout(() => {
        element.classList.remove("search-highlight");
    }, 2200);

}

function initializeCareerFilters() {
    const searchInput = document.getElementById("jobSearch");
    const departmentSelect = document.getElementById("departmentFilter");
    const jobGrid = document.getElementById("jobGrid");
    const countElement = document.getElementById("jobCount");
    const noResults = document.getElementById("noResults");
    if (!jobGrid) return;
    const jobCards = Array.from(
        jobGrid.querySelectorAll(".career-job-card")
    );

    function filterJobs() {
        const searchTerm = (
            searchInput?.value || ""
        ).trim().toLowerCase();
        const selectedDepartment =
            departmentSelect?.value || "all";
        let visibleCount = 0;
        jobCards.forEach(card => {
            const department = (
                card.dataset.department || ""
            ).toLowerCase().split(/\s+/);
            const cardText = card.textContent.toLowerCase();
            const matchesSearch =
                !searchTerm || cardText.includes(searchTerm);
            const matchesDepartment =
                selectedDepartment === "all" ||
                department.includes(selectedDepartment);
            const showCard = matchesSearch && matchesDepartment;
            card.hidden = !showCard;
            if (showCard) {
                visibleCount++;
            }
        });
        if (countElement) {
            countElement.textContent = String(visibleCount);
        }
        if (noResults) {
            noResults.style.display = visibleCount === 0 ? "block" : "none";
        }
    }
    searchInput?.addEventListener("input", filterJobs);

    departmentSelect?.addEventListener(
        "change",
        filterJobs
    );

    filterJobs();
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const emailInput =
        form.querySelector("#newsletterEmail") ||
        form.querySelector('input[type="email"]');
    const email = emailInput?.value.trim();
    if (!email) {
        alert("Please enter your email address.");
        emailInput?.focus();
        return;
    }

    alert(
        `Thank you for subscribing with: ${email}\n\n` +
        "Newsletter registration is currently a demo. " +
        "It will be connected to the mailing service later."
    );

    form.reset();
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function resetCareerFilters() {
    const searchInput =
        document.getElementById("jobSearch");
    const departmentSelect =
        document.getElementById("departmentFilter");
    if (searchInput) {
        searchInput.value = "";
    }
    if (departmentSelect) {
        departmentSelect.value = "all";
    }
    searchInput?.dispatchEvent(
        new Event("input")
    );
    departmentSelect?.dispatchEvent(
        new Event("change")
    );
}

function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

(function addSearchHighlightStyle() {
    if (
        document.getElementById(
            "ebrainology-search-highlight-style"
        )
    ) {
        return;
    }
    const style = document.createElement("style");
    style.id = "ebrainology-search-highlight-style";
    style.textContent = `
        .search-highlight {
            outline: 3px solid rgba(0, 185, 156, 0.55) !important;
            outline-offset: 5px !important;
            transition: outline 0.25s ease;
        }
        [hidden] {
            display: none !important;
        }
    `;
    document.head.appendChild(style);
})();