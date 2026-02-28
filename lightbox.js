// Lightbox Functionality
document.addEventListener('DOMContentLoaded', function () {
    // Create Lightbox Elements
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.display = 'none';
    lightbox.style.position = 'fixed';
    lightbox.style.zIndex = '10001';
    lightbox.style.top = '0';
    lightbox.style.left = '0';
    lightbox.style.width = '100%';
    lightbox.style.height = '100%';
    lightbox.style.backgroundColor = 'rgba(0,0,0,0.9)';
    lightbox.style.justifyContent = 'center';
    lightbox.style.alignItems = 'center';
    lightbox.style.cursor = 'zoom-out';

    const img = document.createElement('img');
    img.id = 'lightbox-img';
    img.style.maxWidth = '90%';
    img.style.maxHeight = '90%';
    img.style.borderRadius = '5px';
    img.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
    img.style.transition = 'transform 0.3s';

    lightbox.appendChild(img);
    document.body.appendChild(lightbox);

    // Add click event to all images
    const images = document.querySelectorAll('img');
    images.forEach(image => {
        // Exclude small icons or logos if needed (e.g. by width or specific classes)
        // For now, allow all as requested ("n'importe quelle image")
        if (image.closest('.nav-links') || image.closest('.navbar')) return; // Optional: exclude navbar logo/icons

        image.style.cursor = 'zoom-in';
        image.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default link behavior if wrapped in <a>
            img.src = this.src;
            lightbox.style.display = 'flex';
        });
    });

    // Close Lightbox
    lightbox.addEventListener('click', function () {
        lightbox.style.display = 'none';
    });
});
