import { useState, useEffect } from "react";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import Button from "@mui/material/Button";

import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import SevereColdIcon from "@mui/icons-material/SevereCold";
import SunnyIcon from "@mui/icons-material/Sunny";
import AirIcon from "@mui/icons-material/Air";
import CompressIcon from "@mui/icons-material/Compress";
import VisibilityIcon from "@mui/icons-material/Visibility";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

import "./infoBox.css";


export default function InfoBox({
    info,
    loading,
    unit,
    setUnit,
    dayNightTheme
}) {

    // Weather images
    const INIT_URL = "https://images.unsplash.com/photo-1590372648787-fa5a935c2c40?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    const HOT_URL = "https://plus.unsplash.com/premium_photo-1733306531071-087c077e1502?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    const COLD_URL = "https://images.unsplash.com/photo-1621616883642-5de4a61f819f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    const RAIN_URL = "https://media.istockphoto.com/id/2183276741/photo/dark-overcast-sky-with-heavy-rain-and-lightning-intense-weather-phenomenon.jpg?s=612x612&w=0&k=20&c=RqTTHHbV5ffEbFWb4k-tQKo2poePybsESZKJfV5xNM4=";


    // Current local time
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {

        if (!info) return;

        const updateTime = () => {
            setCurrentTime(
                new Date(Date.now() + info.timezone * 1000)
            );
        };

        updateTime();

        const timer = setInterval(updateTime, 60000);

        return () => clearInterval(timer);

    }, [info?.timezone]);


    // Temperature conversion
    const convertTemp = (temp) => {
        return unit === "C" ? temp : (temp * 9 / 5) + 32;
    };


    // Loading skeleton
    if (loading) {
        return (
            <div className={`InfoBox ${dayNightTheme}`}>
                <div className="cardContainer">

                    <Card sx={{ width: 400, borderRadius: 4 }}>

                        <Skeleton
                            variant="rectangular"
                            height={150}
                            animation="wave"
                        />

                        <CardContent>

                            <Skeleton
                                variant="text"
                                width="60%"
                                height={40}
                                sx={{ mx: "auto" }}
                            />

                            <Skeleton
                                variant="text"
                                width="35%"
                                sx={{ mx: "auto" }}
                            />

                            <Skeleton
                                variant="text"
                                width="50%"
                                height={65}
                                sx={{ mx: "auto" }}
                            />

                            <div className="weatherDetails">

                                {Array.from({ length: 10 }).map((_, index) => (
                                    <Skeleton
                                        key={index}
                                        variant="rounded"
                                        height={65}
                                        animation="wave"
                                    />
                                ))}

                            </div>

                        </CardContent>

                    </Card>

                </div>
            </div>
        );
    }


    // Avoid rendering when weather information is unavailable
    if (!info) return null;


    // Weather condition
    const weatherCondition = info.weatherMain;


    // Select weather image
    const weatherImage =
        weatherCondition === "Rain" ||
        weatherCondition === "Drizzle" ||
        weatherCondition === "Thunderstorm" ||
        info.humidity > 90
            ? RAIN_URL

            : weatherCondition === "Clear" && info.temp > 25
            ? HOT_URL

            : weatherCondition === "Snow" || info.temp < 15
            ? COLD_URL

            : INIT_URL;


    // Local time and date
    const localTime = currentTime.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC"
    });

    const localDate = currentTime.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });


    // Weather condition icon
    const getWeatherIcon = () => {

        if (
            weatherCondition === "Thunderstorm" ||
            weatherCondition === "Rain" ||
            weatherCondition === "Drizzle" ||
            info.humidity > 90
        ) {
            return <ThunderstormIcon />;
        }

        if (weatherCondition === "Snow" || info.temp < 15) {
            return <SevereColdIcon />;
        }

        if (weatherCondition === "Clear") {
            return <SunnyIcon />;
        }

        return null;
    };


    return (
        <div className={`InfoBox ${dayNightTheme}`}>

            <div className="cardContainer">

                <Card sx={{ maxWidth: 400 }}>

                    {/* Weather Image */}
                    <CardMedia
                        sx={{ height: 200 }}
                        image={weatherImage}
                        title="Weather"
                    />


                    <CardContent>

                        {/* City Name */}
                        <Typography variant="h5" component="div">

                            {info.city} {getWeatherIcon()}

                        </Typography>


                        {/* Location */}
                        <p className="location">
                            {info.state ? `${info.state}, ` : ""}
                            {info.country}
                        </p>


                        {/* Local Date and Time */}
                        <div className="localDateTime">

                            <p>
                                <CalendarMonthIcon />
                                {localDate}
                            </p>

                            <p>
                                <AccessTimeIcon />
                                {localTime}
                            </p>

                        </div>


                        {/* Temperature Unit Toggle */}
                        <div className="unitToggle">

                            <Button
                                variant={unit === "C" ? "contained" : "outlined"}
                                onClick={() => setUnit("C")}
                            >
                                °C
                            </Button>

                            <Button
                                variant={unit === "F" ? "contained" : "outlined"}
                                onClick={() => setUnit("F")}
                            >
                                °F
                            </Button>

                        </div>


                        {/* Main Temperature */}
                        <h1 className="temperature">
                            {convertTemp(info.temp).toFixed(1)}°{unit}
                        </h1>


                        {/* Weather Description */}
                        <p className="description">
                            {info.weather}
                        </p>


                        {/* Additional Weather Details */}
                        <div className="weatherDetails">

                            <div className="detailBox">
                                <span>🌡️ Temperature</span>
                                <h3>
                                    {convertTemp(info.temp).toFixed(1)}°{unit}
                                </h3>
                            </div>


                            <div className="detailBox">
                                <span>💧 Humidity</span>
                                <h3>{info.humidity}%</h3>
                            </div>


                            <div className="detailBox">
                                <span>🤗 Feels Like</span>
                                <h3>
                                    {convertTemp(info.feelsLike).toFixed(1)}°{unit}
                                </h3>
                            </div>


                            <div className="detailBox">
                                <span>❄️ Minimum</span>
                                <h3>
                                    {convertTemp(info.tempMin).toFixed(1)}°{unit}
                                </h3>
                            </div>


                            <div className="detailBox">
                                <span>☀️ Maximum</span>
                                <h3>
                                    {convertTemp(info.tempMax).toFixed(1)}°{unit}
                                </h3>
                            </div>


                            <div className="detailBox">
                                <span>
                                    <AirIcon /> Wind Speed
                                </span>
                                <h3>{info.windSpeed} km/h</h3>
                            </div>


                            <div className="detailBox">
                                <span>
                                    <CompressIcon /> Pressure
                                </span>
                                <h3>{info.pressure} hPa</h3>
                            </div>


                            <div className="detailBox">
                                <span>
                                    <VisibilityIcon /> Visibility
                                </span>
                                <h3>{info.visibility} km</h3>
                            </div>


                            <div className="detailBox">
                                <span>
                                    <WbSunnyIcon /> Sunrise
                                </span>
                                <h3>{info.sunrise}</h3>
                            </div>


                            <div className="detailBox">
                                <span>
                                    <NightsStayIcon /> Sunset
                                </span>
                                <h3>{info.sunset}</h3>
                            </div>

                        </div>

                    </CardContent>

                </Card>

            </div>

        </div>
    );
}