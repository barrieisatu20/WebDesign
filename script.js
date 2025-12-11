// Highlight active page in the navigation
document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop(); 
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        if(link.getAttribute("href") === currentPage){
            link.classList.add("active");
        }
    });

    // Contact form handling
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.querySelector('#full-name').value.trim();
            const email = document.querySelector('#email').value.trim();
            const message = document.querySelector('#message').value.trim();

            if (name === "" || email === "" || message === "") {
                const status = document.getElementById('contact-status');
                if (status) {
                    status.textContent = 'Please fill in all fields.';
                    status.classList.remove('success');
                    status.classList.add('error');
                }
                return;
            }

            // Save the contact info briefly and navigate to the matches page
            try {
                sessionStorage.setItem('contactName', name);
                sessionStorage.setItem('contactEmail', email);
                sessionStorage.setItem('contactMessage', message);
            } catch (err) {
                // ignore storage errors
            }

            // Give user feedback then redirect
            const status = document.getElementById('contact-status');
            if (status) {
                status.textContent = 'Message sent successfully! Redirecting to matches...';
                status.classList.remove('error');
                status.classList.add('success');
            }

            setTimeout(() => {
                form.reset();
                window.location.href = 'Match.html';
            }, 700);
        });
    }

    // Show welcome message on matches page if coming from contact form
    const welcome = document.getElementById('welcome-msg');
    if (welcome) {
        try {
            const name = sessionStorage.getItem('contactName');
            const message = sessionStorage.getItem('contactMessage');
            if (name) {
                welcome.innerHTML = `<strong>Thanks, ${escapeHtml(name)}!</strong> We received your message: <em>${escapeHtml(message || '')}</em>`;
                // Clear the stored data so message shows only once
                sessionStorage.removeItem('contactName');
                sessionStorage.removeItem('contactEmail');
                sessionStorage.removeItem('contactMessage');
            }
        } catch (err) {
            // ignore
        }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
});

// Optional: Show a message ONLY on the home page
if (window.location.pathname.includes("home.html")) {
    console.log("Welcome to Sierra Leone Football Agency!");
}

// Optional: Auto-load sample players on players.html
if (window.location.pathname.includes("players.html")) {

    const players = [
        {name: "Mohamed Kamara", position: "Forward", age: 19},
        {name: "Abu Sesay", position: "Midfielder", age: 21},
        {name: "Papa Koroma", position: "Goalkeeper", age: 18}
    ];

    const container = document.querySelector(".player-list");

    if (container) {
        container.innerHTML = ""; // clear old HTML

        players.forEach(player => {
            const card = document.createElement("div");
            card.classList.add("player-card");

            card.innerHTML = `
                <img src="player1.jpg" alt="${player.name}">
                <h3>${player.name}</h3>
                <p>Position: ${player.position}</p>
                <p>Age: ${player.age}</p>
            `;

            container.appendChild(card);
        });
    }
}