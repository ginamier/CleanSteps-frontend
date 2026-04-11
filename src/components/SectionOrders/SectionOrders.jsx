import OrderCard from "../OrderCard/OrderCard.jsx";
import "./SectionOrders.css";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

function SectionOrders({ orders = [], onOrderClick }) {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(3);
  const handleShowMore = () => {
    setVisibleCount((prevCount) => prevCount + 3);
  };

  return (
    <section id="orders" className="section-orders">
      <div className="section-orders__elements">
        <h2 className="section-orders__title"> Entregas de hoy</h2>

        <div className="section-orders__cards">
          {orders.slice(0, visibleCount).map((orden) => (
            <OrderCard
              key={orden._id}
              data={orden}
              onOrderClick={onOrderClick}
            />
          ))}
        </div>

        {orders && visibleCount < orders.length && (
          <button
            className="section-orders__show-more"
            onClick={handleShowMore}
          >
            Ver más
          </button>
        )}
        {orders.length === 0 && (
          <p className="section-orders__empty">
            No hay entregas pendientes para hoy 😀{" "}
          </p>
        )}

        <button
          className="section-orders__bttn"
          onClick={() => navigate("/ordenes")}
        >
          {" "}
          Órdenes por entregar →
        </button>

        <button
          className="section-orders__history-bttn"
          onClick={() => navigate("/historial")}
        >
          {" "}
          Historial de entregas →
        </button>
      </div>
    </section>
  );
}

export default SectionOrders;
