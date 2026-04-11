import React from 'react';
import OrderCard from "../OrderCard/OrderCard";
import "./OrdersList.css";
import { useNavigate } from 'react-router-dom';


function OrdersList({ searchQuery, orders, onOrderClick, titulo }) {
    const navigate = useNavigate();

    console.log("Órdenes recibidas en OrdersList:", orders);

   const filteredOrders = orders.filter((order) => {
      return order.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    });

 

  return (
    <section className="orders-page">
        <button 
        className="orders-page__back-btn" 
        onClick={() => navigate("/")} 
      >← Volver al Inicio</button>
    
      <h1 className="orders-page__title">{titulo || "Órdenes por Entregar"}</h1>
      <div className="orders-page__grid">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <OrderCard key={order._id} data={order} onOrderClick={onOrderClick} />
          ))
        ) : (
          <p className="no-results">No se ha encontrado nada</p>
        )}
      </div>
    </section>
  );
}

export default OrdersList;