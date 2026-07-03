document.addEventListener("DOMContentLoaded", () => {
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const content = header.nextElementSibling;
            const span = header.querySelector("span");
            
            document.querySelectorAll(".accordion-content").forEach(item => {
                if (item !== content) {
                    item.style.maxHeight = null;
                    item.previousElementSibling.querySelector("span").textContent = "+";
                }
            });

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                span.textContent = "+";
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
                span.textContent = "-";
            }
        });
    });

    const contactForm = document.getElementById("contact-form");
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("მადლობა! თქვენი შეტყობინება წარმატებით გაიგზავნა.");
        contactForm.reset();
    });
});