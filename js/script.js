
// Display a welcome message in the browser console
console.log("Welcome to My Portfolio!");

// Update the footer year automatically
const footerYear = document.querySelector("footer p");

if (footerYear) {
    footerYear.innerHTML =
        "&copy; " + new Date().getFullYear() +
        " My Portfolio. All rights reserved.";
}

// Contact form functionality
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your message has been received.");

        contactForm.reset();
    });
}
