// Social Proof Notification Script
const socialProofData = [
    // Tunisia
    { action: "a demandé un audit", location: "Clinique Pasteur (Tunis)", time: "à l'instant" },
    { action: "a téléchargé le guide", location: "Clinique Les Oliviers (Sousse)", time: "il y a 2 min" },
    { action: "a réservé une démo", location: "Polyclinique Les Jasmins (Tunis)", time: "il y a 12 min" },
    { action: "a demandé un RDV", location: "Clinique Hannibal (Tunis)", time: "il y a 45 min" },
    { action: "a demandé un devis", location: "Clinique Avicenne (Tunis)", time: "il y a 5 min" },
    { action: "a demandé un audit", location: "Polyclinique Hammamet", time: "il y a 22 min" },
    { action: "a contacté l'équipe", location: "Clinique Carthagene (Tunis)", time: "il y a 8 min" },

    // Algeria
    { action: "a demandé un devis", location: "Clinique Chiffa (Alger)", time: "il y a 15 min" },
    { action: "a téléchargé le guide", location: "Clinique Al-Azhar (Alger)", time: "il y a 30 min" },

    // Morocco
    { action: "a réservé une démo", location: "Clinique Agdal (Rabat)", time: "il y a 10 min" },
    { action: "a demandé un audit", location: "Hôpital Cheikh Khalifa (Casablanca)", time: "il y a 1 heure" },

    // Libya
    { action: "a demandé un devis", location: "Clinique Al-Afia (Tripoli)", time: "il y a 20 min" },
    { action: "a contacté l'équipe", location: "Misrata Medical Center (Misrata)", time: "il y a 40 min" },
    { action: "a téléchargé le guide", location: "Benghazi Medical Center (Benghazi)", time: "il y a 55 min" }
];

function showNotification() {
    // Check if one already exists
    if (document.querySelector('.social-proof-notification')) return;

    const notification = document.createElement('div');
    notification.className = 'social-proof-notification';

    const randomData = socialProofData[Math.floor(Math.random() * socialProofData.length)];

    notification.innerHTML = `
    <div class="sp-icon"><i class="fas fa-check-circle"></i></div>
    <div class="sp-content">
      <p><strong>${randomData.location}</strong></p>
      <p>${randomData.action} <span class="sp-time">${randomData.time}</span></p>
    </div>
    <div class="sp-close" onclick="this.parentElement.remove()">×</div>
  `;

    document.body.appendChild(notification);

    // Animation In
    setTimeout(() => {
        notification.classList.add('visible');
    }, 100);

    // Auto Hide
    setTimeout(() => {
        notification.classList.remove('visible');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 500);
    }, 5000); // Show for 5 seconds
}

// Initial Delay then Interval
setTimeout(() => {
    showNotification();
    setInterval(showNotification, 180000); // Every 3 minutes (180,000 ms)
}, 30000); // Start after 30 seconds
