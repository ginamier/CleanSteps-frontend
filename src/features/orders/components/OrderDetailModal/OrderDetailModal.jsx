import { useState, useEffect } from "react";
import "./OrderDetailModal.css";
import { IoClose } from "react-icons/io5";

function OrderDetailModal({ order, onClose, onStatusChange }) {
  const [secondPayment, setSecondPayment] = useState(0);

  useEffect(() => {
    const handleEscClose = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscClose);
    return () => window.removeEventListener("keydown", handleEscClose);
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!order) return null;

  const handleConfirm = () => {
    onStatusChange(order._id, "entregado", secondPayment);
    onClose();
  };

  return (
    <div
      className={`modal ${order ? "modal_opened" : ""}`}
      onClick={handleOverlayClick}
    >
      <div className="modal__container">
        <button type="button" className="modal__close-button" onClick={onClose}>
          {" "}
          <IoClose size={30} />{" "}
        </button>
        <h2 className="modal__title">
          {order.status === "entregado"
            ? "Resumen de Ticket"
            : "Finalizar Entrega"}
        </h2>

        <div className="modal__content">
          <p>
            <strong>Cliente:</strong> {order.clientName}
          </p>

          <div className="modal__items-box">
            <ul className="modal__list">
              {order.items.map((item, i) => (
                <li key={i} className="modal__item">
                  <span className="modal__id-badge">#{item.shoeId}</span>
                  <span className="modal__item-description">
                    {item.description}
                  </span>
                  <span className="modal__item-price">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal__finances">
            <p>Total de la nota: ${order.totalAmount}</p>
            <p>Anticipo registrado: ${order.firstPayment}</p>

            {order.status !== "entregado" ? (
              <div className="modal__payment-input">
                <label htmlFor="secondPayment">
                  <strong>Registrar segundo pago ($):</strong>
                </label>
                <input
                  id="secondPayment"
                  type="number"
                  className="modal__input"
                  placeholder="0"
                  onChange={(e) => setSecondPayment(Number(e.target.value))}
                />
              </div>
            ) : (
              <p>
                <strong>Segundo pago realizado:</strong> $
                {order.secondPayment || 0}
              </p>
            )}
          </div>
        </div>

        {order.status !== "entregado" && (
          <button className="modal__confirm-btn" onClick={handleConfirm}>
            Cobrar y Entregar Calzado
          </button>
        )}
      </div>
    </div>
  );
}

export default OrderDetailModal;
