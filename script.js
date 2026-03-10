document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent the default form submission
    document.getElementById("success-message").classList.remove("hidden"); // Show success message
    this.reset(); // Reset the form fields
});