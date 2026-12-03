
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuButton = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    menuButton.addEventListener("click", () => {

        navbar.classList.toggle("open");

        const isOpen = navbar.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    // Close navigation after clicking a link

    document.querySelectorAll(".navbar a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });


    // =====================================
    // 2. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    obs.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    // =====================================
    // 3. REASONS WHY FANISHA IS SPECIAL
    // =====================================

    const reasonCards = document.querySelectorAll(".reason-card");

    reasonCards.forEach(card => {

        card.setAttribute("aria-pressed", "false");

        card.addEventListener("click", () => {

            const isOpen = card.classList.toggle("is-open");

            const message = card.getAttribute("data-message");

            const smallText = card.querySelector("small");

            if (isOpen) {

                smallText.textContent = message;

            } else {

                smallText.textContent = "Tap to reveal ♡";

            }

            card.setAttribute("aria-pressed", isOpen);

        });

    });


    // =====================================
    // 4. ANIMATED LETTER ENVELOPE
    // =====================================

    const envelope = document.getElementById("envelope");

    const openLetterButton =
        document.getElementById("openLetter");

    const letterHint =
        document.getElementById("letterHint");

    openLetterButton.addEventListener("click", () => {

        const isOpen = envelope.classList.toggle("open");

        if (isOpen) {

            openLetterButton.innerHTML =
                'Close Your Letter <i class="fa-solid fa-heart"></i>';

            letterHint.textContent =
                "A little reminder: You are loved, always. ♡";

        } else {

            openLetterButton.innerHTML =
                'Open Your Letter <i class="fa-regular fa-envelope"></i>';

            letterHint.textContent =
                "A little surprise is waiting inside. Tap to open ♡";

        }

    });


    // =====================================
    // 5. FLOATING HEART ANIMATION
    // =====================================

    const heartContainer =
        document.querySelector(".floating-hearts");

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function createFloatingHeart() {

        if (reducedMotion || document.hidden) {
            return;
        }

        const heart = document.createElement("span");

        heart.classList.add("float-heart");

        const symbols = ["♡", "✦", "♥", "✿"];

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 16) + "px";

        heart.style.animationDuration =
            (6 + Math.random() * 4) + "s";

        heartContainer.appendChild(heart);

        heart.addEventListener("animationend", () => {

            heart.remove();

        });

    }

    // Create a floating heart every 1.5 seconds

    setInterval(createFloatingHeart, 1500);


    // =====================================
    // 6. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 7. CONSOLE WELCOME MESSAGE
    // =====================================

    console.log(
        "%c Welcome to Fanisha's World! 💗💛 ",
        "background: #f5c3d2; color: #573d49; padding: 12px; font-size: 16px; font-weight: bold;"
    );

    console.log(
        "%c Made with love for the Drama Queen 👑 ",
        "color: #d17f9e; font-size: 13px;"
    );

});
