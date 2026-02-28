// Calendar Booking Logic

// Open the modal and initialize the iframe if not already done
function openCalendar() {
    const modal = document.getElementById('calendar-modal');
    modal.style.display = 'flex';

    // Initialize calendar if empty
    const container = document.getElementById('calendar-container');
    if (container && container.innerHTML.includes('Le calendrier de réservation s\'affichera ici')) {
        // User's specific Google Calendar Link
        const calendarLink = "https://calendar.app.google/KHYR7F13nscjDfPs7?gv=true";

        container.innerHTML = `
            <iframe src="${calendarLink}" 
            style="border: 0;"
            width="100%" 
            height="100%" 
            frameborder="0"></iframe>
        `;
    }

    // Animate in
    const content = modal.querySelector('.popup-content');
    content.style.opacity = '0';
    content.style.transform = 'translateY(50px)';

    setTimeout(() => {
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
        content.style.transition = 'all 0.4s ease-out';
    }, 10);
}

function closeCalendar() {
    const modal = document.getElementById('calendar-modal');
    modal.style.display = 'none';
}

// Close on outside click
document.getElementById('calendar-modal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeCalendar();
    }
});
