document.documentElement.classList.add("js-enabled");

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

/* KEEP THE REST OF YOUR ORIGINAL JAVASCRIPT BELOW */
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

        menuToggle.textContent = "☰";

    });

});

/* =========================================
   SCROLL PROGRESS AND BACK TO TOP
========================================= */

const progressBar = document.getElementById("progress-bar");
const backTop = document.getElementById("back-top");

function updateScroll() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width =
        Math.min(100, Math.max(0, progress)) + "%";

    backTop.classList.toggle(
        "visible",
        scrollTop > 500
    );

}

window.addEventListener(
    "scroll",
    updateScroll,
    { passive: true }
);

updateScroll();

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* =========================================
   PROJECT FILTERS

   New project cards automatically work
   with these filters.
========================================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const emptyProjects =
    document.getElementById("empty-projects");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );

        let visibleCount = 0;

        document.querySelectorAll(
            ".project-card"
        ).forEach(card => {

            const categories =
                card.dataset.category.split(" ");

            const matches =
                filter === "all" ||
                categories.includes(filter);

            card.hidden = !matches;

            if (matches) visibleCount++;

        });

        emptyProjects.hidden = visibleCount !== 0;

    });

});

/* =========================================
   INTERACTIVE PROBLEM-SOLVING STEPS
========================================= */

const processSteps = [

    {
        title: "Understand",
        description:
            "Identify the problem, understand the " +
            "current situation, and ask questions " +
            "before assuming the cause."
    },

    {
        title: "Explore",
        description:
            "Gather information, research the problem, " +
            "listen to the people involved, and " +
            "consider different approaches."
    },

    {
        title: "Design",
        description:
            "Develop a potential solution that " +
            "accounts for requirements, constraints, " +
            "and practical needs."
    },

    {
        title: "Test",
        description:
            "Evaluate whether the proposed solution " +
            "actually addresses the problem and " +
            "measure its effectiveness."
    },

    {
        title: "Improve",
        description:
            "Learn from the results, make adjustments, " +
            "and continue refining the approach."
    }

];

const processButtons =
    document.querySelectorAll(".process-btn");

processButtons.forEach(button => {

    button.addEventListener("click", () => {

        const step = Number(button.dataset.step);

        processButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );

        document.getElementById(
            "process-title"
        ).textContent = processSteps[step].title;

        document.getElementById(
            "process-description"
        ).textContent = processSteps[step].description;

    });

});

/* =========================================
   PERSONAL INTEREST FLIP CARDS
========================================= */

document.querySelectorAll(".flip-card").forEach(card => {

    card.addEventListener("click", () => {

        const flipped =
            card.classList.toggle("flipped");

        card.setAttribute(
            "aria-pressed",
            String(flipped)
        );

        card.querySelector(
            ".flip-front"
        ).setAttribute(
            "aria-hidden",
            String(flipped)
        );

        card.querySelector(
            ".flip-back"
        ).setAttribute(
            "aria-hidden",
            String(!flipped)
        );

    });

});

/* =========================================
   TWO TRUTHS AND A LIE
========================================= */

const quizCards =
    document.querySelectorAll(".quiz-card");

const revealButton =
    document.getElementById("reveal-answer");

const quizAnswer =
    document.getElementById("quiz-answer");

const quizResult =
    document.getElementById("quiz-result");

const resetQuiz =
    document.getElementById("reset-quiz");

let selectedAnswer = null;

const correctAnswer = 3;

quizCards.forEach(card => {

    card.addEventListener("click", () => {

        selectedAnswer =
            Number(card.dataset.answer);

        quizCards.forEach(item => {

            item.classList.remove("selected");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

            item.querySelector(
                ".quiz-label"
            ).textContent = "Select this statement";

        });

        card.classList.add("selected");

        card.setAttribute(
            "aria-pressed",
            "true"
        );

        card.querySelector(
            ".quiz-label"
        ).textContent = "✓ Your guess";

    });

});

revealButton.addEventListener("click", () => {

    quizCards.forEach(card => {

        const answer =
            Number(card.dataset.answer);

        const isLie = answer === correctAnswer;

        card.classList.remove("selected");

        card.classList.add(
            isLie ? "lie" : "truth"
        );

        card.querySelector(
            ".quiz-label"
        ).textContent = isLie
            ? "✕ The lie!"
            : "✓ Absolutely true!";

        card.disabled = true;

    });

    if (selectedAnswer === correctAnswer) {

        quizResult.textContent =
            "You caught me! 🎉";

        launchConfetti();

    } else if (selectedAnswer === null) {

        quizResult.textContent =
            "The Big Reveal!";

    } else {

        quizResult.textContent =
            "Not quite!";

    }

    quizAnswer.hidden = false;
    revealButton.hidden = true;

    quizResult.setAttribute("tabindex", "-1");
    quizResult.focus({ preventScroll: true });

    quizAnswer.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

});

