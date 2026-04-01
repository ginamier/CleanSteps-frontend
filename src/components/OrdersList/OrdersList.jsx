import React from 'react';
import OrderCard from "../OrderCard/OrderCard";
import "./OrdersList.css";
import { useNavigate } from 'react-router-dom';
import { ENTREGAS_DE_HOY } from '../../utils/constants';

function OrdersList({ searchQuery }) {
    const navigate = useNavigate();

    const filteredOrders = ENTREGAS_DE_HOY.filter((orden) =>
    orden.cliente.toLowerCase().includes(searchQuery.toLowerCase())
  );

 

  return (
    <main className="orders-page">
        <button 
        className="orders-page__back-btn" 
        onClick={() => navigate("/")} 
      >← Volver al Inicio</button>
    
      <h1 className="orders-page__title">Órdenes por Entregar</h1>
      <div className="orders-page__grid">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((orden) => (
            <OrderCard key={orden.id} data={orden} />
          ))
        ) : (
          <p className="no-results">No se ha encontrado nada</p>
        )}
      </div>
    </main>
  );
}

export default OrdersList;