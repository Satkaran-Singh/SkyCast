import { useState, useEffect } from "react";
import InfoBox from "./infoBox";
import SearchBox from "./SearchBox";
import "./WeatherApp.css";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [unit, setUnit] = useState("C");

    const [currentTimestamp, setCurrentTimestamp] = useState(
        Math.floor(Date.now() / 1000)
    );

    const updateInfo = (result) => {
        setWeatherInfo(result);
    };

    // Update current timestamp every minute
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTimestamp(Math.floor(Date.now() / 1000));
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    // Determine day or night
    const getDayNightTheme = () => {
        if (!weatherInfo) return "day";

        const { sunriseTimestamp, sunsetTimestamp } = weatherInfo;

        if (
            currentTimestamp >= sunriseTimestamp &&
            currentTimestamp < sunsetTimestamp
        ) {
            return "day";
        }

        return "night";
    };

    // Determine weather theme
    const getWeatherTheme = () => {
        if (!weatherInfo) return "default";

        const condition = weatherInfo.weatherMain;

        switch (condition) {
            case "Clear":
                return "sunny";

            case "Clouds":
                return "cloudy";

            case "Rain":
                return "rainy";

            case "Drizzle":
                return "drizzle";

            case "Thunderstorm":
                return "stormy";

            case "Snow":
                return "snowy";

            case "Mist":
            case "Fog":
            case "Haze":
                return "foggy";

            default:
                return "default";
        }
    };

    const weatherTheme = getWeatherTheme();
    const dayNightTheme = getDayNightTheme();

    return (
        <div className={`main ${weatherTheme} ${dayNightTheme}`}>

            <header className="appHeader">
                <h1>
                    SkyCast
                    <span className="dayNightIcon">
                        {dayNightTheme === "day" ? "☀️" : "🌙"}
                    </span>
                </h1>

                <p>Your Weather, Your World.</p>
            </header>

            <SearchBox
                updateInfo={updateInfo}
                loading={loading}
                setLoading={setLoading}
            />

            {(weatherInfo || loading) && (
                <InfoBox
                    info={weatherInfo}
                    loading={loading}
                    unit={unit}
                    setUnit={setUnit}
                    dayNightTheme={dayNightTheme}
                />
            )}

            <footer className="footer">
                <p>Weather data provided by OpenWeather.</p>

                <p>
                    Disclaimer: Weather information is provided
                    for general informational purposes only.
                    Actual conditions may vary.
                </p>

                <p>© 2026 SkyCast | Developed by Satkaran Singh</p>
            </footer>

        </div>
    );
}