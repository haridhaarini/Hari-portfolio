
// ==========================================
// HARI DHAARINI PORTFOLIO - JAVASCRIPT
// ==========================================


// 1. MOBILE MENU OPEN AND CLOSE

let menuBtn = document.querySelector(".menu-btn");

let navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// 2. NAVBAR LINK CLICK - CLOSE MENU

let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// 3. DARK MODE AND LIGHT MODE

let themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeBtn.textContent = "Light Mode";

    } else {

        themeBtn.textContent = "Dark Mode";

    }

});


// 4. SMOOTH SCROLLING

let allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let sectionId = link.getAttribute("href");

        let section = document.querySelector(sectionId);

        if (section) {

            event.preventDefault();

            section.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// 5. AUTOMATIC FOOTER YEAR

let year = document.querySelector("#year");

if (year) {

    year.textContent = new Date().getFullYear();

}


// 6. CONTACT FORM VALIDATION

let contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.querySelector("#name").value.trim();

        let email = document.querySelector("#email").value.trim();

        let subject = document.querySelector("#subject").value.trim();

        let message = document.querySelector("#message").value.trim();


        // Check Empty Fields

        if (name === "" || email === "" ||
            subject === "" || message === "") {

            alert("Please fill all the fields!");

            return;

        }


        // Check Email Format

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address!");

            return;

        }


        // Success Message

        alert("Thank you, " + name + "! Your message has been submitted.");

        contactForm.reset();

    });

}


// 7. NAVBAR SCROLL EFFECT

let header = document.querySelector("header");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// 8. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    let clickedInsideMenu = navLinks.contains(event.target);

    let clickedMenuButton = menuBtn.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        navLinks.classList.remove("active");

    }

});


// 9. RESET MOBILE MENU WHEN SCREEN SIZE CHANGES

window.addEventListener("resize", function() {

    if (window.innerWidth > 768) {

        navLinks.classList.remove("active");

    }

});
