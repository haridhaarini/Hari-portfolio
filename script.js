const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    if (document.body.classList.contains("light-theme")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }
});

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
    if (navLinks.classList.contains("show")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {
        alert("Please fill all the fields!");
    } else {
        alert("Thank you! Your message has been submitted.");
        contactForm.reset();
    }
});
