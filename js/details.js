document.addEventListener("DOMContentLoaded", () => {
    const hostProfile = document.getElementById("host-profile");

    if (hostProfile) {
        fetch("https://randomuser.me/api/")
            .then(response => response.json())
            .then(data => {
                const user = data.results[0];
                hostProfile.innerHTML = `
                    <h3 style="margin-bottom: 15px; color: var(--secondary-forest); font-size: 1.3rem;">შენი მასპინძელი</h3>
                    <div class="host-card">
                        <img src="${user.picture.medium}" alt="${user.name.first}" class="host-avatar">
                        <div>
                            <h4 style="font-size: 1.1rem; margin-bottom: 4px;">${user.name.first} ${user.name.last}</h4>
                            <p style="color: #666; font-size: 0.9rem;">📧 ${user.email}</p>
                            <p style="color: #666; font-size: 0.9rem;">📱 ${user.phone}</p>
                        </div>
                    </div>
                `;
            })
            .catch(() => {
                hostProfile.innerHTML = "<p style='color: red;'>მასპინძლის ინფორმაციის ჩატვირთვა ვერ მოხერხდა.</p>";
            });
    }

    const bookingForm = document.getElementById("booking-form");
    const bookingMessage = document.getElementById("booking-message");

    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            bookingMessage.classList.remove("hidden");
            bookingForm.reset();
            setTimeout(() => {
                bookingMessage.classList.add("hidden");
            }, 4000);
        });
    }
});