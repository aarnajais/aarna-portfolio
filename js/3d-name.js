
/* =================================
   AARNA — ADVANCED 3D TYPOGRAPHY
================================= */

const nameStage = document.querySelector(".name-stage");
const heroName = document.querySelector(".hero-name");
const nameLines = document.querySelectorAll(".name-line");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Create individual letter layers
nameLines.forEach((line) => {

    const text = line.dataset.text;
    const period = line.querySelector(".name-period");

    line.innerHTML = "";

    [...text].forEach((character, index) => {

        const letter = document.createElement("span");
        const face = document.createElement("span");

        letter.className = "name-letter";
        face.className = "letter-face";

        face.textContent = character;

        letter.style.setProperty("--letter-index", index);

        letter.appendChild(face);
        line.appendChild(letter);

    });

    if (period) {
        line.appendChild(period);
    }

});

// Interactive effects
if (nameStage && heroName && !reduceMotion) {

    const letters = document.querySelectorAll(".letter-face");

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    let pointerActive = false;

    nameStage.addEventListener("pointermove", (event) => {

        if (event.pointerType === "touch") return;

        const rect = nameStage.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const normalizedX = x / rect.width;
        const normalizedY = y / rect.height;

        targetY = (normalizedX - 0.5) * 12;
        targetX = (0.5 - normalizedY) * 8;

        pointerActive = true;

        // Move the spotlight
        nameStage.style.setProperty("--spot-x", `${x}px`);
        nameStage.style.setProperty("--spot-y", `${y}px`);

        // Give each letter its own subtle movement
        letters.forEach((letter) => {

            const letterRect = letter.getBoundingClientRect();

            const centerX =
                letterRect.left + letterRect.width / 2;

            const centerY =
                letterRect.top + letterRect.height / 2;

            const distanceX = event.clientX - centerX;
            const distanceY = event.clientY - centerY;

            const moveX = Math.max(-5, Math.min(5, distanceX * 0.012));
            const moveY = Math.max(-7, Math.min(7, distanceY * 0.012));

            const depth = Math.max(
                0,
                9 - Math.sqrt(distanceX ** 2 + distanceY ** 2) * 0.025
            );

            letter.style.setProperty("--letter-x", `${moveX}px`);
            letter.style.setProperty("--letter-y", `${moveY}px`);
            letter.style.setProperty("--letter-z", `${depth}px`);

        });

    });

    nameStage.addEventListener("pointerleave", () => {

        targetX = 0;
        targetY = 0;
        pointerActive = false;

        letters.forEach((letter) => {
            letter.style.setProperty("--letter-x", "0px");
            letter.style.setProperty("--letter-y", "0px");
            letter.style.setProperty("--letter-z", "0px");
        });

    });

    // Smooth continuous 3D movement
    function animateName() {

        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;

        heroName.style.transform = `
            rotateX(${currentX}deg)
            rotateY(${currentY}deg)
        `;

        requestAnimationFrame(animateName);

    }

    animateName();

}
