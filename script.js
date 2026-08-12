// Select the form
const form = document.querySelector("form");

form.addEventListener("submit", function () {
    console.log("Form submitted");
});

// Run this code when user submits the form
form.addEventListener("submit", function(event) {

    // Stop form from submitting for now
    // event.preventDefault();

    // Get values from the form
    const name = document.querySelector('input[name="name"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const address = document.querySelector('textarea[name="address"]').value;
    const contact = document.querySelector('input[name="contact"]').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const course = document.querySelector('select[name="course"]').value;

    // Display the data in the console
    console.log("Name :", name);
    console.log("Email :", email);
    console.log("Address :", address);
    console.log("Contact :", contact);
    console.log("Gender :", gender);
    console.log("Course :", course);

    // Success message
    alert("Your form successfully submitted.");
	// this.reset();
});