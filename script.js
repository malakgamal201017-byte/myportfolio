const sections = document.querySelectorAll("ul");
const navLinks = document.querySelectorAll(".nav li");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});



const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (contactForm.checkValidity()) {

        formMessage.innerHTML =
        '<div class="alert alert-success">Message sent successfully!</div>';

        contactForm.reset();

    } else {

        formMessage.innerHTML =
        '<div class="alert alert-danger">Please fill in all fields correctly.</div>';

        contactForm.reportValidity();
    }

});