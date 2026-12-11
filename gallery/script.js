
// Select the theme button
const themeButton = document.getElementById("theme-toggle");

// Select all product cards
const cards = document.querySelectorAll(".product-card");

// Dark and light theme
themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }

});

// Progressive appearance animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry, index) => {

        if (entry.isIntersecting) {
            entry.target.style.animationDelay =
                `${index * 0.2}s`;

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.2
});

// Observe each product card
cards.forEach(card => {
    observer.observe(card);
});

// Buy buttons
const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

    button.addEventListener("click", function() {

        const productName = this.parentElement.querySelector("h3").textContent;

        alert("You selected: " + productName);

    });

});
