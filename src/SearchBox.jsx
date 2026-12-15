import { useState } from "react";

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import SearchIcon from "@mui/icons-material/Search";
import MyLocationIcon from "@mui/icons-material/MyLocation";

import "./SearchBox.css";

export default function SearchBox({ updateInfo, loading, setLoading }) {

    const [city, setCity] = useState("");
    const [error, setError] = useState("");

    // Load recently searched cities from localStorage
    const [recentCities, setRecentCities] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("recentCities")) || [];
        } catch {
            return [];
        }
    });

    // OpenWeather API configuration
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;


    // Convert timestamps into city-local time
    const formatTime = (timestamp, timezone) => {
        const date = new Date((timestamp + timezone) * 1000);

        return date.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "UTC"
        });
    };


    // Fetch weather information using city name
    const getWeatherInfo = async (cityName) => {

        const geoResponse = await fetch(
            `${GEO_URL}?q=${encodeURIComponent(cityName)}&limit=1&appid=${API_KEY}`
        );

        if (!geoResponse.ok) {
            throw new Error("Location search failed");
        }

        const geoData = await geoResponse.json();

        if (geoData.length === 0) {
            throw new Error("Location not found");
        }

        const { lat, lon } = geoData[0];

        const response = await fetch(
            `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("Weather information unavailable");
        }

        const jsonResponse = await response.json();

        const result = {
            city: jsonResponse.name,
            state: geoData[0].state || "",
            country: jsonResponse.sys.country,

            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            feelsLike: jsonResponse.main.feels_like,

            humidity: jsonResponse.main.humidity,

            weatherMain: jsonResponse.weather[0].main,
            weather: jsonResponse.weather[0].description,

            windSpeed: (jsonResponse.wind.speed * 3.6).toFixed(1),
            pressure: jsonResponse.main.pressure,
            visibility: (jsonResponse.visibility / 1000).toFixed(1),

            sunrise: formatTime(
                jsonResponse.sys.sunrise,
                jsonResponse.timezone
            ),

            sunset: formatTime(
                jsonResponse.sys.sunset,
                jsonResponse.timezone
            ),

            sunriseTimestamp: jsonResponse.sys.sunrise,
            sunsetTimestamp: jsonResponse.sys.sunset,

            timezone: jsonResponse.timezone
        };

        return result;
    };


    // Fetch weather information using geographical coordinates
    const getWeatherByCoordinates = async (lat, lon) => {

        const response = await fetch(
            `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("Weather information unavailable");
        }

        const jsonResponse = await response.json();

        return {
            city: jsonResponse.name,
            state: "",
            country: jsonResponse.sys.country,

            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            feelsLike: jsonResponse.main.feels_like,

            humidity: jsonResponse.main.humidity,

            weatherMain: jsonResponse.weather[0].main,
            weather: jsonResponse.weather[0].description,

            windSpeed: (jsonResponse.wind.speed * 3.6).toFixed(1),
            pressure: jsonResponse.main.pressure,
            visibility: (jsonResponse.visibility / 1000).toFixed(1),

            sunrise: formatTime(
                jsonResponse.sys.sunrise,
                jsonResponse.timezone
            ),

            sunset: formatTime(
                jsonResponse.sys.sunset,
                jsonResponse.timezone
            ),

            sunriseTimestamp: jsonResponse.sys.sunrise,
            sunsetTimestamp: jsonResponse.sys.sunset,

            timezone: jsonResponse.timezone
        };
    };


    // Handle input changes
    const handleChange = (event) => {
        setCity(event.target.value);
    };


    // Search weather by city name
    const searchCity = async (cityName) => {

        if (!cityName.trim()) {
            setError("Please enter a city name.");
            return;
        }

        try {
            setError("");
            setLoading(true);

            const info = await getWeatherInfo(cityName);

            updateInfo(info);

            // Update recently searched cities
            const updatedCities = [
                cityName,
                ...recentCities.filter(
                    (recentCity) =>
                        recentCity.toLowerCase() !== cityName.toLowerCase()
                )
            ].slice(0, 5);

            setRecentCities(updatedCities);

            localStorage.setItem(
                "recentCities",
                JSON.stringify(updatedCities)
            );

            setCity("");

        } catch (err) {

            console.error("Weather search error:", err);

            updateInfo(null);
            setCity("");

            if (err.message === "Location not found") {
                setError("City not found! Please check the spelling.");
            } else if (err instanceof TypeError) {
                setError("Network error! Please check your internet connection.");
            } else {
                setError("Unable to fetch weather information. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    };


    // Remove an individual city from recent searches
    const removeRecentCity = (cityToRemove) => {

        const updatedCities = recentCities.filter(
            (city) => city !== cityToRemove
        );

        setRecentCities(updatedCities);

        localStorage.setItem(
            "recentCities",
            JSON.stringify(updatedCities)
        );
    };


    // Clear all recently searched cities
    const clearRecentCities = () => {
        setRecentCities([]);
        localStorage.removeItem("recentCities");
    };


    // Fetch weather using current location
    const handleCurrentLocation = () => {

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            return;
        }

        setError("");
        setLoading(true);

        navigator.geolocation.getCurrentPosition(

            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;

                    const info = await getWeatherByCoordinates(
                        latitude,
                        longitude
                    );

                    updateInfo(info);
                    setCity("");

                } catch (err) {
                    console.error("Location weather error:", err);

                    updateInfo(null);
                    setError("Unable to fetch weather for your location.");

                } finally {
                    setLoading(false);
                }
            },

            (err) => {
                setLoading(false);

                if (err.code === 1) {
                    setError("Location permission denied. Please allow location access.");
                } else if (err.code === 2) {
                    setError("Your location is currently unavailable.");
                } else {
                    setError("Location request timed out. Please try again.");
                }
            },

            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    };


    // Handle search form submission
    const handleSubmit = (event) => {
        event.preventDefault();
        searchCity(city.trim());
    };


    return (
        <div className="SearchBox">

            {/* City Search Form */}
            <form onSubmit={handleSubmit}>

                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />

                <Button
                    variant="contained"
                    type="submit"
                    startIcon={<SearchIcon />}
                    disabled={loading}
                >
                    {loading ? "Searching..." : "Search"}
                </Button>

            </form>


            {/* Current Location Button */}
            <Button
                className="locationButton"
                variant="outlined"
                startIcon={<MyLocationIcon />}
                onClick={handleCurrentLocation}
                disabled={loading}
            >
                Use My Location
            </Button>


            {/* Recently Searched Cities */}
            {recentCities.length > 0 && (

                <div className="recentCities">

                    <div className="recentHeader">

                        <h4>Recently Searched</h4>

                        <button
                            type="button"
                            className="clearAllButton"
                            onClick={clearRecentCities}
                            disabled={loading}
                        >
                            Clear All
                        </button>

                    </div>


                    <div className="recentCityList">

                        {recentCities.map((recentCity) => (

                            <div className="recentCityItem" key={recentCity}>

                                <button
                                    type="button"
                                    className="citySearchButton"
                                    disabled={loading}
                                    onClick={() => searchCity(recentCity)}
                                >
                                    {recentCity}
                                </button>

                                <button
                                    type="button"
                                    className="removeCityButton"
                                    onClick={() => removeRecentCity(recentCity)}
                                    disabled={loading}
                                    aria-label={`Remove ${recentCity}`}
                                >
                                    ×
                                </button>

                            </div>

                        ))}

                    </div>

                </div>
            )}


            {/* Error Message */}
            {error && (
                <p className="errorMessage">
                    {error}
                </p>
            )}

        </div>
    );
}