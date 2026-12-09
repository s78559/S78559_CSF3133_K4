
/* =========================
   4. AUTOMATIC SLIDESHOW
========================= */

let slideIndex = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active-dot");
    });

    slideIndex = (index + slides.length) % slides.length;

    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active-dot");
}


// Next and previous buttons
function changeSlide(direction) {
    showSlide(slideIndex + direction);
}


// Select a particular slide
function currentSlide(index) {
    showSlide(index);
}


// Automatically change images every 4 seconds
setInterval(() => {
    changeSlide(1);
}, 4000);



/* =========================
   7. COLLAPSIBLE SECTION
========================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", function() {

        const currentItem = this.parentElement;

        // Close other FAQ sections
        document.querySelectorAll(".faq-item").forEach(item => {

            if (item !== currentItem) {
                item.classList.remove("open");

                const icon = item.querySelector(".faq-question i");
                icon.classList.remove("fa-minus");
                icon.classList.add("fa-plus");
            }

        });

        // Toggle current FAQ section
        currentItem.classList.toggle("open");

        const icon = this.querySelector("i");

        if (currentItem.classList.contains("open")) {
            icon.classList.remove("fa-plus");
            icon.classList.add("fa-minus");
        } else {
            icon.classList.remove("fa-minus");
            icon.classList.add("fa-plus");
        }

    });

});



/* =========================
   6. PROGRESS BAR
========================= */

const progressSection = document.querySelector("#progress");

const progressObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const progressBars = document.querySelectorAll(".progress-fill");

            progressBars.forEach(bar => {

                const percentage = bar.getAttribute("data-progress");

                bar.style.width = percentage + "%";

            });

            // Stop observing after animation
            progressObserver.unobserve(progressSection);

        }

    });

}, {
    threshold: 0.3
});

progressObserver.observe(progressSection);



/* =========================
   2. LOGIN FORM
========================= */

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    if (email.trim() === "" || password.trim() === "") {

        message.textContent = "Please fill in all fields.";

    } else {

        message.textContent =
            "Login form submitted successfully!";

        loginForm.reset();

    }

});
