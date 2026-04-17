# React Weather Chrome Extension ☁️

A powerful browser extension for real-time weather monitoring. This project showcases the integration of **React** and **TypeScript** within a **Manifest V3** Chrome Extension, featuring a highly responsive UI and background data synchronization.

## 🚀 Key Features
* **Multi-City Tracking:** Add and monitor weather conditions for multiple cities simultaneously.
* **Real-Time Data:** Fetches up-to-the-minute weather information using the OpenWeatherMap API.
* **Unit Customization:** Seamlessly toggle between Metric (°C) and Imperial (°F) temperature scales.
* **Smart Overlay:** A content script feature that allows an automatic weather overlay to appear on any web page you visit.
* **Persistent Storage:** Saves your preferences and tracked cities using `chrome.storage` to ensure data persists across sessions.
* **Modern Dev Stack:** Optimized build process using **Webpack 5** and **ts-loader**.

## 🛠 Tech Stack
* **Frontend:** React, Material UI (MUI v4).
* **Language:** TypeScript.
* **Build Tool:** Webpack 5.
* **API:** OpenWeatherMap API.

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/oleksandrivanyshyn/extension-chrome-react-weather.git
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Build the project:**
    ```bash
    npm run build
    ```
4.  **Load the extension in Chrome:**
    * Open Chrome and go to `chrome://extensions/`.
    * Turn on **Developer mode**.
    * Click **Load unpacked**.
    * Select the `dist` folder generated after the build.

## 📖 Key Components
* **Popup:** The primary interface for managing and viewing weather cards.
* **Background Script:** Manages long-running tasks and inter-script communication.
* **Content Script:** Injects the weather overlay into target web pages based on user settings.
