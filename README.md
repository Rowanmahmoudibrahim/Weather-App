# 🌤️ Weather App

A responsive Weather Application built with React that allows users to search for cities around the world and check real-time weather information.

## ✨ Features

- 🔍 Search for cities worldwide.
- 🌡️ Display current temperature.
- 💧 Show humidity percentage.
- 💨 Display wind speed.
- 🌤️ Weather conditions with dynamic emojis.
- ⭐ Add and remove favorite cities.
- 💾 Save favorite cities using Local Storage.
- 🌙 Light and Dark mode.
- 📱 Fully responsive design.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Zustand
- Context API
- Open-Meteo API
- Local Storage

## 🌐 APIs

- **Geocoding API:** Used to search for cities and retrieve their coordinates.
- **Weather API:** Used to retrieve current weather information.

API Provider: [Open-Meteo](https://open-meteo.com/)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Rowanmahmoudibrahim/Weather-App.git
```

### 2. Navigate to the project folder

```bash
cd Weather-App
```

### 3. Install dependencies

```bash
npm install
```

### 4. Set up environment variables

Create a `.env` file in the root directory and add:

```env
VITE_GEO_URL=https://geocoding-api.open-meteo.com/v1
VITE_WEATHER_URL=https://api.open-meteo.com/v1
```

### 5. Run the development server

```bash
npm run dev
```

## 📁 Project Structure

```text
src/
├── assets/
├── context/
│   └── ThemeContext.jsx
├── store/
│   └── useFavoritesStore.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 👩‍💻 Author

**Rowan Mahmoud Ibrahim**

GitHub: [Rowanmahmoudibrahim](https://github.com/Rowanmahmoudibrahim)
