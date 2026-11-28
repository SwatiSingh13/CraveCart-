const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".restaurant-card");
const categoryButtons = document.querySelectorAll(".category");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterRestaurants() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            name.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const isVisible = matchesSearch && matchesCategory;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount++;
        }
    });

    noResults.hidden = visibleCount !== 0;
}

// Search functionality
searchInput.addEventListener("input", filterRestaurants);

// Category filter functionality
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterRestaurants();
    });
});




