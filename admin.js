let adminMode = false;
let db;

// Initialize IndexedDB
const request = indexedDB.open("IceemAssetsDB", 1);
request.onupgradeneeded = function (event) {
    db = event.target.result;
    db.createObjectStore("assets", { keyPath: "id" });
};
request.onsuccess = function (event) {
    db = event.target.result;
    loadAssetsFromDB(); // Load all assets on startup
};
request.onerror = function (event) {
    console.error("IndexedDB error:", event.target.errorCode);
};

function toggleAdminPanel() {
    if (!adminMode) {
        const password = prompt("Entrez le mot de passe administrateur :");
        if (password === "iceem2025") {
            adminMode = true;
            enableAdmin();
        } else {
            if (password !== null) alert("Mot de passe incorrect.");
        }
    } else {
        adminMode = false;
        disableAdmin();
    }
}

function enableAdmin() {
    // Create Admin Toolbar
    const toolbar = document.createElement('div');
    toolbar.id = 'admin-toolbar';
    toolbar.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 10px;">🛠️ Mode Édition</div>
        <div style="margin-bottom: 10px;">
            <label>Couleur Principale</label>
            <input type="color" id="primary-color-picker" value="#0056b3" onchange="updateColor('--primary-color', this.value)">
        </div>
        <div style="margin-bottom: 10px;">
            <label>Couleur Accent</label>
            <input type="color" id="accent-color-picker" value="#28a745" onchange="updateColor('--accent-color', this.value)">
        </div>
        <hr style="border: 0; border-top: 1px solid #555; margin: 10px 0;">
        <div style="font-size: 0.8rem; color: #aaa; margin-bottom: 10px;">Cliquez sur n'importe quel texte pour l'éditer.</div>
        
        <!-- Video Upload -->
        <div style="margin-bottom: 10px;">
            <label style="font-size: 0.8rem;">Changer Vidéo Hero (Fichier)</label>
            <input type="file" id="hero-video-upload" accept="video/*" style="font-size: 0.7rem; color: white;">
        </div>
        <div style="margin-bottom: 10px;">
            <label style="font-size: 0.8rem;">OU Lien Vidéo (YouTube/MP4)</label>
            <div style="display: flex; gap: 5px;">
                <input type="text" id="hero-video-url" placeholder="https://..." style="width: 100%; padding: 5px; font-size: 0.7rem;">
                <button onclick="loadVideoFromUrl()" style="font-size: 0.7rem; cursor: pointer;">Go</button>
            </div>
        </div>

        <button onclick="saveChanges()" style="width: 100%; background: #28a745; color: white; border: none; padding: 8px; border-radius: 5px; cursor: pointer;">💾 Sauvegarder (Sur cet écran uniquement)</button>
        <p style="font-size: 0.7rem; color: #ffc107; margin-top: 5px; line-height: 1.2;">
            ⚠️ <strong>Attention :</strong> Ces modifications ne sont visibles QUE sur cet ordinateur. Elles ne s'afficheront pas sur mobile ou pour vos clients.
            <br><br>
            Pour publier officiellement, contactez le développeur.
        </p>
        
        <!-- PDF Upload -->
        <button id="btn-upload-pdf" style="width: 100%; background: #17a2b8; color: white; border: none; padding: 8px; border-radius: 5px; cursor: pointer; margin-top: 5px;">📄 Upload Guide PDF</button>

        <button onclick="clearChanges()" style="width: 100%; background: #ffc107; color: black; border: none; padding: 8px; border-radius: 5px; cursor: pointer; margin-top: 5px;">🔄 Réinitialiser</button>
        <button onclick="toggleAdminPanel()" style="width: 100%; background: #dc3545; color: white; border: none; padding: 8px; border-radius: 5px; cursor: pointer; margin-top: 5px;">Fermer</button>
    `;

    // Style Toolbar
    toolbar.style.position = 'fixed';
    toolbar.style.top = '20px';
    toolbar.style.right = '20px';
    toolbar.style.width = '220px';
    toolbar.style.background = '#333';
    toolbar.style.color = 'white';
    toolbar.style.padding = '15px';
    toolbar.style.borderRadius = '10px';
    toolbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
    toolbar.style.zIndex = '10001';
    toolbar.style.fontFamily = 'sans-serif';

    document.body.appendChild(toolbar);

    // Handle Video Upload (File) with IndexedDB
    document.getElementById('hero-video-upload').addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
            saveAssetToDB("hero_video", file, "file");
            const url = URL.createObjectURL(file);
            updateHeroVideo(url, file.type);
            alert("Vidéo chargée ! N'oubliez pas de cliquer sur 'Sauvegarder'.");
        }
    });

    // Handle PDF Upload
    document.getElementById('btn-upload-pdf').onclick = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/pdf';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                saveAssetToDB('lead_magnet_pdf', file, 'pdf');
                alert("Guide PDF sauvegardé avec succès !");
            }
        };
        input.click();
    };

    // Make Text Editable
    document.body.contentEditable = 'true';
    document.getElementById('admin-toolbar').contentEditable = 'false'; // Exclude toolbar
    document.body.style.cursor = 'text';

    // Image Editing (Standard Images)
    const images = document.getElementsByTagName('img');
    for (let img of images) {
        if (!img.closest('#admin-toolbar') && !img.closest('.gallery-slot') && !img.closest('.trust-image-container')) {
            img.style.border = '2px dashed #ffc107';
            img.style.cursor = 'pointer';
            img.onclick = function (e) {
                e.preventDefault();
                e.stopPropagation();

                // Get current size (percentage)
                let currentWidth = this.style.width ? parseInt(this.style.width) : 100;
                if (isNaN(currentWidth)) currentWidth = 100;

                showMediaModal('image', currentWidth, (action, value, size) => {
                    if (action === 'resize') {
                        this.style.width = size + '%';
                    } else if (action === 'url') {
                        this.src = value;
                        this.style.width = size + '%';
                    } else if (action === 'file') {
                        this.src = URL.createObjectURL(value);
                        this.style.width = size + '%';
                    }
                });
            };
        }
    }

    // Trust Image Editing
    const trustContainer = document.querySelector('.trust-image-container img');
    if (trustContainer) {
        trustContainer.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();

            let currentWidth = this.style.width ? parseInt(this.style.width) : 70; // Default 70 for trust
            if (isNaN(currentWidth)) currentWidth = 70;

            showMediaModal('image', currentWidth, (action, value, size) => {
                if (action === 'resize') {
                    this.style.width = size + '%';
                    saveAssetToDB("trust_image", null, "resize", size); // Special type for resize only
                } else if (action === 'file') {
                    saveAssetToDB("trust_image", value, "image_file", size);
                    this.src = URL.createObjectURL(value);
                    this.style.width = size + '%';
                } else if (action === 'url') {
                    this.src = value;
                    this.style.width = size + '%';
                }
            });
        };
    }

    // Gallery Slots Editing
    const gallerySlots = document.querySelectorAll('.gallery-slot');
    for (let slot of gallerySlots) {
        slot.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();

            const isVideo = this.classList.contains('video-slot');
            const mediaType = isVideo ? 'video' : 'image';

            // Try to find existing media to get size
            const existingMedia = this.querySelector('img, video, iframe');
            let currentWidth = existingMedia && existingMedia.style.width ? parseInt(existingMedia.style.width) : 100;
            if (isNaN(currentWidth)) currentWidth = 100;

            showMediaModal(mediaType, currentWidth, (action, value, size) => {
                const id = this.getAttribute('data-id');

                if (action === 'resize') {
                    const media = this.querySelector('img, video, iframe');
                    if (media) media.style.width = size + '%';
                    updateAssetSizeInDB(id, size);
                } else if (action === 'file') {
                    const dbType = isVideo ? "video_file" : "image_file";
                    saveAssetToDB(id, value, dbType, size);

                    const url = URL.createObjectURL(value);
                    if (isVideo) {
                        updateVideoSlot(this, url, 'file', value.type, size);
                    } else {
                        this.innerHTML = `<img src="${url}" alt="Galerie" style="width: ${size}%; height: 100%; object-fit: cover;">`;
                    }
                } else if (action === 'url') {
                    if (isVideo) {
                        updateVideoSlot(this, value, 'url', null, size);
                    } else {
                        this.innerHTML = `<img src="${value}" alt="Galerie" style="width: ${size}%; height: 100%; object-fit: cover;">`;
                        saveAssetToDB(this.getAttribute('data-id'), value, 'url', size);
                    }
                }
            });
        };
    }

    document.body.classList.add('admin-mode');
    alert("Mode Édition Activé !");
}

// Helper to show selection modal
function showMediaModal(mediaType, currentSize, callback) {
    // Create Modal Overlay
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(0,0,0,0.5)';
    overlay.style.zIndex = '10002';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';

    // Create Modal Content
    const modal = document.createElement('div');
    modal.style.background = 'white';
    modal.style.padding = '30px';
    modal.style.borderRadius = '15px';
    modal.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
    modal.style.textAlign = 'center';
    modal.style.maxWidth = '400px';
    modal.style.width = '90%';

    const title = document.createElement('h3');
    title.innerText = mediaType === 'video' ? 'Modifier Vidéo' : 'Modifier Photo';
    title.style.marginBottom = '20px';
    title.style.color = '#333';
    modal.appendChild(title);

    // Size Slider
    const sizeContainer = document.createElement('div');
    sizeContainer.style.marginBottom = '20px';
    sizeContainer.style.textAlign = 'left';

    const sizeLabel = document.createElement('label');
    sizeLabel.innerText = `Taille: ${currentSize}%`;
    sizeLabel.style.fontWeight = 'bold';
    sizeLabel.style.display = 'block';
    sizeLabel.style.marginBottom = '5px';

    const sizeSlider = document.createElement('input');
    sizeSlider.type = 'range';
    sizeSlider.min = '10';
    sizeSlider.max = '100';
    sizeSlider.value = currentSize;
    sizeSlider.style.width = '100%';

    sizeSlider.oninput = function () {
        sizeLabel.innerText = `Taille: ${this.value}%`;
    };

    sizeContainer.appendChild(sizeLabel);
    sizeContainer.appendChild(sizeSlider);
    modal.appendChild(sizeContainer);

    // Resize Only Button
    const btnResize = document.createElement('button');
    btnResize.innerHTML = '📏 Appliquer Taille Uniquement';
    btnResize.style.display = 'block';
    btnResize.style.width = '100%';
    btnResize.style.padding = '10px';
    btnResize.style.marginBottom = '15px';
    btnResize.style.background = '#17a2b8';
    btnResize.style.color = 'white';
    btnResize.style.border = 'none';
    btnResize.style.borderRadius = '8px';
    btnResize.style.cursor = 'pointer';

    btnResize.onclick = () => {
        callback('resize', null, sizeSlider.value);
        document.body.removeChild(overlay);
    };
    modal.appendChild(btnResize);

    // Divider
    const hr = document.createElement('hr');
    hr.style.margin = '15px 0';
    hr.style.border = '0';
    hr.style.borderTop = '1px solid #eee';
    modal.appendChild(hr);

    // File Button
    const btnFile = document.createElement('button');
    btnFile.innerHTML = '📁 Choisir un fichier (Local)';
    btnFile.style.display = 'block';
    btnFile.style.width = '100%';
    btnFile.style.padding = '12px';
    btnFile.style.marginBottom = '10px';
    btnFile.style.background = '#0056b3';
    btnFile.style.color = 'white';
    btnFile.style.border = 'none';
    btnFile.style.borderRadius = '8px';
    btnFile.style.cursor = 'pointer';
    btnFile.style.fontSize = '1rem';

    btnFile.onclick = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = mediaType === 'video' ? 'video/*' : 'image/*';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                callback('file', file, sizeSlider.value);
                document.body.removeChild(overlay);
            }
        };
        input.click();
    };
    modal.appendChild(btnFile);

    // URL Button
    const btnUrl = document.createElement('button');
    btnUrl.innerHTML = mediaType === 'video' ? '🔗 Lien YouTube / URL' : '🔗 Lien URL';
    btnUrl.style.display = 'block';
    btnUrl.style.width = '100%';
    btnUrl.style.padding = '12px';
    btnUrl.style.marginBottom = '10px';
    btnUrl.style.background = '#f8f9fa';
    btnUrl.style.color = '#333';
    btnUrl.style.border = '1px solid #ddd';
    btnUrl.style.borderRadius = '8px';
    btnUrl.style.cursor = 'pointer';
    btnUrl.style.fontSize = '1rem';

    btnUrl.onclick = () => {
        const url = prompt("Entrez l'URL :");
        if (url) {
            callback('url', url, sizeSlider.value);
            document.body.removeChild(overlay);
        }
    };
    modal.appendChild(btnUrl);

    // Cancel Button
    const btnCancel = document.createElement('button');
    btnCancel.innerText = 'Annuler';
    btnCancel.style.background = 'transparent';
    btnCancel.style.border = 'none';
    btnCancel.style.color = '#888';
    btnCancel.style.cursor = 'pointer';
    btnCancel.style.marginTop = '10px';
    btnCancel.onclick = () => document.body.removeChild(overlay);
    modal.appendChild(btnCancel);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
}

function updateVideoSlot(slot, src, type, mimeType, size) {
    let content = '';
    let youtubeId = null;
    const widthStyle = size ? `width:${size}%;` : 'width:100%;';

    if (type === 'url' && (src.includes('youtube.com') || src.includes('youtu.be'))) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = src.match(regExp);
        if (match && match[2].length === 11) {
            youtubeId = match[2];
        }
    }

    if (youtubeId) {
        content = `<iframe src="https://www.youtube.com/embed/${youtubeId}" frameborder="0" allowfullscreen style="${widthStyle} height:100%;"></iframe>`;
        saveAssetToDB(slot.getAttribute('data-id'), src, 'url', size);
    } else {
        content = `<video controls style="${widthStyle} height:100%;"><source src="${src}" type="${mimeType || 'video/mp4'}"></video>`;
        if (type === 'url') saveAssetToDB(slot.getAttribute('data-id'), src, 'url', size);
    }

    slot.innerHTML = content;
}

function saveAssetToDB(id, content, type, size) {
    const transaction = db.transaction(["assets"], "readwrite");
    const store = transaction.objectStore("assets");

    // If we are just resizing (type='resize'), we need to fetch existing, update size, and put back.
    // If we are saving new content, we overwrite.
    if (type === 'resize') {
        const req = store.get(id);
        req.onsuccess = function (e) {
            const data = e.target.result;
            if (data) {
                data.size = size;
                store.put(data);
            }
        };
    } else {
        store.put({
            id: id,
            content: type === 'url' ? content : undefined,
            file: type !== 'url' ? content : undefined,
            type: type,
            size: size || 100
        });
    }
}

function updateAssetSizeInDB(id, size) {
    const transaction = db.transaction(["assets"], "readwrite");
    const store = transaction.objectStore("assets");
    const req = store.get(id);
    req.onsuccess = function (e) {
        const data = e.target.result;
        if (data) {
            data.size = size;
            store.put(data);
        }
    };
}

window.loadVideoFromUrl = function () {
    const url = document.getElementById('hero-video-url').value;
    if (url) {
        saveAssetToDB("hero_video", url, "url");
        updateHeroVideo(url, 'video/mp4');
    } else {
        alert("Veuillez entrer une URL valide.");
    }
};

function updateHeroVideo(src, type) {
    const videoContainer = document.querySelector('.hero-image');
    let youtubeId = null;
    if (src.includes('youtube.com') || src.includes('youtu.be')) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = src.match(regExp);
        if (match && match[2].length === 11) youtubeId = match[2];
    }

    if (youtubeId) {
        videoContainer.innerHTML = `<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.2);"><iframe src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=1" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    } else {
        videoContainer.innerHTML = `<video autoplay muted loop playsinline controls style="width: 100%; height: auto; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.2);" onerror="console.log('Erreur chargement vidéo:', this.src)"><source src="${src}" type="${type}">Votre navigateur ne supporte pas la vidéo.</video>`;
    }
}

