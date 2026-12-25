
const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const dropArea = document.getElementById("dropArea");
const previewContainer = document.getElementById("previewContainer");
const uploadBtn = document.getElementById("uploadBtn");
const statusBox = document.getElementById("status");

let selectedFiles = [];
let isUploading = false;

const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

// =========================================
// FILE SIZE FORMATTER
// =========================================

function formatSize(bytes) {
    if (bytes < 1024 * 1024) {
        return (bytes / 1024).toFixed(0) + " KB";
    }

    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

// =========================================
// BROWSE FILES
// =========================================

browseBtn.addEventListener("click", () => {
    if (!isUploading) {
        fileInput.click();
    }
});

fileInput.addEventListener("change", (event) => {
    addFiles(event.target.files);
});

// =========================================
// ADD FILES
// =========================================

function addFiles(files) {
    if (isUploading) return;

    let addedCount = 0;
    let rejectedCount = 0;

    for (const file of files) {

        if (!allowedTypes.includes(file.type)) {
            rejectedCount++;
            continue;
        }

        const alreadyExists = selectedFiles.some(existing =>
            existing.name === file.name &&
            existing.size === file.size &&
            existing.lastModified === file.lastModified
        );

        if (alreadyExists) continue;

        selectedFiles.push(file);
        addedCount++;
    }

    fileInput.value = "";

    displayPreviews();

    if (rejectedCount > 0) {
        showStatus(
            rejectedCount + " unsupported file(s) skipped.",
            "error"
        );
    } else if (addedCount > 0) {
        showStatus(
            selectedFiles.length + " photo(s) ready to upload.",
            "info"
        );
    } else if (selectedFiles.length === 0) {
        showStatus("Choose some photos to get started.", "info");
    } else {
        showStatus("These photos are already selected.", "info");
    }
}

// =========================================
// DISPLAY PREVIEWS
// =========================================

function displayPreviews() {
    previewContainer.innerHTML = "";

    selectedFiles.forEach((file, index) => {

        const card = document.createElement("div");
        card.className = "preview-card";

        const image = document.createElement("img");
        const imageUrl = URL.createObjectURL(file);

        image.src = imageUrl;
        image.alt = file.name;
        image.onload = () => URL.revokeObjectURL(imageUrl);

        const details = document.createElement("div");
        details.className = "preview-details";

        const name = document.createElement("span");
        name.className = "preview-name";
        name.textContent = file.name;
        name.title = file.name;

        const size = document.createElement("span");
        size.className = "preview-size";
        size.textContent = formatSize(file.size);

        details.appendChild(name);
        details.appendChild(size);

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-preview";
        removeBtn.type = "button";
        removeBtn.textContent = "×";
        removeBtn.title = "Remove " + file.name;
        removeBtn.setAttribute("aria-label", "Remove " + file.name);

        removeBtn.addEventListener("click", () => {
            removeFile(index);
        });

        card.appendChild(image);
        card.appendChild(details);
        card.appendChild(removeBtn);

        previewContainer.appendChild(card);
    });

    uploadBtn.disabled =
        selectedFiles.length === 0 || isUploading;

    updateUploadButton();
}

// =========================================
// REMOVE INDIVIDUAL FILE
// =========================================

function removeFile(index) {
    if (isUploading) return;

    selectedFiles.splice(index, 1);

    displayPreviews();

    showStatus(
        selectedFiles.length + " photo(s) selected.",
        "info"
    );
}

// =========================================
// UPLOAD BUTTON TEXT
// =========================================

function updateUploadButton() {

    if (isUploading) {
        uploadBtn.innerHTML =
            '<span>↻</span> Uploading Photos...';
        return;
    }

    if (selectedFiles.length === 0) {
        uploadBtn.innerHTML =
            '<span>↑</span> Upload Photos <span class="button-arrow">→</span>';
        return;
    }

    uploadBtn.innerHTML =
        '<span>↑</span> Upload ' +
        selectedFiles.length +
        (selectedFiles.length === 1 ? " Photo" : " Photos") +
        ' <span class="button-arrow">→</span>';
}

// =========================================
// STATUS MESSAGES
// =========================================

function showStatus(message, type = "info") {
    statusBox.textContent = message;
    statusBox.className = "status " + type;
}

// =========================================
// DRAG AND DROP
// =========================================

dropArea.addEventListener("dragover", (event) => {
    event.preventDefault();

    if (!isUploading) {
        dropArea.classList.add("dragover");
    }
});

dropArea.addEventListener("dragleave", (event) => {
    if (!dropArea.contains(event.relatedTarget)) {
        dropArea.classList.remove("dragover");
    }
});

dropArea.addEventListener("drop", (event) => {
    event.preventDefault();

    dropArea.classList.remove("dragover");

    if (!isUploading) {
        addFiles(event.dataTransfer.files);
    }
});

// =========================================
// UPLOAD PHOTOS
// =========================================

uploadBtn.addEventListener("click", async () => {

    if (selectedFiles.length === 0 || isUploading) return;

    const formData = new FormData();

    selectedFiles.forEach(file => {
        formData.append("files", file);
    });

    isUploading = true;

    displayPreviews();

    showStatus(
        "Sending your photos to the USB drive...",
        "info"
    );

    try {

        const response = await fetch("/upload", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.detail || "Upload failed"
            );
        }

        const uploadedCount = result.uploaded.length;

        selectedFiles = [];

        displayPreviews();

        showStatus(
            "✓ Successfully uploaded " +
            uploadedCount +
            (uploadedCount === 1 ? " photo" : " photos") +
            " to your USB drive!",
            "success"
        );

    } catch (error) {

        showStatus(
            "Upload failed: " + error.message,
            "error"
        );

    } finally {

        isUploading = false;

        displayPreviews();

    }
});

// Initial state
updateUploadButton();
// =========================================
// USB CONNECTION STATUS
// =========================================

async function checkUSBStatus() {
    const statusElement = document.getElementById("usbStatus");
    const statusText = document.getElementById("usbStatusText");
    const statusDot = document.getElementById("usbStatusDot");

    try {
        const response = await fetch("/usb-status");
        if (!response.ok) throw new Error("Status unavailable");

        const result = await response.json();

        if (result.connected) {
            statusText.textContent = "USB Connected";
            statusElement.classList.remove("usb-disconnected");
            statusElement.classList.add("usb-connected");
        } else {
            statusText.textContent = "USB Disconnected";
            statusElement.classList.remove("usb-connected");
            statusElement.classList.add("usb-disconnected");
        }

    } catch (error) {
        statusText.textContent = "Connection unavailable";
        statusElement.classList.remove("usb-connected");
        statusElement.classList.add("usb-disconnected");
    }
}

checkUSBStatus();
setInterval(checkUSBStatus, 5000);