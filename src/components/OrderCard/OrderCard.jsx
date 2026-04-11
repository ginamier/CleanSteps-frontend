import "./OrderCard.css";

function OrderCard({ data, onOrderClick }) {
  const idCalzado = data.items;

  if (!data) return <div className="order-card">Cargando...</div>;
  return (
    <div className="order-card">
      <p className="order-card__client">{data.clientName} </p>
      <p className="order-card__phone">{data.clientPhone}</p>
      <p className="order-card__date">
        <strong>Entrega: </strong>
        {data.deliveryDate}{" "}
      </p>
      {data.deliveryDateSuede && (
        <p className="order-card__date order-card__date--suede">
          <strong>Gamuza: </strong> {data.deliveryDateSuede}
        </p>
      )}
      <button className="order-card__status-btn" onClick={()=> onOrderClick(data)}>
        {data.status === "entregado" ? "Abrir" : "Entregar"}
      </button>
    </div>
  );
}

export default OrderCard;