resetQuiz.addEventListener("click", () => {

    selectedAnswer = null;

    quizCards.forEach(card => {

        card.classList.remove(
            "selected", "truth", "lie"
        );

        card.disabled = false;

        card.setAttribute(
            "aria-pressed",
            "false"
        );

        card.querySelector(
            ".quiz-label"
        ).textContent = "Select this statement";

    });

    quizAnswer.hidden = true;
    revealButton.hidden = false;

    quizCards[0].focus({ preventScroll: true });

});

/* =========================================
   CONFETTI ANIMATION
========================================= */

function launchConfetti() {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    const colors = [
        "#B9D8EF",
        "#568CB8",
        "#D5A49C",
        "#F5E5E5",
        "#183B56"
    ];

    for (let i = 0; i < 70; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.setAttribute(
            "aria-hidden",
            "true"
        );

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        confetti.style.animationDelay =
            Math.random() * .6 + "s";

        confetti.style.animationDuration =
            (2 + Math.random()) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);

    }

}

/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}

/* =========================================
   ACTIVE NAVIGATION INDICATOR
========================================= */

const navigationAnchors =
    document.querySelectorAll(".nav-links a");

const navigationSections =
    Array.from(navigationAnchors)
        .map(anchor =>
            document.querySelector(
                anchor.getAttribute("href")
            )
        )
        .filter(Boolean);

