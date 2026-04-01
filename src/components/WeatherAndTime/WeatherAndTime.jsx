import "./WeatherAndTime.css";
import { FaPlus } from "react-icons/fa";

function WeatherAndTime({weather}){
    return (
        <section className="weather-and-time__container">
            <div className="weather-and-time__card">
                <h3 className="weather-and-time__temp">{weather.temp}°C</h3>
                 <p className="weather-and-time__weather">{weather.condition === 'Rain' ? '☔️ Día de lluvia: Entrega con cuidado' : '☀️ ¡Gran día para lavar tenis!'}</p>
            </div>

        </section>
    )
}

export default WeatherAndTime;