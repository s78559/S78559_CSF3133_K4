
// =====================================
// PART 1: FORM PROGRESS BAR
// =====================================

// Get all required form fields
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const activityField = document.getElementById("activity");


// Store all form fields in an array
const fields = [
    nameField,
    emailField,
    phoneField,
    activityField
];


// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");
const progressMessage = document.getElementById("progressMessage");


// =====================================
// PART 2: UPDATE PROGRESS FUNCTION
// =====================================

function updateProgress() {

    // Count the number of completed fields
    let completedFields = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {

            completedFields++;

        }

    });


    // Calculate progress percentage
    let progress = completedFields * 25;


    // Update progress bar width
    progressBar.style.width = progress + "%";


    // Display percentage as text
    percentage.textContent = progress + "%";


    // Display message when all fields are completed
    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent =
            "Please complete all fields. " +
            (100 - progress) + "% remaining.";

    }


    // Clear previous submission message when form changes
    document.getElementById("submitMessage").textContent = "";

}


// =====================================
// PART 3: DETECT FORM FIELD CHANGES
// =====================================

// Add input event to text fields
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    // Add change event for selection field
    field.addEventListener("change", updateProgress);

});


// =====================================
// PART 4: FORM SUBMISSION
// =====================================

const membershipForm = document.getElementById("membershipForm");

membershipForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();


    // Check whether all fields are completed
    let allCompleted = fields.every(function(field) {

        return field.value.trim() !== "";

    });


    if (allCompleted) {

        document.getElementById("submitMessage").textContent =
            "Thank you! Your membership form is ready.";

        // Reset form after successful demonstration
        membershipForm.reset();

        // Update progress back to zero
        updateProgress();

    }

});