function updateActiveNavigation() {

    let activeSection = "home";

    navigationSections.forEach(section => {

        if (
            section.getBoundingClientRect().top
            <= 160
        ) {
            activeSection = section.id;
        }

    });

    navigationAnchors.forEach(anchor => {

        const active =
            anchor.getAttribute("href") ===
            "#" + activeSection;

        anchor.classList.toggle("active", active);

        if (active) {
            anchor.setAttribute(
                "aria-current",
                "location"
            );
        } else {
            anchor.removeAttribute("aria-current");
        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();

/* =========================================
   HIDDEN EASTER EGG
========================================= */

const easterEgg =
    document.getElementById("easter-egg");

const easterMessage =
    document.getElementById("easter-message");

easterEgg.addEventListener("click", () => {

    easterMessage.hidden =
        !easterMessage.hidden;

    easterEgg.setAttribute(
        "aria-expanded",
        String(!easterMessage.hidden)
    );

});

/* =========================================
   AUTOMATIC COPYRIGHT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();

/* =========================================
   ENGINEERING WORKSHOP POP-UP GALLERIES
========================================= */

const workshopModal =
    document.getElementById("workshop-modal");

const workshopModalTitle =
    document.getElementById("workshop-modal-title");

const workshopModalContent =
    document.getElementById("workshop-modal-content");

const closeWorkshopButton =
    document.getElementById("close-workshop");

const workshopCategories =
    document.querySelectorAll(".workshop-category");

let lastWorkshopButton = null;


/* Open selected project category */

workshopCategories.forEach(category => {

    category.addEventListener("click", () => {

        const templateId =
            category.dataset.workshop;

        const selectedTemplate =
            document.getElementById(templateId);

        if (!selectedTemplate) {
            console.error(
                "Workshop category not found:",
                templateId
            );
            return;
        }

        lastWorkshopButton = category;

        workshopModalTitle.textContent =
            selectedTemplate.dataset.title;

        workshopModalContent.replaceChildren(
            selectedTemplate.content.cloneNode(true)
        );

        workshopModal.showModal();

        document.body.classList.add(
            "workshop-open"
        );

        workshopModalContent.scrollTop = 0;

        closeWorkshopButton.focus();

    });

});


/* Close using the X button */

closeWorkshopButton.addEventListener("click", () => {

    workshopModal.close();

});


/* Close by clicking outside the window */

workshopModal.addEventListener("click", event => {

    if (event.target !== workshopModal) {
        return;
    }

    const rectangle =
        workshopModal.getBoundingClientRect();

    const clickedOutside =

        event.clientX < rectangle.left ||
        event.clientX > rectangle.right ||
        event.clientY < rectangle.top ||
        event.clientY > rectangle.bottom;

    if (clickedOutside) {

        workshopModal.close();

    }

});


/* Restore background scrolling and focus.
   This also runs when Escape is pressed. */

workshopModal.addEventListener("close", () => {

    document.body.classList.remove(
        "workshop-open"
    );

    if (lastWorkshopButton) {

        lastWorkshopButton.focus({
            preventScroll: true
        });

    }

});

/* =========================================
   BEYOND ENGINEERING
   Flip cards and personal photo galleries
========================================= */

(function initializeHobbyGalleries() {

    const hobbyCards =
        document.querySelectorAll(".hobby-card");

    hobbyCards.forEach(card => {

        const front =
            card.querySelector(".hobby-front");

        const back =
            card.querySelector(".hobby-back");

        const flipButtons =
            card.querySelectorAll(".hobby-flip-btn");

        const photos =
            card.querySelectorAll(".hobby-slider img");

        const previousButton =
            card.querySelector(".hobby-prev");

        const nextButton =
            card.querySelector(".hobby-next");

        const counter =
            card.querySelector(".hobby-counter");

        let currentPhoto = 0;


        /* =================================
           FLIP THE HOBBY CARD
        ================================= */

        flipButtons.forEach(button => {

            button.addEventListener("click", () => {

                const isFlipped =
                    card.classList.toggle("flipped");

                front.inert = isFlipped;
                back.inert = !isFlipped;

                const visibleSide =
                    isFlipped ? back : front;

                visibleSide.querySelector(
                    ".hobby-flip-btn"
                ).focus({
                    preventScroll: true
                });

            });

        });


        /* =================================
           DISPLAY THE SELECTED PHOTO
        ================================= */

        function showPhoto(index) {

            if (photos.length === 0) {
                return;
            }

            currentPhoto =
                (index + photos.length) % photos.length;

            photos.forEach((photo, photoIndex) => {

                photo.hidden =
                    photoIndex !== currentPhoto;

            });

            if (counter) {

                counter.textContent =
                    `${currentPhoto + 1} / ${photos.length}`;

            }

        }


        /* =================================
           PREVIOUS PHOTO
        ================================= */

        if (previousButton) {

            previousButton.addEventListener("click", () => {

                showPhoto(currentPhoto - 1);

            });

            previousButton.disabled = photos.length < 2;

        }


        /* =================================
           NEXT PHOTO
        ================================= */

        if (nextButton) {

            nextButton.addEventListener("click", () => {

                showPhoto(currentPhoto + 1);

            });

            nextButton.disabled = photos.length < 2;

        }


        /* Display the first photograph */

        showPhoto(0);

    });

})();


// TWO TRUTHS & A LIE - CONNECT POPUP

const truthPopup = document.getElementById("truthPopup");
const openTruthPopup = document.getElementById("openTruthPopup");
const closeTruthPopup = document.getElementById("closeTruthPopup");

const copyTruthMessage = document.getElementById("copyTruthMessage");
const truthCopyStatus = document.getElementById("truthCopyStatus");

// OPEN POPUP
if (openTruthPopup && truthPopup) {
    openTruthPopup.addEventListener("click", () => {
        truthPopup.classList.add("active");
        truthPopup.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        document.getElementById("truthOne").focus();
    });
}

// CLOSE POPUP
function closeTruthModal() {
    if (!truthPopup) return;

    truthPopup.classList.remove("active");
    truthPopup.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (closeTruthPopup) {
    closeTruthPopup.addEventListener("click", closeTruthModal);
}

// CLOSE WHEN CLICKING OUTSIDE THE CARD
if (truthPopup) {
    truthPopup.addEventListener("click", (event) => {
        if (event.target === truthPopup) {
            closeTruthModal();
        }
    });
}

// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        truthPopup &&
        truthPopup.classList.contains("active")) {
        closeTruthModal();
    }
});

// COPY PERSONALIZED MESSAGE
if (copyTruthMessage) {
    copyTruthMessage.addEventListener("click", async () => {
        const statementOne = document.getElementById("truthOne").value.trim();
        const statementTwo = document.getElementById("truthTwo").value.trim();
        const statementThree = document.getElementById("truthThree").value.trim();

        if (!statementOne || !statementTwo || !statementThree) {
            truthCopyStatus.textContent =
                "Please fill in all three statements first.";
            return;
        }

        const message =
`Hey Jordyn!

I came across your portfolio and wanted to play Two Truths and a Lie!

Here are mine:

1. ${statementOne}
2. ${statementTwo}
3. ${statementThree}

Can you guess which one is the lie?`;

        try {
            await navigator.clipboard.writeText(message);

            truthCopyStatus.textContent =
                "Message copied! Head over to LinkedIn and paste it into your message.";

            copyTruthMessage.innerHTML =
                "✓ Message Copied!";
        } catch (error) {
            truthCopyStatus.textContent =
                "Couldn't copy automatically. Please check your browser permissions.";
        }
    });
}