function loadAssetsFromDB() {
    if (!db) return;
    const transaction = db.transaction(["assets"], "readonly");
    const store = transaction.objectStore("assets");
    const request = store.openCursor();

    request.onsuccess = function (event) {
        const cursor = event.target.result;
        if (cursor) {
            const data = cursor.value;
            const size = data.size || 100;
            const widthStyle = `width: ${size}%;`;

            if (data.id === "hero_video") {
                if (data.type === "file") updateHeroVideo(URL.createObjectURL(data.file), data.file.type);
                else if (data.type === "url") updateHeroVideo(data.content, 'video/mp4');
            } else if (data.id === "trust_image") {
                const trustImg = document.querySelector('.trust-image-container img');
                if (trustImg) {
                    if (data.type === "image_file") trustImg.src = URL.createObjectURL(data.file);
                    trustImg.style.width = size + '%';
                }
            } else {
                // Gallery Slots
                const slot = document.querySelector(`.gallery-slot[data-id="${data.id}"]`);
                if (slot) {
                    if (data.type === "image_file") {
                        slot.innerHTML = `<img src="${URL.createObjectURL(data.file)}" alt="Galerie" style="${widthStyle} height: 100%; object-fit: cover;">`;
                    } else if (data.type === "video_file") {
                        updateVideoSlot(slot, URL.createObjectURL(data.file), 'file', data.file.type, size);
                    } else if (data.type === "url") {
                        if (slot.classList.contains('video-slot')) updateVideoSlot(slot, data.content, 'url', null, size);
                        else slot.innerHTML = `<img src="${data.content}" alt="Galerie" style="${widthStyle} height: 100%; object-fit: cover;">`;
                    }
                }
            }
            cursor.continue();
        }
    };
}

