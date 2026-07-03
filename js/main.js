document.addEventListener("DOMContentLoaded", () => {

    const burger = document.getElementById("burger-menu");
    const nav = document.querySelector(".nav-links");
    if (burger) {
        burger.addEventListener("click", () => {
            nav.classList.toggle("active");
            burger.classList.toggle("toggle");
        });
    }

    const header = document.getElementById("main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    const flapTbilisi = document.getElementById("flap-tbilisi");
    if (flapTbilisi) {
        function animateFlap(element, targetValue) {
            let current = 0;
            let interval = setInterval(() => {
                current += 1;
                element.textContent = current < 10 ? "0" + current : current;
                if (current >= targetValue) clearInterval(interval);
            }, 50);
        }
        setTimeout(() => animateFlap(document.getElementById("flap-tbilisi"), 14), 300);
        setTimeout(() => animateFlap(document.getElementById("flap-batumi"), 8), 600);
        setTimeout(() => animateFlap(document.getElementById("flap-kutaisi"), 5), 900);
    }

    async function fetchRandomFreelancer() {
        const userContainer = document.getElementById('random-user');
        if (!userContainer) return;

        try {
            const response = await fetch('https://randomuser.me/api/');
            const data = await response.json();
            const user = data.results[0];

            userContainer.innerHTML = `
                <img src="${user.picture.large}" alt="Freelancer">
                <div>
                    <p style="font-size: 0.85rem; color: #555; text-transform: uppercase;">გუნდის ახალი წევრი</p>
                    <h4 style="margin: 5px 0;">${user.name.first} ${user.name.last}</h4>
                    <p style="font-size: 0.9rem;">${user.location.country}</p>
                </div>
            `;
        } catch (error) {
            userContainer.innerHTML = "<p>მონაცემები ვერ ჩაიტვირთა.</p>";
        }
    }
    fetchRandomFreelancer();


    if (!localStorage.getItem('cookiesAccepted')) {
        
        const cookieBanner = document.createElement('div');
        cookieBanner.id = 'cookie-notification';
        
        cookieBanner.innerHTML = `
            <div class="cookie-content">
                <h4>🍪 Cookies</h4>
                <p>ჩვენ ვიყენებთ ქუქი-ფაილებს (Cookies), რათა უზრუნველვყოთ საიტის უკეთესი გამოცდილება. საიტის გამოყენების გაგრძელებით თქვენ ეთანხმებით ჩვენს პოლიტიკას.</p>
            </div>
            <div class="cookie-buttons">
                <button id="accept-cookies">ვეთანხმები</button>
            </div>
        `;

        document.body.appendChild(cookieBanner);

        document.getElementById('accept-cookies').addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieBanner.style.opacity = '0';
            setTimeout(() => {
                cookieBanner.style.display = 'none';
            }, 300); 
        });
    }

});