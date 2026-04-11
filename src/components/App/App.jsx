import "./App.css";
import Header from "../Header/Header";
import SectionHero from "../SectionHero/SectionHero";
import SectionOrders from "../SectionOrders/SectionOrders";
import About from "../About/About";
import Footer from "../Footer/Footer";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import OrdersList from "../OrdersList/OrdersList";
import { getWeather } from "../../utils/WeatherApi";
import Preloader from "../Preloader/Preloader";
import * as api from "../../utils/api";
import Login from "../Login/Login";
import Signup from "../Signup/Signup.jsx";
import ProtectedRoute from "../ProtectedRoute.jsx";
import OrderDetailModal from "../OrderDetailModal/OrderDetailModal";

function App() {
  const [modalAbierto, setModalAbierto] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [weatherData, setWeatherData] = useState({});
  const [apiError, setApiError] = useState("");
  const [currentUser, setCurrentUser] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isTokenCheckDone, setIsTokenCheckDone] = useState(false);
  const [orders, setOrders] = useState([]);
  const [selectOrder, setSelectOrder] = useState(null);

  const navigate = useNavigate();

  const handleRegistration = (name, email, password) => {
    api
      .signup(name, email, password)
      .then((res) => {
        if (res) {
          alert("¡Registro exitoso! Ahora inicia sesión");
          navigate("/signin");
        }
      })
      .catch((err) => {
        console.error("Error en el registro:", err);
      });
  };

  const handleOrderClick = (order) => {
    setSelectOrder(order);
  };

  const closeAllModals = () => {
    setModalAbierto(false);
    setSelectOrder(null);
  };

  const handleLogin = (email, password) => {
    return api
      .signin(email, password)
      .then((data) => {
        if (data.token) {
          localStorage.setItem("jwt", data.token);
          setIsLoggedIn(true);
          navigate("/");
          handleTokenCheck();
        }
      })
      .catch((err) => {
        console.error("Error al iniciar sesión:", err);
      });
  };

  const handleTokenCheck = () => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      api
        .getCurrentUser(jwt)
        .then((res) => {
          if (res) {
            setIsLoggedIn(true);
            setCurrentUser(res);
          }
        })
        .catch((err) => {
          console.error("Token inválido:", err);
          localStorage.removeItem("jwt");
        })
        .finally(() => setIsTokenCheckDone(true));
    } else {
      setIsTokenCheckDone(true);
    }
  };

  const handleStatusChange = (orderId, newStatus, secondPayment) => {
    const jwt = localStorage.getItem("jwt");

    api
      .updateOrderStatus(orderId, newStatus, secondPayment, jwt)
      .then((updatedOrder) => {
        setOrders((prevOrders) =>
          prevOrders.map((o) => (o._id === orderId ? updatedOrder : o)),
        );
        closeAllModals();
      })
      .catch((err) => console.error("Eror al actualizar el estatus:", err));
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser({});
    navigate("/signin");
  };

  const handleCreateOrder = (orderData) => {
    const jwt = localStorage.getItem("jwt");
    const {
      clientName,
      clientPhone,
      items,
      status,
      totalAmount,
      amountPaid,
      secondPayment,
      deliveryDate,
      deliveryDateSuede,
    } = orderData;

    const owner = currentUser._id;

    return api
      .createOrder(
        clientName,
        clientPhone,
        items,
        status,
        totalAmount,
        amountPaid,
        secondPayment,
        deliveryDate,
        deliveryDateSuede,
        owner,
        jwt,
      )
      .then((newOrder) => {
        setOrders([newOrder, ...orders]);
      })
      .catch((err) => {
        console.log("Error al crear la orden:", err);
        throw err;
      });
  };

  useEffect(() => {
    handleTokenCheck();
  }, []);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (isLoggedIn && jwt) {
      api
        .getOrders(jwt)
        .then((data) => {
          setOrders(data);
        })
        .catch((err) => console.error("Error al cargar órdenes:", err));
    }
  }, [isLoggedIn]);

  useEffect(() => {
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
          "Lo sentimos, algo ha salido mal durante la solicitud. Es posible que haya un problema de conexión o que el servidor no funcione. Por favor, inténtalo más tarde.",
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const [searchQuery, setSearchQuery] = useState("");

  const hoySistema = new Date().toISOString().split("T")[0];

  const ordenesHoy = orders.filter((order) => {
    return order.deliveryDate === hoySistema && order.status !== "entregado";
  });

  return (
    <div className="page">
      <Header
        onSearchChange={setSearchQuery}
        searchValue={searchQuery}
        isLoggedIn={isLoggedIn}
        userData={currentUser}
        onLogout={handleLogout}
      />

      {apiError && (
        <p
          className="api-error-message"
          style={{ color: "red", textAlign: "center" }}
        >
          {apiError}
        </p>
      )}

      <main>
        {!isTokenCheckDone || isLoading ? (
          <Preloader />
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <>
                    <SectionHero
                      weather={weatherData}
                      onOpen={() => setModalAbierto(true)}
                    />
                    <SectionOrders
                      orders={ordenesHoy}
                      onOrderClick={handleOrderClick}
                    />
                    <About />
                  </>
                </ProtectedRoute>
              }
            />
            <Route
              path="/signup"
              element={<Signup handleRegistration={handleRegistration} />}
            />
            <Route
              path="/signin"
              element={<Login handleLogin={handleLogin} />}
            />
            <Route
              path="/ordenes"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <OrdersList
                    searchQuery={searchQuery}
                    orders={orders.filter(o => o.status !== 'entregado' && o.deliveryDate !== hoySistema)}
                    onOrderClick={handleOrderClick}
                    titulo="Órdenes Pendientes"
                    
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/historial"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <OrdersList
                    searchQuery={searchQuery}
                    orders={orders.filter(o => o.status === 'entregado')}
                    onOrderClick={handleOrderClick}
                    titulo="Historial de Entregas"
                  />
                </ProtectedRoute>
              }
            />
          </Routes>
        )}
      </main>

      <Footer />

      {modalAbierto && (
        <ModalWithForm
          isOpen={modalAbierto}
          onClose={closeAllModals}
          onCreateOrder={handleCreateOrder}
        />
      )}

      {selectOrder && (
        <OrderDetailModal
          order={selectOrder}
          onClose={closeAllModals}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}

export default App;
