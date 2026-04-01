import "./OrderCard.css"

function OrderCard({data}){
  if (!data) return <div className="order-card">Cargando...</div>;
 return (
  <div className="order-card">
    <p className="order-card__id">#{data.id}</p>
    <p className="order-card__client">{data.cliente}                                                                                                                                                            </p>
     <p className="order-card__phone">{data.telefono}</p>
     <p className="order-card__date">{data.fecha}</p>
    <button className="order-card__status-btn">Entregar</button>
 </div>

 )
}

export default OrderCard;