function disableAdmin() {
    const toolbar = document.getElementById('admin-toolbar');
    if (toolbar) toolbar.remove();
    document.body.contentEditable = 'false';
    document.body.style.cursor = 'default';
    document.body.classList.remove('admin-mode');

    const images = document.getElementsByTagName('img');
    for (let img of images) {
        img.style.border = 'none';
        img.style.cursor = 'default';
        img.onclick = null;
    }

    // Remove handlers from slots
    const slots = document.querySelectorAll('.gallery-slot');
    for (let slot of slots) slot.onclick = null;
}

function updateColor(varName, color) {
    document.documentElement.style.setProperty(varName, color);
}

function saveChanges() {
    const toolbar = document.getElementById('admin-toolbar');
    const wasAdmin = toolbar !== null;
    if (wasAdmin) toolbar.remove();
    document.body.contentEditable = 'false';
    const images = document.getElementsByTagName('img');
    for (let img of images) img.style.border = 'none';

    localStorage.setItem('iceem_content_v3', document.body.innerHTML);
    if (wasAdmin) enableAdmin();
    alert("Modifications sauvegardées !");
}

function clearChanges() {
    if (confirm("Voulez-vous vraiment réinitialiser la page et perdre vos modifications ?")) {
        localStorage.removeItem('iceem_content_v2');
        const transaction = db.transaction(["assets"], "readwrite");
        const store = transaction.objectStore("assets");
        store.clear(); // Clear all assets
        location.reload();
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Check for reset flag in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('reset')) {
        localStorage.removeItem('iceem_content_v2');
        console.log("Local storage cleared via URL parameter.");
        return;
    }

    const saved = localStorage.getItem('iceem_content_v3');
    if (saved) {
        try {
            document.body.innerHTML = saved;
            console.log("Restored HTML from LocalStorage (v3)");
        } catch (e) {
            console.error("Failed to restore Saved content:", e);
            localStorage.removeItem('iceem_content_v3');
        }
    }
});
