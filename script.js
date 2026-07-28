window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", () => {

    const revealSections = document.querySelectorAll(
        "section, header, footer"
    );

    revealSections.forEach((element) => {
        element.classList.add("reveal");
    });

    document.querySelectorAll(".row").forEach((row) => {

        const children = row.querySelectorAll(
            ".col, .box, .plan-box, li"
        );

        if (children.length >= 2) {
            row.classList.add("reveal-stagger");
        }

    });

    const targets = document.querySelectorAll(
        ".reveal, .reveal-stagger"
    );

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    targets.forEach((target) => {
        observer.observe(target);
    });

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach((link) => {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    targetId &&
                    targetId !== "#"
                ) {

                    const target =
                        document.querySelector(targetId);

                    if (target) {

                        event.preventDefault();

                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }

            }
        );

    });

    const contactForm =
        document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                alert(
                    "Thank you! Your message has been submitted."
                );

                contactForm.reset();

            }
        );

    }

});