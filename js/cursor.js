
const cursor = document.querySelector(".custom-cursor");
const follower = document.querySelector(".cursor-follower");

if (
    cursor &&
    follower &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    let mouseX = 0;
    let mouseY = 0;

    let followerX = 0;
    let followerY = 0;

    document.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;

        // Update the global spotlight position
        document.documentElement.style.setProperty(
            "--cursor-x",
            `${mouseX}px`
        );

        document.documentElement.style.setProperty(
            "--cursor-y",
            `${mouseY}px`
        );
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;

        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;

        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    // Interactive hover effect
    document.addEventListener("pointerover", (e) => {
        if (e.target.closest("a, button, input, textarea")) {
            cursor.classList.add("cursor-hover");
            follower.classList.add("cursor-hover");
        }
    });

    document.addEventListener("pointerout", (e) => {
        if (e.target.closest("a, button, input, textarea")) {
            cursor.classList.remove("cursor-hover");
            follower.classList.remove("cursor-hover");
        }
    });
}
