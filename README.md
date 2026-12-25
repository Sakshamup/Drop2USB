# Drop2USB 📸

**Upload photos from your phone directly to a USB drive connected to your Windows laptop.**

Drop2USB is a lightweight photo-transfer application built with FastAPI, HTML, CSS, and JavaScript. It allows users to open a web link on their phone, select photos, and transfer them directly to a USB drive connected to the host laptop.

## 🎓 Learning Purpose

Drop2USB was created primarily as a hands-on learning project to understand the fundamentals of **cloud computing, file uploads, client-server communication, and internet-based storage**.

I wanted to understand what happens behind the scenes when someone uploads a photo or video from their phone to an online platform such as Google Drive.

Instead of using an actual cloud storage provider, I decided to build a simplified version using my own laptop and USB drive.

Through this project, I wanted to learn:

- How files travel from a client device to a server over the internet.
- How a backend server receives and processes uploaded files.
- How locally hosted applications can be accessed through public internet URLs.
- How uploaded files are saved to persistent storage.
- How client-server communication works in a practical application.
- How different components work together to create a file-storage system.

**The main idea was to learn cloud computing concepts by building a practical system rather than just studying the theory.**

## ☁️ How Cloud Storage Works vs. Drop2USB

Consider how a typical cloud storage platform works:

1. A user selects a photo or video on their phone.
2. The file travels through the internet.
3. A remote server receives the uploaded file.
4. The server saves it to a storage system.
5. The file can be accessed later.

Drop2USB demonstrates a simplified version of this workflow using locally hosted infrastructure.

### Project Architecture

```text
       📱 Mobile Phone
              |
              | Upload Photos
              |
           Internet
              |
      Cloudflare Tunnel
              |
              |
      💻 Windows Laptop
              |
        FastAPI Backend
              |
        File Processing
              |
       🔌 USB Pen Drive
              |
       D:\Drop2USB\Photos
```

### Components and Their Roles

| Component | Purpose |
|---|---|
| Mobile Phone | Acts as the client device |
| Cloudflare Tunnel | Provides public access to the local application |
| Windows Laptop | Acts as the application server |
| FastAPI | Receives and processes uploaded files |
| USB Drive | Stores uploaded photos |

**Important:** The USB drive is not literally a cloud server. The laptop acts as the server, while the USB drive provides storage. Cloudflare Tunnel makes the locally hosted application accessible over the internet.

This project simulates a simplified cloud-storage workflow without using an actual cloud storage provider.

## ✨ Features

- Upload multiple photos at once.
- Access the upload page through a mobile browser.
- Drag-and-drop photo selection.
- Image previews before uploading.
- Live USB connection status.
- Automatically saves photos to the connected USB drive.
- Unique filenames to avoid overwriting existing photos.
- Responsive and modern user interface.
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
6. FastAPI receives the uploaded files.
7. Photos are saved directly to the laptop's USB drive.

## 📸 Screenshots

### Drop2USB Homepage

![Drop2USB Homepage](screenshots/Screenshot%202026-12-25%20112733.png)

### Upload Preview

![Upload Preview](screenshots/Screenshot%202026-12-25%20112741.png)

## 📁 Storage Location

By default, uploaded photos are stored in:

```text
D:\Drop2USB\Photos
```

## 🚀 Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Sakshamup/Drop2USB.git
cd Drop2USB
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

### 3. Activate It (Windows PowerShell)

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the Application

```bash
uvicorn app:app --host 127.0.0.1 --port 8000
```

Open the following address in your browser:

```text
http://127.0.0.1:8000
```

## 🌐 Access From Your Phone

With the FastAPI server running, open another PowerShell window and run:

```powershell
.\cloudflared.exe tunnel --url http://127.0.0.1:8000
```

Open the generated HTTPS URL on your phone.

**Note:** The laptop must remain powered on, connected to the internet, and connected to the USB drive. Both the FastAPI server and Cloudflare Tunnel must remain running. The Cloudflare Quick Tunnel URL is temporary and may change when restarted.

## 🔒 Privacy

- Files are stored directly on the USB drive connected to the host laptop.
- Drop2USB does not use cloud file storage or a database.
- Anyone with access to the public tunnel URL may be able to upload files while the tunnel is running.
- Only share the public URL with trusted people.
- The application is a learning prototype, not a production-ready cloud storage service.

## 📚 What I Learned

Building Drop2USB helped me understand:

- Fundamentals of cloud computing.
- Client-server architecture.
- HTTP file uploads.
- Backend API development using FastAPI.
- Public access to locally hosted applications.
- File handling and persistent storage.
- Communication between mobile devices and backend servers.

## 📌 Project Status

**Completed – Learning Prototype**

Built to understand cloud computing fundamentals and explore how internet-based file upload and storage workflows operate through practical implementation.

## 👨‍💻 Author

**Saksham Upadhyay**

GitHub: [Sakshamup](https://github.com/Sakshamup)

**If you find this project interesting, consider giving it a ⭐ on GitHub!**
