
/* =====================================
   PART 1: AUTOMATIC SLIDESHOW
===================================== */

// Get all slideshow images
let slideIndex = 0;

const slides = document.getElementsByClassName("slide");


// Function to display slideshow images
function showSlides() {

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }

    // Display the current slide
    slides[slideIndex].style.display = "block";

    // Move to the next slide
    slideIndex++;

    // Return to the first slide when reaching the end
    if (slideIndex >= slides.length) {

        slideIndex = 0;

    }

    // Automatically change image every 3 seconds
    setTimeout(showSlides, 3000);

}


// Start slideshow
showSlides();



/* =====================================
   PART 2: VOLUNTEER PROGRESS BAR
===================================== */

// Initialize progress
let progress = 0;


// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");

const progressBar = document.getElementById("bar");
const percentageText = document.getElementById("percentage");
const message = document.getElementById("message");


// Function to update progress display
function updateProgress() {

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    percentageText.textContent = progress + "%";

}


// Join as volunteer button
joinButton.addEventListener("click", function() {

    // Increase progress by 10%
    if (progress < 100) {

        progress += 10;

    }

    // Update progress display
    updateProgress();


    // Check whether registration is full
    if (progress >= 100) {

        progress = 100;

        updateProgress();

        message.textContent = "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

    } else {

        message.textContent = "Thank you for joining as a volunteer!";

    }

});


// Reset button
resetButton.addEventListener("click", function() {

    // Reset progress to zero
    progress = 0;

    updateProgress();

    // Enable Join button again
    joinButton.disabled = false;

    // Reset message
    message.textContent = "Registration is now open!";

});



/* =====================================
   PART 2: INDEPENDENT FAQ COLLAPSIBLE
===================================== */

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".collapsible");


// Add click event to each FAQ button
faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the corresponding answer panel
        const panel = document.getElementById(
            button.getAttribute("aria-controls")
        );

        // Check whether the current FAQ is open
        const isOpen = button.getAttribute("aria-expanded") === "true";

        // Toggle current FAQ independently
        button.setAttribute("aria-expanded", !isOpen);

        // Show or hide the answer
        panel.hidden = isOpen;

        // Change plus and minus icon
        const icon = button.querySelector(".faq-icon");

        if (isOpen) {

            icon.textContent = "+";

        } else {

            icon.textContent = "-";

        }

    });

});
