// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

// Select website sections
const hiddenElements = document.querySelectorAll(
    "section, .project-card"
);

hiddenElements.forEach((element) => {
    element.classList.add("hidden");
    observer.observe(element);
});// =====================================
// TUMELO PORTFOLIO SCROLL ANIMATIONS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".about-content, " +
        ".certificate-card, " +
        ".skill-card, " +
        ".project-card, " +
        ".contact-content, " +
        ".section-heading"
    );

    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elements.forEach(function (element) {
        observer.observe(element);
    });

});