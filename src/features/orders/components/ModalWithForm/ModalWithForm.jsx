import "./ModalWithForm.css";
import { IoClose } from "react-icons/io5";
import logo from "../../../../images/logo.png";
import { useEffect, useState } from "react";

function ModalWithForm({ onClose, isOpen, onCreateOrder }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryDateSuede, setDeliveryDateSuede] = useState("");
  const [items, setItems] = useState([
    { shoeId: "", description: "", price: "" },
  ]);
  const [firstPayment, setFirstPayment] = useState("");
  const [secondPayment, setSecondPayment] = useState("");

  const [serverError, setServerError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;

    const handleEscClose = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscClose);
    return () => document.removeEventListener("keydown", handleEscClose);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError(false);

    if (validateForm()) {
      const orderData = {
        clientName: name,
        clientPhone: phone,
        items: items,
        status: "recibido",
        totalAmount: calculatedTotal,
        firstPayment: firstPayment || 0,
        secondPayment: secondPayment || 0,
        deliveryDate: deliveryDate,
        deliveryDateSuede: deliveryDateSuede,
      };
      onCreateOrder(orderData)
        .then(() => {
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            if (onClose) onClose();
          }, 2000);
        })
        .catch(() => {
          setServerError(true);
        });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "El nombre es obligatorio";

    if (!deliveryDate) {
      newErrors.deliveryDate = "La fecha de entrega es obligatoria";
    } else {
      const selectedDate = new Date(deliveryDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.deliveryDate = "La fecha no puede ser anterior a hoy";
      }
    }

    items.forEach((item) => {
      if (!item.shoeId.trim() || !item.description.trim() || !item.price) {
        newErrors.items = "Todos los campos de los zapatos son obligatorios";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
    if (errors.items) {
      setErrors({ ...errors, items: "" });
    }
  };

  const addRow = () => {
    setItems([...items, { shoeId: "", description: "", price: "" }]);
  };

  const today = new Date();
  const formattedToday = today.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });

  const calculateTotal = () => {
    return items.reduce((acc, item) => {
      const price = parseFloat(item.price) || 0;
      return acc + price;
    }, 0);
  };

  const calculatedTotal = calculateTotal();

  return (
    <div
      className={`modal ${isOpen ? "modal_opened" : ""}`}
      onClick={handleOverlayClick}
    >
      <div className="modal__container">
        <button type="button" className="modal__close-button" onClick={onClose}>
          {" "}
          <IoClose size={30} />{" "}
        </button>
        <div className="modal__header">
          <h2 className="modal__title">Nota</h2>
          <h2 className="modal__date-today">{formattedToday}</h2>
          <img src={logo} alt="Clean Steps Logo" className="modal__logo" />
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__customer-data">
            <div className="modal__group">
              <label>
                Nombre:{" "}
                <input
                  type="text"
                  className="modal__input-line"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: "" });
                  }}
                  required
                />
                {errors.name && (
                  <span className="modal__error-msg">{errors.name}</span>
                )}
              </label>
              <label>
                Teléfono:{" "}
                <input
                  type="tel"
                  className="modal__input-line"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="modal__group">
              <label>
                Entrega:{" "}
                <input
                  type="date"
                  className="modal__input-line"
                  value={deliveryDate}
                  onChange={(e) => {
                    setDeliveryDate(e.target.value);
                    if (errors.deliveryDate)
                      setErrors({ ...errors, deliveryDate: "" });
                  }}
                  required
                />
                {errors.deliveryDate && (
                  <span className="modal__error-msg">
                    {errors.deliveryDate}
                  </span>
                )}
              </label>
              <label>
                Entrega Gamuza:{" "}
                <input
                  type="date"
                  className="modal__input-line"
                  value={deliveryDateSuede}
                  onChange={(e) => setDeliveryDateSuede(e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="modal__table">
            <div className="modal__table-head">
              <span>ID</span>
              <span>Marca, colores, material</span>
              <span>Precio</span>
            </div>
            {items.map((item, _n) => (
              <div key={_n} className="modal__table-row">
                <input
                  type="text"
                  placeholder="00B"
                  className="modal__cell modal__cell--id"
                  value={item.shoeId}
                  onChange={(e) =>
                    handleItemChange(_n, "shoeId", e.target.value)
                  }
                  aria-label="ID del calzado"
                  required
                />
                <input
                  type="text"
                  placeholder="Nike blanco y negro tela"
                  className="modal__cell modal__cell--brand"
                  value={item.description}
                  onChange={(e) =>
                    handleItemChange(_n, "description", e.target.value)
                  }
                  aria-label="Descripción del Calzado"
                  required
                />
                <input
                  type="number"
                  placeholder="$0.00"
                  className="modal__cell modal__cell--price"
                  value={item.price}
                  onChange={(e) =>
                    handleItemChange(_n, "price", e.target.value)
                  }
                  aria-label="Precio del Servicio"
                  required
                />
              </div>
            ))}
            <button type="button" onClick={addRow} className="modal__btn-add">
              +
            </button>
            {errors.items && (
              <p className="modal__error-msg modal__error-msg_table">
                {errors.items}
              </p>
            )}
          </div>

          <div className="modal__summary-container">
            <div className="modal__summary-row">
              <span>TOTAL:</span>
              <input
                type="text"
                placeholder="$0.00"
                className="modal__input--summary"
                value={`$${calculatedTotal}`}
                readOnly
                aria-label="Total"
              />
            </div>

            <div className="modal__summary-row">
              <span>PRIMER PAGO:</span>
              <input
                type="text"
                placeholder="$0.00"
                className="modal__input--summary"
                value={firstPayment}
                onChange={(e) => setFirstPayment(e.target.value)}
                aria-label="Primer pago"
              />
            </div>

            <div className="modal__summary-row modal__summary-row--final">
              <span>SEGUNDO PAGO:</span>
              <input
                type="text"
                placeholder="$0.00"
                className="modal__input--summary"
                value={secondPayment}
                onChange={(e) => setSecondPayment(e.target.value)}
                aria-label="Segundo pago"
              />
            </div>
          </div>

          <div className="modal__button-container">
            <button type="submit" className="modal__submit-btn">
              Generar Nota
            </button>
          </div>

          {showSuccess && (
            <div className="modal__message-success">
              ¡Nota de Clean Steps guardada! ✨
            </div>
          )}

          {serverError && (
            <div
              className="modal__message-error"
              style={{ color: "red", marginTop: "10px", textAlign: "center" }}
            >
              Hubo un error al guardar. Revisa los datos e intenta de nuevo. ❌
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
