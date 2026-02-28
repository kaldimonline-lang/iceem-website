function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-grid .gallery-item');
    const buttons = document.querySelectorAll('.tab-btn');

    // Update buttons
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase().includes(category === 'all' ? 'tout' : category === 'photo' ? 'photos' : 'vidéos')) {
            btn.classList.add('active');
        }
    });

    // Filter items
    items.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            if (item.classList.contains(category)) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        }
    });
}
