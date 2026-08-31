// ========================================
// FAQ ACCORDION
// ========================================

const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {

    const button = faq.querySelector("button");

    button.addEventListener("click", () => {

        faqs.forEach((item) => {

            if (item !== faq) {
                item.classList.remove("active");
            }

        });

        faq.classList.toggle("active");

    });

});


// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".navbar nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }

    });

}


// ========================================
// CLOSE MOBILE MENU AFTER CLICK
// ========================================

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (nav) {
            nav.classList.remove("active");
        }

        if (menuBtn) {
            menuBtn.textContent = "☰";
        }

    });

});


// ========================================
// EXPLORE PROJECTS BUTTON
// ========================================

const secondaryButtons = document.querySelectorAll(".secondary-btn");

secondaryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const projects = document.getElementById("projects");

        if (projects) {

            projects.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ========================================
// START EARNING BUTTONS
// ========================================

const primaryButtons = document.querySelectorAll(".primary-btn");

primaryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const text = button.textContent.trim();

        if (text.includes("Start Earning")) {

            const projects = document.getElementById("projects");

            if (projects) {

                projects.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

        if (text.includes("Post a Project")) {

            alert(
                "Thanks for your interest! Project posting will be available soon."
            );

        }

    });

});