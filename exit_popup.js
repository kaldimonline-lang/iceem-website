let exitPopupShown = false;

// FORCE ENABLE POPUP FOR TESTING
// Check if user already converted or closed
const urlParams = new URLSearchParams(window.location.search);
// Temporarily disabled the "already converted" check so the user can see it
if (false && localStorage.getItem('iceem_lead_converted') === 'true' && !urlParams.has('debug_popup')) {
    exitPopupShown = true;
    console.log("Exit popup suppressed.");
} else {
    console.log("Exit popup enabled for testing.");
    // Reset state to ensure it can trigger
    exitPopupShown = false;
    localStorage.removeItem('iceem_popup_seen');
}

// Desktop: Mouse Leave Intent
document.addEventListener('mouseleave', function (e) {
    if (e.clientY < 0 && !exitPopupShown) {
        showExitPopup();
    }
});

// Mobile: Timer (since no mouseleave)
setTimeout(() => {
    if (!exitPopupShown && window.innerWidth < 768) {
        showExitPopup();
    }
}, 15000); // Show after 15 seconds on mobile

function showExitPopup() {
    if (exitPopupShown) return;
    document.getElementById('exit-popup').style.display = 'flex';
    exitPopupShown = true;
    // Removed localStorage.setItem('iceem_popup_seen', 'true'); to allow showing again
}

function closeExitPopup() {
    document.getElementById('exit-popup').style.display = 'none';
    exitPopupShown = false; // Reset to allow showing again if user tries to leave again
}

function handleLeadMagnetSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('lead-name').value;
    const phone = document.getElementById('lead-phone').value;
    const email = document.getElementById('lead-email').value;

    if (name && phone && email) {
        // Simulate API call / Email sending
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerText;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
        btn.disabled = true;

        setTimeout(() => {
            // Success
            localStorage.setItem('iceem_lead_converted', 'true');

            // Download Logic
            downloadGuide();

            btn.innerHTML = '<i class="fas fa-check"></i> Guide Envoyé !';
            btn.style.background = '#28a745';

            setTimeout(() => {
                closeExitPopup();
            }, 2000);
        }, 1500);
    }
}

function downloadGuide() {
    // Direct link to the file in assets
    const link = document.createElement('a');
    link.href = 'assets/docs/Guide_Infections_Nosocomiales_ICEEM.pdf';
    link.download = 'Guide_Infections_Nosocomiales_ICEEM.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
