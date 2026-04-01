import "./App.css";
import Header from "../Header/Header";
import SectionHero from "../SectionHero/SectionHero";
import SectionOrders from "../SectionOrders/SectionOrders";
import About from "../About/About";
import Footer from "../Footer/Footer";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import React, {useEffect, useState} from "react";
import {Routes, Route} from "react-router-dom";
import OrdersList from "../OrdersList/OrdersList"
import { getWeather } from "../../utils/WeatherApi";
import Preloader from "../Preloader/Preloader";


function App() {
 const [modalAbierto, setModalAbierto]= useState(false);

 const [isLoading, setIsLoading]= useState(false);
const [weatherData, setWeatherData]= useState({});
const [apiError, setApiError]= useState("");

useEffect(()=>{
  const savedWeather = localStorage.getItem("lastWeather");
  if (savedWeather) {
    setWeatherData(JSON.parse(savedWeather));
  }

  setIsLoading(true);
  getWeather()
    .then((data) => {
      const newWeather = {
        temp: Math.round(data.main.temp),
        condition: data.weather[0].main,
      };
      
    
      setWeatherData(newWeather);
      localStorage.setItem("lastWeather", JSON.stringify(newWeather));
    })
    .catch((err) => {
      console.error(err);
      setApiError(
        "Lo sentimos, algo ha salido mal durante la solicitud. Es posible que haya un problema de conexión o que el servidor no funcione. Por favor, inténtalo más tarde."
      );
    })
    .finally(() => {
      setIsLoading(false);
    });
}, []);

const [searchQuery, setSearchQuery] = useState("");


  return (
    <div className="page">
      <Header onSearchChange={setSearchQuery} searchValue={searchQuery}/>

      {apiError && (
        <p className="api-error-message" style={{ color: "red", textAlign: "center" }}>
          {apiError}
        </p>
      )}

      <main>
        {isLoading ? (
          <Preloader />
        ) : (
          
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <SectionHero weather={weatherData} onOpen={() => setModalAbierto(true)} />
                  <SectionOrders />
                  <About />
                </>
              }
            />
            <Route path="/ordenes" element={<OrdersList searchQuery={searchQuery} />} />
          </Routes>
        )}
      </main>

      <Footer />
      
      {modalAbierto && (
        <ModalWithForm 
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)} />
      )}
    </div>
  );
}



export default App;