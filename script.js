/* =========================================
   ABHISHEK DIGITAL SOLUTIONS
   MAIN JAVASCRIPT FILE
========================================= */


/* =========================================
   PAGE LOADER
========================================= */

window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    setTimeout(function () {
        loader.classList.add("loader-hide");
    }, 700);
});


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navbar.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

}


/* =========================================
   CLOSE MOBILE MENU AFTER CLICK
========================================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuBtn) {
            const icon = menuBtn.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

});


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const header = document.getElementById("header");

window.addEventListener("scroll", function () {

    if (header) {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

});


/* =========================================
   BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (backToTop) {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

});


if (backToTop) {

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

function revealOnScroll() {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(function (element) {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

}


window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}


window.addEventListener("scroll", updateActiveLink);


/* =========================================
   CONTACT FORM TO WHATSAPP
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const name = document.getElementById("name").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const service = document.getElementById("service").value;

        const message = document.getElementById("message").value.trim();


        if (!name || !phone || !service || !message) {

            alert("Please fill all the details.");

            return;

        }


        const whatsappNumber = "917800097612";


        const whatsappMessage =
            "Hello Abhishek Digital Solutions!%0A%0A" +
            "*New Service Request*%0A%0A" +
            "*Name:* " + encodeURIComponent(name) + "%0A" +
            "*Phone:* " + encodeURIComponent(phone) + "%0A" +
            "*Service:* " + encodeURIComponent(service) + "%0A" +
            "*Project Details:* " + encodeURIComponent(message);


        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            whatsappMessage;


        window.open(whatsappURL, "_blank");


        contactForm.reset();

    });

}


/* =========================================
   SMOOTH BUTTON CLICK EFFECT
========================================= */

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .login-btn"
);

buttons.forEach(function (button) {

    button.addEventListener("mouseenter", function () {
        button.style.transition = "0.3s ease";
    });

});


/* =========================================
   PREVENT EMPTY HASH JUMP
========================================= */

document.querySelectorAll('a[href="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {
        event.preventDefault();
    });

});


/* =========================================
   PAGE FADE-IN
========================================= */

document.body.style.opacity = "0";

window.addEventListener("load", function () {

    setTimeout(function () {

        document.body.style.transition = "opacity 0.5s ease";
        document.body.style.opacity = "1";

    }, 100);

});


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "%cAbhishek Digital Solutions",
    "color:#123c8c;font-size:20px;font-weight:bold;"
);

console.log(
    "%cWebsite loaded successfully!",
    "color:#f5b301;font-size:14px;"
);












const adminCredentials =
    document.getElementById("adminCredentials");


adminLoginBtn.addEventListener(
    "click",
    function () {

        loginType = "admin";

        adminLoginBtn.classList.add("active");
        userLoginBtn.classList.remove("active");

        loginButtonText.textContent =
            "Admin Login";

        adminCredentials.classList.add("show");
    }
);


userLoginBtn.addEventListener(
    "click",
    function () {

        loginType = "user";

        userLoginBtn.classList.add("active");
        adminLoginBtn.classList.remove("active");

        loginButtonText.textContent =
            "User Login";

        adminCredentials.classList.remove("show");
    }
);










