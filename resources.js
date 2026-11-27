document.addEventListener("DOMContentLoaded", () => {
    function setupResourceFiltering(config) {
        const {
            searchInput,
            filterContainer,
            itemContainer,
            itemSelector,
            emptyState
        } = config;
        
        const search = document.getElementById(searchInput);
        const filters = document.getElementById(filterContainer);
        const container = document.getElementById(itemContainer);
        const empty = document.getElementById(emptyState);
        if (!search || !filters || !container) return;
        const items = container.querySelectorAll(itemSelector);
        const filterButtons = filters.querySelectorAll(".resource-filter");
        let activeFilter = "all";
        function applyFilters() {
            const searchValue = search.value.trim().toLowerCase();
            let visibleCount = 0;
            items.forEach(item => {
                const category = item.dataset.category || "all";
                const title = item.dataset.title || "";
                const text = item.textContent.toLowerCase();
                const categoryMatch =
                    activeFilter === "all" ||
                    category === activeFilter;
                const searchMatch =
                    title.toLowerCase().includes(searchValue) ||
                    text.includes(searchValue);
                const showItem = categoryMatch && searchMatch;
                item.style.display = showItem ? "" : "none";
                if (showItem) {
                    visibleCount++;
                }
            });

            if (empty) {
                empty.classList.toggle("show", visibleCount === 0);
            }
        }

        search.addEventListener("input", applyFilters);

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {

                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                activeFilter = button.dataset.filter || "all";

                applyFilters();
            });
        });

        applyFilters();
    }

    setupResourceFiltering({
        searchInput: "materialSearch",
        filterContainer: "materialFilters",
        itemContainer: "materialGrid",
        itemSelector: ".material-card",
        emptyState: "materialEmpty"
    });

    setupResourceFiltering({
        searchInput: "blogSearch",
        filterContainer: "blogFilters",
        itemContainer: "blogGrid",
        itemSelector: ".blog-card",
        emptyState: "blogEmpty"
    });

    setupResourceFiltering({
        searchInput: "faqSearch",
        filterContainer: "faqFilters",
        itemContainer: "faqList",
        itemSelector: ".faq-item",
        emptyState: "faqEmpty"
    });

    const faqDetails = document.querySelectorAll(".faq-item details");

    faqDetails.forEach(detail => {

        detail.addEventListener("toggle", () => {

            if (!detail.open) return;

            faqDetails.forEach(otherDetail => {
                if (otherDetail !== detail) {
                    otherDetail.open = false;
                }
            });

        });

    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetID = link.getAttribute("href");
            if (!targetID || targetID === "#") return;
            const target = document.querySelector(targetID);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
});