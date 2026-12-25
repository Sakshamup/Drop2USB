# Drop2USB 📸

**Upload photos from your phone directly to a USB drive connected to your Windows laptop.**

Drop2USB is a lightweight photo-transfer application built with FastAPI, HTML, CSS, and JavaScript. It allows users to open a web link on their phone, select photos, and transfer them directly to a USB drive connected to the host laptop.

## ✨ Features

- Upload multiple photos at once.
- Access the upload page through a mobile browser.
- Drag-and-drop photo selection.
- Image previews before uploading.
- Live USB connection status.
- Automatically saves photos to the connected USB drive.
- Unique filenames to avoid overwriting existing photos.
- No database or cloud file storage required.

## 🛠️ Tech Stack

- **Backend:** Python, FastAPI
- **Frontend:** HTML, CSS, JavaScript
- **Server:** Uvicorn
- **Public access:** Cloudflare Tunnel
- **Storage:** USB drive

## ⚙️ How It Works

1. Start the FastAPI server on your Windows laptop.
2. Connect your USB drive.
3. Start a Cloudflare Quick Tunnel.
4. Open the generated HTTPS link on your phone.
5. Select and upload photos.
6. Photos are saved directly to the laptop's USB drive.

## 📸 Screenshots

![Drop2USB Homepage](screenshots/Screenshot%202026-12-25%20112733.png)

![Upload Preview](screenshots/Screenshot%202026-12-25%20112741.png)

## 📁 Storage Location

By default, uploaded photos are stored in:

`D:\Drop2USB\Photos`

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd Drop2USB
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate it (Windows PowerShell)

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the application

```bash
uvicorn app:app --host 127.0.0.1 --port 8000
```

Open `http://127.0.0.1:8000` in your browser.

## 🌐 Access From Your Phone

With the FastAPI server running, open another PowerShell window and run:

```powershell
.\cloudflared.exe tunnel --url http://127.0.0.1:8000
```

Open the generated HTTPS URL on your phone.

**Note:** The laptop must remain powered on, connected to the internet, and connected to the USB drive. The Cloudflare Quick Tunnel URL is temporary.

## 🔒 Privacy

Files are stored directly on the USB drive connected to the host laptop. Drop2USB does not use cloud file storage or a database.

Anyone with access to the public tunnel URL may be able to upload files while the tunnel is running. Only share the URL with trusted people.

## 📌 Project Status

Working prototype.

## 👨‍💻 Author

Saksham Upadhyay
