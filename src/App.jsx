import "./App.css";
import Header from "./components/layout/Header/Header.jsx";
import Footer from "./components/layout/Footer/Footer.jsx";
import ModalWithForm from "./features/orders/components/ModalWithForm/ModalWithForm.jsx";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Preloader from "./components/ui/Preloader/Preloader.jsx";
import Login from "./features/auth/components/Login/Login.jsx";
import Signup from "./features/auth/components/Signup/Signup.jsx";
import ProtectedRoute from "./features/auth/components/ProtectedRoute.jsx";
import OrderDetailModal from "./features/orders/components/OrderDetailModal/OrderDetailModal.jsx";
import { useWeather } from "./hooks/useWeather.js";
import HomePage from "./pages/HomePage/HomePage.jsx";
import OrdersPage from "./pages/OrdersPage/OrdersPage.jsx";
import HistoryPage from "./pages/HistoryPage/HistoryPage.jsx";
import { useAuth } from "./features/auth/hooks/useAuth.js";
import { useOrders } from "./features/orders/hooks/useOrders.js";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [apiError, setApiError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { weatherData, isWeatherLoading } = useWeather(setApiError);
  const {
    authError,
    currentUser,
    isLoggedIn,
    isTokenCheckDone,
    handleRegistration,
    handleLogin,
    handleLogout,
  } = useAuth();
  const { orders, handleStatusChange, handleCreateOrder } = useOrders(
    isLoggedIn,
    setApiError,
  );

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
  };

  const handleCreateOrderSubmit = (orderData) => {
    return handleCreateOrder(orderData, currentUser)
      .then(() => {
        closeAllModals();
      })
      .catch((err) => {
        setApiError("Error al crear la orden");
        throw err;
      });
  };

  const handleStatusUpdateSubmit = (orderId, newStatus, secondPayment) => {
    handleStatusChange(orderId, newStatus, secondPayment)
      .then(() => {
        closeAllModals();
      })
      .catch(() => {
        setApiError("Error al actualizar el estado");
      });
  };

  const closeAllModals = () => {
    setModalOpen(false);
    setSelectedOrder(null);
  };

  const currentDate = new Date().toISOString().split("T")[0];

  const todaysOrders = orders.filter((order) => {
    return order.deliveryDate === currentDate && order.status !== "entregado";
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

      {(apiError || authError) && (
        <p
          className="api-error-message"
          style={{ color: "red", textAlign: "center" }}
        >
          {apiError || authError}
        </p>
      )}

      <main>
        {!isTokenCheckDone || isWeatherLoading ? (
          <Preloader />
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <HomePage
                    weatherData={weatherData}
                    onOpen={() => setModalOpen(true)}
                    todaysOrders={todaysOrders}
                    onOrderClick={handleOrderClick}
                  />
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
              path="/orders"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <OrdersPage
                    orders={orders}
                    searchQuery={searchQuery}
                    onOrderClick={handleOrderClick}
                    currentDate={currentDate}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/history"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <HistoryPage
                    orders={orders}
                    searchQuery={searchQuery}
                    onOrderClick={handleOrderClick}
                  />
                </ProtectedRoute>
              }
            />
          </Routes>
        )}
      </main>

      <Footer />

      {modalOpen && (
        <ModalWithForm
          isOpen={modalOpen}
          onClose={closeAllModals}
          onCreateOrder={handleCreateOrderSubmit}
        />
      )}

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={closeAllModals}
          onStatusChange={handleStatusUpdateSubmit}
        />
      )}
    </div>
  );
}

export default App;
