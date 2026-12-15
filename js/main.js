
/* =================================
   AARNA — MAIN INTERACTIONS
================================= */

// Section reveal
const sections = document.querySelectorAll(".section");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                sectionObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

sections.forEach((section) => {
    sectionObserver.observe(section);
});

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Back to top
const topLink = document.querySelector('.footer a[href="#top"]');

if (topLink) {
    topLink.addEventListener("click", (event) => {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
