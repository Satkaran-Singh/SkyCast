# 🌤️ SkyCast – Weather Forecast App

SkyCast is a responsive weather application built using React.js and Material UI. It provides real-time weather information for cities around the world, along with dynamic weather themes and location-based weather detection.

🌐 **Live Demo:** https://skycast-r3sx.onrender.com  
💻 **GitHub Repository:** https://github.com/Satkaran-Singh/SkyCast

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

## 📸 Screenshots

### Main Interface
![SkyCast Home](screenshots/home.png)

### Weather Information                                                                                          ### Mobile Responsive View
![Weather Details](screenshots/weather.png)                                                                      ![Mobile View](screenshots/mobile.png)


## ⚙️ Installation and Setup

Follow these steps to run SkyCast locally.

**1. Clone the repository**

```bash
git clone https://github.com/Satkaran-Singh/SkyCast.git
```

**2. Navigate to the project directory**

```bash
cd SkyCast
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure the API key**

Create a `.env.local` file in the project root and add your OpenWeather API key:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

**5. Start the development server**

```bash
npm run dev
```

**6. Open the local URL**

Open the URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🔑 API

Weather information is provided by the [OpenWeather API](https://openweathermap.org/api).

An API key is required to run the application locally.

**Note:** Keep your actual API key out of GitHub. The `.env.local` file should remain untracked.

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
