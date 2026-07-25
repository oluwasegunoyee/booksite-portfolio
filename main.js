// ==============================
// MOBILE MENU TOGGLE
// ==============================
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ==============================
// CLOSE MENU UPON CLICKING LINKS
// ==============================
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ==============================
// NAVBAR SHADOW ON SCROLL
// ==============================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.12)";
    } else {
        header.style.boxShadow = "0 2px 20px rgba(0,0,0,.08)";
    }
});

// ==============================
// BACK TO TOP BUTTON LOGIC
// ==============================
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Select the main dropdown and the hidden subheading container
    const mainServiceSelect = document.querySelector('select[name="service"]');
    const subServiceGroup = document.getElementById('sub-service-group');
    const subServiceSelect = document.getElementById('sub-service');

    // Listen for changes on the main dropdown menu
    mainServiceSelect.addEventListener('change', function() {
        if (this.value === 'Book Editing') {
            // Show the sub-service dropdown if "Book Editing" is chosen
            subServiceGroup.style.display = 'block';
            subServiceSelect.required = true; // Make it a required field
        } else {
            // Hide it if any other service option is selected
            subServiceGroup.style.display = 'none';
            subServiceSelect.required = false; // Remove required restriction
            subServiceSelect.value = ''; // Reset its selection value
        }
    });
});
