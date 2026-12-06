document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show-nav");
        });
    }

    // 2. Dark / Light Mode Toggle
    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                themeToggle.textContent = "Light Mode";
            } else {
                themeToggle.textContent = "Dark Mode";
            }
        });
    }

    // 3. Ambience & Food Slider
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prev-slide");
    const nextBtn = document.getElementById("next-slide");
    let currentSlide = 0;

    function showSlide(index) {
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active-slide");
        }
        slides[index].classList.add("active-slide");
    }

    if (slides.length > 0 && prevBtn && nextBtn) {
        nextBtn.addEventListener("click", function () {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });

        prevBtn.addEventListener("click", function () {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });

        setInterval(function () {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);
    }

    // 4. Menu Category Filter (runs on Menu page)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuRows = document.querySelectorAll(".menu-row");

    if (filterButtons.length > 0 && menuRows.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const chosen = e.currentTarget.getAttribute("data-filter");

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                for (let k = 0; k < menuRows.length; k++) {
                    const rowCat = menuRows[k].getAttribute("data-category");
                    if (chosen === "all" || rowCat === chosen) {
                        menuRows[k].classList.remove("hidden-row");
                    } else {
                        menuRows[k].classList.add("hidden-row");
                    }
                }
            });
        }
    }

    // 5. Contact Form Validation Check
    const checkFormBtn = document.getElementById("check-form-btn");
    const formStatus = document.getElementById("form-status");

    if (checkFormBtn && formStatus) {
        checkFormBtn.addEventListener("click", function () {
            const nameInput = document.getElementById("customer-name");
            const emailInput = document.getElementById("customer-email");
            const messageInput = document.getElementById("customer-message");

            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const messageValue = messageInput.value.trim();

            if (nameValue.length < 2) {
                formStatus.textContent = "Please enter your name (at least 2 characters).";
            } else if (emailValue.indexOf("@") === -1) {
                formStatus.textContent = "Please enter a valid email address.";
            } else if (messageValue.length < 5) {
                formStatus.textContent = "Please write a short message (at least 5 characters).";
            } else {
                formStatus.textContent = "Looks good! Click Send Message to submit.";
            }
        });
    }
});
