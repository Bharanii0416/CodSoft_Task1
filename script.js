
/* =====================================
   BHARANITHARAN M - PORTFOLIO JAVASCRIPT
===================================== */

// Mobile Navigation
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    const icon = menuIcon.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Close menu after clicking a link
navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");

        const icon = menuIcon.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// Active Navigation Highlight
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});


// Contact Form Submission using AJAX
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let formMessage = document.getElementById("formMessage");

        if (!formMessage) {
            formMessage = document.createElement("p");
            formMessage.id = "formMessage";
            contactForm.appendChild(formMessage);
        }

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
            return;
        }

        if (!emailPattern.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent = "Message must contain at least 10 characters.";
            formMessage.style.color = "red";
            return;
        }

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButton = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formMessage.textContent = "";

        try {
            const response = await fetch(
                "https://formsubmit.co/ajax/98a11d81e1c4c3c2b6cbf43c7fb5ca2b",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        subject: subject,
                        message: message,
                        _subject: "New Portfolio Contact Message",
                        _captcha: "true"
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !(data.success === "true" || data.success === true)) {
                throw new Error(data.message || "Message could not be sent.");
            }

            formMessage.textContent = "Message sent successfully!";
            formMessage.style.color = "green";
            contactForm.reset();

        } catch (error) {
            formMessage.textContent =
                "Message could not be sent. Please try again.";
            formMessage.style.color = "red";

        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = originalButton;
        }
    });
}
