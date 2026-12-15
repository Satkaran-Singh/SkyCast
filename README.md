# 🌤️ SkyCast – Weather Forecast App

SkyCast is a responsive weather application built using React.js and Material UI. It provides real-time weather information for cities around the world, along with dynamic weather themes and location-based weather detection.

## ✨ Features

- **City Search:** Search for weather information by city name.
- **Current Location:** Get weather information using your device's location.
- **Real-Time Weather:** View temperature, humidity, wind speed, pressure and visibility.
- **Temperature Conversion:** Switch between Celsius and Fahrenheit.
- **Dynamic Weather Themes:** Backgrounds change according to weather conditions.
- **Day/Night Mode:** Automatically adapts the theme based on local sunrise and sunset.
- **Recent Searches:** Stores recently searched cities using Local Storage.
- **Local Time:** Displays the searched city's local date and time.
- **Loading Skeleton:** Provides a loading experience while fetching weather data.
- **Responsive Design:** Works on desktop, tablet and mobile devices.

## 🛠️ Tech Stack

- React.js
- JavaScript
- HTML5
- CSS3
- Material UI (MUI)
- OpenWeather API
- Vite
- Browser Geolocation API
- Local Storage

## ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Satkaran-Singh/SkyCast/edit/main/README.md
   ```

2. Navigate to the project directory:

   ```bash
   cd skycast
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root and add your OpenWeather API key:

   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

## 🏗️ Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 🔑 API

Weather information is provided by the [OpenWeather API](https://openweathermap.org/api).

An API key is required to run the application.

## 📌 Future Improvements

- Extended weather forecasts.
- Weather alerts and notifications.
- Improved weather data visualisation.
- Additional location and weather features.

## 👨‍💻 Developer

**Satkaran Singh**

B.Tech Computer Science and Engineering

## 📄 License

This project is created for educational and portfolio purposes.
