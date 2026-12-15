
// =================================
// SCROLL REVEAL
// =================================

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// =================================
// PAGE FADE-IN
// =================================

document.body.classList.add("page-enter");

window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        document.body.classList.add("page-ready");
    });
});


// =================================
// PAGE FADE-OUT
// =================================

document.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link) return;

    const url = new URL(link.href, window.location.href);

    const isInternalPage =
        url.origin === window.location.origin &&
        url.pathname !== window.location.pathname &&
        !link.target &&
        !link.hasAttribute("download");

    if (isInternalPage) {
        event.preventDefault();
        document.body.classList.add("page-exit");

        setTimeout(() => {
            window.location.href = url.href;
        }, 350);
    }
});
// CLICKABLE PROJECT PREVIEWS

document.querySelectorAll(".project-preview-link").forEach(preview => {

    const openProject = () => {
        const url = preview.dataset.projectUrl;

        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    };

    preview.addEventListener("click", openProject);

    preview.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProject();
        }
    });

});